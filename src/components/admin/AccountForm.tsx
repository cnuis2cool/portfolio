"use client";

import { useActionState } from "react";
import { updateAccount } from "@/app/actions/admin";

export function AccountForm({ role, username, title, hint }: { role: "admin" | "viewer"; username: string; title: string; hint: string }) {
  const [state, action, pending] = useActionState(updateAccount, undefined);
  return (
    <form action={action} className="space-y-4 rounded-3xl border border-line bg-card p-6">
      <input type="hidden" name="role" value={role} />
      <div>
        <h2 className="font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted">{hint}</p>
      </div>
      <div>
        <label className="label" htmlFor={`${role}-username`}>Username</label>
        <input id={`${role}-username`} name="username" defaultValue={username} required className="field" autoComplete="off" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={`${role}-password`}>New password</label>
          <input id={`${role}-password`} name="password" type="password" minLength={8} className="field" autoComplete="new-password" placeholder="Leave blank to keep" />
        </div>
        <div>
          <label className="label" htmlFor={`${role}-confirm`}>Confirm</label>
          <input id={`${role}-confirm`} name="confirm" type="password" className="field" autoComplete="new-password" />
        </div>
      </div>
      {state?.error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{state.error}</p>}
      {state?.ok && <p role="status" className="text-sm text-emerald-700 dark:text-emerald-300">{state.ok}</p>}
      <button type="submit" disabled={pending} className="btn-primary">
        {pending ? "Saving…" : "Update"}
      </button>
    </form>
  );
}
