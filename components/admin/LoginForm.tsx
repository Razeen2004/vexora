"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="adm-form">
      <label className="adm-field">
        <span>Username</span>
        <input name="username" autoComplete="username" required autoFocus />
      </label>
      <label className="adm-field">
        <span>Password</span>
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {state?.message && <p className="adm-msg err" role="alert">{state.message}</p>}
      <button className="btn primary lg" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
