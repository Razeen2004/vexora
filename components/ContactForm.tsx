"use client";

import { FormEvent } from "react";

const EMAIL = "vexoradesign96@gmail.com";

export default function ContactForm() {
  // No backend yet: submitting opens the visitor's mail client with the details pre-filled.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Name: ${d.get("name")}`,
      `Email: ${d.get("email")}`,
      `Service: ${d.get("type")}`,
      `Budget: ${d.get("budget")}`,
      "",
      String(d.get("message") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form id="form" className="form" onSubmit={onSubmit}>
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

      <p id="email-note" className="form-intro">Opens a draft in your email app for you to review and send.</p>
      <button type="submit" className="btn primary lg" aria-describedby="email-note">Create enquiry email <span className="btn-arrow" aria-hidden="true">→</span></button>
    </form>
  );
}
