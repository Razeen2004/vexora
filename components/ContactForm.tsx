"use client";

import { FormEvent, useState } from "react";

const EMAIL = "vexoradesign96@gmail.com";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      form.reset();
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div id="form" className="form form-done" role="status">
        <h2>Thank you — message received.</h2>
        <p className="form-intro">We&apos;ll read your details and reply within one business day. A copy of your enquiry is saved with our team.</p>
        <button type="button" className="btn lg" onClick={() => setState("idle")}>Send another message</button>
      </div>
    );
  }

  return (
    <form id="form" className="form" onSubmit={onSubmit}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      <h2>Tell us about your project</h2>
      <p className="form-intro">A few details are all we need to start the conversation.</p>

      <div className="form-row">
        <div className="field">
          <label htmlFor="vx-name">Name</label>
          <input id="vx-name" name="name" type="text" placeholder="Your full name" required />
        </div>
        <div className="field">
          <label htmlFor="vx-email">Email</label>
          <input id="vx-email" name="email" type="email" placeholder="you@company.com" required />
        </div>
      </div>

      <div className="field">
        <label htmlFor="vx-type">What do you need?</label>
        <select id="vx-type" name="type">
          <option>3D Animation</option>
          <option>2D Animation</option>
          <option>Graphic Design</option>
          <option>A combination of services</option>
          <option>Not sure yet — help me choose</option>
          <option>Something else</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="vx-budget">Estimated budget (optional)</label>
        <input id="vx-budget" name="budget" type="text" placeholder="Approximate amount and currency" />
      </div>

      <div className="field">
        <label htmlFor="vx-message">Project details</label>
        <textarea id="vx-message" name="message" rows={5} placeholder="Your idea, goals, and preferred timeline" required />
      </div>

      {state === "error" && <p className="form-error" role="alert">{error} You can also email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>}
      <button type="submit" className="btn primary lg" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : <>Send message <span className="btn-arrow" aria-hidden="true">→</span></>}
      </button>
    </form>
  );
}
