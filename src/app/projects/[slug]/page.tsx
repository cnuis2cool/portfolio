import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Icon } from "@/components/icons";
import { prettyUrl } from "@/components/ProjectCard";
import { ProjectLogo } from "@/components/ProjectLogo";
import { Reveal } from "@/components/Reveal";
import { PrivateBadge, StatusBadge } from "@/components/StatusBadge";
import { Linkify } from "@/components/Linkify";
import { getSession, requireUser } from "@/lib/dal";
import { getProfile, getProjectBySlug, getProjectNotes, listProjects } from "@/lib/data";

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const session = await getSession();
  const p = await getProjectBySlug(slug, { includePrivate: session?.role === "admin" });
  return { title: p?.title ?? "Project" };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const session = await requireUser();
  const isAdmin = session.role === "admin";
  const { slug } = await params;
  const [project, profile, all] = await Promise.all([
    getProjectBySlug(slug, { includePrivate: isAdmin }),
    getProfile(),
    listProjects({ includePrivate: isAdmin }),
  ]);
  if (!project) notFound();
  const notes = isAdmin ? await getProjectNotes(project.id) : "";

  const idx = all.findIndex((p) => p.id === project.id);
  const next = all.length > 1 ? all[(idx + 1) % all.length] : null;

  const links = [
    { label: "Production", href: project.productionUrl, icon: "website", primary: true },
    { label: "GitHub", href: project.githubUrl, icon: "github", primary: false },
    { label: "Project link", href: project.link, icon: "arrow", primary: false },
  ].filter((l, i, arr) => l.href && arr.findIndex((x) => x.href === l.href) === i);

  return (
    <>
      <Header name={profile.name} />
      <main className="flex-1">
        <div className="relative overflow-hidden border-b border-line">
          <div aria-hidden className="pointer-events-none absolute -top-48 right-0 h-[420px] w-[620px] rounded-full bg-accent/12 blur-3xl" />
          <div className="relative mx-auto max-w-4xl px-5 pb-14 pt-10 sm:px-8 sm:pt-14">
            <Link href="/#projects" className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-fg">
              <Icon name="back" width={16} height={16} /> All projects
            </Link>
            <Reveal className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
              <ProjectLogo src={project.logoUrl} title={project.title} size={80} />
              <div>
                <div className="flex flex-wrap gap-1.5">
                  <StatusBadge status={project.status} />
                  {!project.isPublic && <PrivateBadge />}
                </div>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
              </div>
            </Reveal>
            {project.summary && (
              <Reveal delay={80}>
                <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{project.summary}</p>
              </Reveal>
            )}
            {links.length > 0 && (
              <Reveal delay={140} className="mt-8 flex flex-wrap gap-3">
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={l.primary ? "btn-accent" : "btn-ghost"}
                  >
                    <Icon name={l.icon} width={16} height={16} />
                    {l.label}
                  </a>
                ))}
              </Reveal>
            )}
          </div>
        </div>

        <div className="mx-auto grid max-w-4xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1fr_240px]">
          <Reveal>
            <h2 className="text-sm font-medium uppercase tracking-widest text-accent">Details</h2>
            <div className="mt-5 space-y-5 text-lg leading-relaxed text-fg/85">
              {(project.description || project.summary || "No details yet.").split(/\n{2,}/).map((para, i) => (
                <p key={i} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>
            {isAdmin && (
              <aside className="mt-12 rounded-3xl border border-dashed border-accent/40 bg-accent-soft/40 p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-medium uppercase tracking-widest text-accent">Admin notes</h2>
                  <Link href={`/admin/projects/${project.id}`} className="text-sm font-medium text-accent hover:underline">
                    Edit project
                  </Link>
                </div>
                <p className="mt-1 text-xs text-muted">Only you can see this.</p>
                <div className="mt-4 text-sm leading-relaxed">
                  {notes ? <Linkify text={notes} /> : <span className="text-muted">No notes yet.</span>}
                </div>
              </aside>
            )}
          </Reveal>
          <Reveal delay={100} as="section">
            <dl className="space-y-6 rounded-3xl border border-line bg-card p-6 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-widest text-muted">Status</dt>
                <dd className="mt-2">
                  <StatusBadge status={project.status} />
                </dd>
              </div>
              {project.productionUrl && (
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted">Production</dt>
                  <dd className="mt-1.5 break-all">
                    <a href={project.productionUrl} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-accent">
                      {prettyUrl(project.productionUrl)}
                    </a>
                  </dd>
                </div>
              )}
              {project.githubUrl && (
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted">GitHub</dt>
                  <dd className="mt-1.5 break-all">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-accent">
                      {prettyUrl(project.githubUrl).replace(/^github\.com\//, "")}
                    </a>
                  </dd>
                </div>
              )}
              {project.tags.length > 0 && (
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted">Built with</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.tags.map((t) => (
                      <span key={t} className="rounded-md bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
              {project.updatedAt && (
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted">Updated</dt>
                  <dd className="mt-1.5">
                    {new Date(project.updatedAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                  </dd>
                </div>
              )}
            </dl>
          </Reveal>
        </div>

        {next && (
          <div className="border-t border-line">
            <Link
              href={`/projects/${next.slug}`}
              className="group mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-10 sm:px-8"
            >
              <span>
                <span className="block text-xs uppercase tracking-widest text-muted">Next project</span>
                <span className="mt-1 block text-2xl font-semibold tracking-tight transition group-hover:text-accent">
                  {next.title}
                </span>
              </span>
              <span className="text-2xl transition group-hover:translate-x-1 group-hover:text-accent">→</span>
            </Link>
          </div>
        )}
      </main>
    </>
  );
}
