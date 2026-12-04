const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const { NextRequest } = require('next/server');

function load(file, mocks = {}) {
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText;
  const mod = { exports: {} };
  new Function('require', 'module', 'exports', code)(name => name in mocks ? mocks[name] : require(name), mod, mod.exports);
  return mod.exports;
}

test('contact validates input, blocks spam, and reports delivery failures', async () => {
  let calls = 0;
  let allowed = true;
  let delivered = false;
  const { POST } = load('app/api/contact/route.ts', {
    '@/lib/ratelimit': { clientIp: () => 'test', rateLimit: () => allowed },
    '@/lib/mail': { sendEnquiryEmail: async () => { calls++; return delivered ? { ok: true } : { ok: false, error: 'private SMTP detail' }; } },
  });
  const valid = { name: 'Test User', email: 'test@example.com', message: 'A sample project enquiry' };
  const request = (body, origin = 'http://localhost') => new NextRequest('http://localhost/api/contact', {
    method: 'POST', headers: { host: 'localhost', origin, 'content-type': 'application/json' }, body: JSON.stringify(body),
  });
  assert.equal((await POST(request(valid, 'http://other.example'))).status, 403);
  assert.equal((await POST(request({ ...valid, email: 'invalid' }))).status, 400);
  assert.equal((await POST(request({ ...valid, website: 'spam' }))).status, 200);
  assert.equal(calls, 0);
  const failed = await POST(request(valid));
  assert.equal(failed.status, 503);
  assert.doesNotMatch(await failed.text(), /private SMTP detail/);
  delivered = true;
  assert.deepEqual(await (await POST(request(valid))).json(), { ok: true });
  allowed = false;
  assert.equal((await POST(request(valid))).status, 429);
  assert.equal(calls, 2);
});

test('SMTP uses server environment and safely formats email', async () => {
  const keys = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_SECURE', 'SMTP_USER', 'SMTP_PASS', 'SMTP_TO', 'SMTP_FROM_NAME'];
  const before = Object.fromEntries(keys.map(k => [k, process.env[k]]));
  let transport, message;
  const { sendEnquiryEmail } = load('lib/mail.ts', {
    nodemailer: { createTransport: options => { transport = options; return { sendMail: async m => { message = m; } }; } },
  });
  try {
    for (const key of keys) delete process.env[key];
    const enquiry = { name: '<Test>\r\nUser', email: 'reply@example.com', service: 'Design', budget: '', message: '<script>test</script>' };
    assert.equal((await sendEnquiryEmail(enquiry)).ok, false);
    assert.equal(transport, undefined);
    Object.assign(process.env, { SMTP_HOST: 'smtp.example.com', SMTP_PORT: '587', SMTP_SECURE: 'false', SMTP_USER: 'sender@example.com', SMTP_PASS: 'test-secret', SMTP_TO: 'team@example.com' });
    assert.equal((await sendEnquiryEmail(enquiry)).ok, true);
    assert.equal(transport.secure, false);
    assert.equal(transport.port, 587);
    assert.equal(message.to, 'team@example.com');
    assert.equal(message.replyTo.address, enquiry.email);
    assert.doesNotMatch(message.subject, /[\r\n]/);
    assert.doesNotMatch(message.html, /<script>/);
    assert.match(message.html, /&lt;script&gt;/);
  } finally {
    for (const key of keys) before[key] === undefined ? delete process.env[key] : process.env[key] = before[key];
  }
});
