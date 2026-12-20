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
