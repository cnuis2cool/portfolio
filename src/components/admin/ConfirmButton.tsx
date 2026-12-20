"use client";

import { useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";

/** Two-step delete: first click arms the button, second click submits. Avoids a browser confirm() dialog. */
export function ConfirmButton({ children, message }: { children: ReactNode; message: string }) {
  const [armed, setArmed] = useState(false);
  const { pending } = useFormStatus();
  if (!armed) {
    return (
      <button
        type="button"
        onClick={() => setArmed(true)}
        className="rounded-full px-3 py-1.5 text-sm text-red-600 transition hover:bg-red-500/10 dark:text-red-400"
      >
        {children}
      </button>
    );
  }
  return (
    <span className="inline-flex items-center gap-1" title={message}>
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-red-700"
      >
        {pending ? "Deleting…" : "Confirm"}
      </button>
      <button type="button" onClick={() => setArmed(false)} className="rounded-full px-2 py-1.5 text-sm text-muted hover:text-fg">
        Cancel
      </button>
    </span>
  );
}
