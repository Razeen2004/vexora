"use client";

import { useActionState } from "react";
import { saveSettings, sendTest } from "@/app/admin/actions";
import type { SmtpPublic } from "@/lib/settings";

export default function SettingsForm({ initial }: { initial: SmtpPublic }) {
  const [saved, saveAction, saving] = useActionState(saveSettings, null);
  const [test, testAction, testing] = useActionState(sendTest, null);

  return (
    <>
      <form action={saveAction} className="adm-card adm-form">
        <h2>Email (SMTP)</h2>
        <p className="adm-hint">Enquiries from the contact form are emailed to the address below. For Gmail, use an <b>app password</b>, not your normal Google password.</p>

        <div className="adm-row2">
          <label className="adm-field"><span>SMTP host</span><input name="host" defaultValue={initial.host} required /></label>
          <label className="adm-field"><span>Port</span><input name="port" type="number" defaultValue={initial.port} required /></label>
        </div>
        <label className="adm-check"><input type="checkbox" name="secure" defaultChecked={initial.secure} /> Use SSL/TLS (on for port 465, off for 587)</label>

        <div className="adm-row2">
          <label className="adm-field"><span>SMTP username (Gmail address)</span><input name="user" type="email" defaultValue={initial.user} autoComplete="off" required /></label>
          <label className="adm-field">
            <span>App password</span>
            <input name="pass" type="password" autoComplete="new-password" placeholder={initial.hasPass ? "•••••••• saved — leave blank to keep" : "16-character app password"} />
          </label>
        </div>

        <div className="adm-row2">
          <label className="adm-field"><span>Sender name</span><input name="fromName" defaultValue={initial.fromName} /></label>
          <label className="adm-field"><span>Send enquiries to</span><input name="notifyTo" type="email" defaultValue={initial.notifyTo} required /></label>
        </div>

        {saved?.message && <p className={saved.ok ? "adm-msg ok" : "adm-msg err"} role="status">{saved.message}</p>}
        <div className="adm-actions"><button className="btn primary" disabled={saving}>{saving ? "Saving…" : "Save settings"}</button></div>
      </form>

      <form action={testAction} className="adm-card adm-form">
        <h2>Send a test email</h2>
        <p className="adm-hint">Sends a short message using the saved settings, so you can confirm everything works.</p>
        {test?.message && <p className={test.ok ? "adm-msg ok" : "adm-msg err"} role="status">{test.message}</p>}
        <div className="adm-actions"><button className="btn" disabled={testing || !initial.hasPass}>{testing ? "Sending…" : "Send test email"}</button></div>
        {!initial.hasPass && <p className="adm-hint">Save an app password first.</p>}
      </form>

      <section className="adm-card">
        <h2>How to get a Gmail app password</h2>
        <ol className="adm-steps">
          <li>Sign in to the Google account that should send the email.</li>
          <li>Turn on <b>2-Step Verification</b> (Google Account → Security).</li>
          <li>Open <b>myaccount.google.com/apppasswords</b>, create a password named “Vexora website”.</li>
          <li>Paste the 16-character code above (spaces are fine), save, then send a test email.</li>
        </ol>
      </section>
    </>
  );
}
