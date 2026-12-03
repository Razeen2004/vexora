import nodemailer from "nodemailer";
import { getSmtpConfig } from "./settings";
import type { Query } from "./queries";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

async function transport() {
  const cfg = await getSmtpConfig();
  if (!cfg) return null;
  const t = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: { user: cfg.user, pass: cfg.pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  return { t, cfg };
}

export async function sendEnquiryEmail(q: Query): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const x = await transport();
    if (!x) return { ok: false, error: "SMTP is not configured" };
    const { t, cfg } = x;
    const rows: [string, string][] = [["Name", q.name], ["Email", q.email], ["Service", q.service], ["Budget", q.budget || "—"]];
    await t.sendMail({
      from: { name: cfg.fromName, address: cfg.user },
      to: cfg.notifyTo || cfg.user,
      replyTo: { name: oneLine(q.name), address: q.email },
      subject: `New enquiry from ${oneLine(q.name)} — ${oneLine(q.service)}`,
      text: [...rows.map(([k, v]) => `${k}: ${v}`), "", q.message].join("\n"),
      html: `<div style="font-family:Arial,sans-serif;max-width:560px">
        <h2 style="margin:0 0 12px">New project enquiry</h2>
        <table cellpadding="6" style="border-collapse:collapse;font-size:14px">${rows
          .map(([k, v]) => `<tr><td style="color:#666">${k}</td><td><b>${esc(v)}</b></td></tr>`)
          .join("")}</table>
        <p style="white-space:pre-wrap;font-size:14px;line-height:1.6;border-left:3px solid #2ee878;padding-left:12px">${esc(q.message)}</p>
        <p style="color:#888;font-size:12px">Reply to this email to answer ${esc(q.name)} directly.</p></div>`,
    });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not send email" };
  }
}

export async function sendTestEmail(): Promise<{ ok: true; to: string } | { ok: false; error: string }> {
  try {
    const x = await transport();
    if (!x) return { ok: false, error: "Save the SMTP settings (including the app password) first." };
    const { t, cfg } = x;
    const to = cfg.notifyTo || cfg.user;
    await t.sendMail({
      from: { name: cfg.fromName, address: cfg.user },
      to,
      subject: "Vexora admin — SMTP test",
      text: "Your SMTP settings work. New website enquiries will be delivered to this inbox.",
    });
    return { ok: true, to };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not send email" };
  }
}
