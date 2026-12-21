import Link from "next/link";
import type { ProjectData } from "@/lib/types";
import { Icon } from "./icons";
import { ProjectLogo } from "./ProjectLogo";
import { PrivateBadge, StatusBadge } from "./StatusBadge";

export function prettyUrl(u: string) {
  try {
    const url = new URL(u);
    return (url.host + url.pathname).replace(/^www\./, "").replace(/\/$/, "");
  } catch {
    return u;
  }
}

export function ProjectCard({ project }: { project: ProjectData }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-fg/20 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]">
      <div className="flex items-start justify-between gap-3">
        <ProjectLogo src={project.logoUrl} title={project.title} />
        <div className="flex flex-wrap justify-end gap-1.5">
          {!project.isPublic && <PrivateBadge />}
          <StatusBadge status={project.status} />
        </div>
      </div>
      <h3 className="mt-5 text-lg font-semibold tracking-tight">
        <Link
          href={`/projects/${project.slug}`}
          className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-accent"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm">
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex min-w-0 items-center gap-1 truncate text-muted transition hover:text-accent"
          >
            <span className="truncate">{prettyUrl(project.link)}</span>
            <Icon name="arrow" width={14} height={14} className="shrink-0" />
          </a>
        ) : (
          <span />
        )}
        <span className="shrink-0 font-medium text-fg/80 transition group-hover:translate-x-0.5 group-hover:text-accent">
          Details →
        </span>
      </div>
    </article>
  );
}
