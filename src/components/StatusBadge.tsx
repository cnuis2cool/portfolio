const styles: Record<string, string> = {
  Live: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 ring-emerald-500/25",
  Beta: "bg-sky-500/10 text-sky-700 dark:text-sky-300 ring-sky-500/25",
  "In progress": "bg-amber-500/10 text-amber-700 dark:text-amber-300 ring-amber-500/25",
  Paused: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-300 ring-zinc-500/25",
  Archived: "bg-zinc-500/10 text-zinc-500 dark:text-zinc-400 ring-zinc-500/20",
  Idea: "bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300 ring-fuchsia-500/25",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${styles[status] ?? styles.Paused}`}
    >
      <span className={`size-1.5 rounded-full bg-current ${status === "Live" ? "animate-pulse" : ""}`} />
      {status}
    </span>
  );
}

/** Shown to the admin on projects that visitors can't see. */
export function PrivateBadge() {
  return (
    <span
      title="Only visible to you (admin)"
      className="inline-flex items-center gap-1 rounded-full bg-fg/5 px-2.5 py-1 text-xs font-medium text-muted ring-1 ring-inset ring-fg/15"
    >
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
        <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
        <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
      </svg>
      Private
    </span>
  );
}
