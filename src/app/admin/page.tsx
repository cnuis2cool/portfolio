import { requireAdmin } from "@/lib/dal";
import Link from "next/link";
import { deleteProject } from "@/app/actions/admin";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { ProjectLogo } from "@/components/ProjectLogo";
import { PrivateBadge, StatusBadge } from "@/components/StatusBadge";
import { listProjects } from "@/lib/data";

export default async function AdminProjects({ searchParams }: PageProps<"/admin">) {
  await requireAdmin();
  const sp = await searchParams;
  const projects = await listProjects({ includePrivate: true });
  return (
    <div>
      {(sp.saved || sp.deleted) && (
        <p role="status" className="mb-6 rounded-2xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
          {sp.deleted ? "Project deleted." : "Project saved."}
          {typeof sp.saved === "string" && (
            <>
              {" "}
              <Link href={`/projects/${sp.saved}`} className="font-medium underline underline-offset-2">
                View it
              </Link>
            </>
          )}
        </p>
      )}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-muted">
          {projects.length} {projects.length === 1 ? "project" : "projects"}, {projects.filter((p) => p.isPublic).length} public · lower order shows first
        </p>
        <Link href="/admin/projects/new" className="btn-accent">
          + New project
        </Link>
      </div>
      {projects.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line p-12 text-center text-muted">
          No projects yet. Create the first one.
        </div>
      ) : (
        <ul className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-card">
          {projects.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-4 p-4 sm:flex-nowrap">
              <ProjectLogo src={p.logoUrl} title={p.title} size={44} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{p.title}</span>
                  <StatusBadge status={p.status} />
                  {!p.isPublic && <PrivateBadge />}
                </div>
                <p className="mt-0.5 truncate text-sm text-muted">{p.summary || "No summary"}</p>
              </div>
              <span className="hidden text-xs tabular-nums text-muted sm:block">#{p.order}</span>
              <div className="flex items-center gap-2">
                <Link href={`/projects/${p.slug}`} className="rounded-full px-3 py-1.5 text-sm text-muted hover:text-fg">
                  View
                </Link>
                <Link href={`/admin/projects/${p.id}`} className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-fg/30">
                  Edit
                </Link>
                <form action={deleteProject}>
                  <input type="hidden" name="id" value={p.id} />
                  <ConfirmButton message={`Delete "${p.title}"? This can't be undone.`}>Delete</ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
