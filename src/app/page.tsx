/* eslint-disable @next/next/no-img-element */
import { Header } from "@/components/Header";
import { Icon } from "@/components/icons";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { WorldMap } from "@/components/WorldMap";
import { countryName, flagEmoji } from "@/lib/countries";
import { requireUser } from "@/lib/dal";
import { getProfile, listProjects } from "@/lib/data";
import { MAP_HEIGHT, MAP_WIDTH, worldShapes } from "@/lib/map";

export default async function Home() {
  const session = await requireUser();
  const isAdmin = session.role === "admin";
  const [profile, projects] = await Promise.all([getProfile(), listProjects({ includePrivate: isAdmin })]);
  const shapes = worldShapes();
  const visited = [...profile.countries].sort((a, b) => countryName(a).localeCompare(countryName(b)));
  const worldPct = Math.round((visited.length / 195) * 100);
  const live = projects.filter((p) => p.status === "Live").length;

  return (
    <>
      <Header name={profile.name} />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 md:grid-cols-[1.25fr_1fr] md:pb-28 md:pt-24">
            <Reveal>
              {profile.location && (
                <p className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-line bg-card/70 px-3 py-1 text-xs text-muted">
                  <Icon name="pin" width={13} height={13} /> {profile.location}
                </p>
              )}
              <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
                Hi, I&apos;m {profile.name.split(" ")[0]}.
                {profile.headline && <span className="mt-2 block text-muted">{profile.headline}</span>}
              </h1>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn-primary">
                  See my work
                </a>
                {profile.email && (
                  <a href={`mailto:${profile.email}`} className="btn-ghost">
                    Get in touch
                  </a>
                )}
              </div>
              {profile.socials.length > 0 && (
                <ul className="mt-8 flex flex-wrap gap-2">
                  {profile.socials.map((s) => (
                    <li key={s.platform + s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.platform}
                        title={s.platform}
                        className="grid size-10 place-items-center rounded-full border border-line bg-card text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                      >
                        <Icon name={s.platform} />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
            <Reveal delay={120} className="mx-auto w-full max-w-60 sm:max-w-xs md:max-w-sm">
              <div className="relative">
                <div aria-hidden className="absolute -inset-3 rotate-3 rounded-[2.5rem] bg-accent/20" />
                {profile.photoUrl ? (
                  <img
                    src={profile.photoUrl}
                    alt={`Photo of ${profile.name}`}
                    className="relative aspect-[4/5] w-full rounded-[2rem] border border-line object-cover"
                  />
                ) : (
                  <div className="relative grid aspect-[4/5] w-full place-items-center rounded-[2rem] border border-line bg-card text-7xl font-semibold text-muted">
                    {profile.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-line bg-card/50">
          <dl className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-line px-5 sm:px-8">
            {[
              [projects.length, projects.length === 1 ? "Project" : "Projects"],
              [live, "Live now"],
              [visited.length, visited.length === 1 ? "Country visited" : "Countries visited"],
            ].map(([n, label]) => (
              <div key={String(label)} className="px-2 py-7 text-center">
                <dt className="text-xs uppercase tracking-widest text-muted">{label}</dt>
                <dd className="mt-1 text-3xl font-semibold tabular-nums tracking-tight sm:text-4xl">{n}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <div className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
            <Reveal>
              <p className="text-sm font-medium uppercase tracking-widest text-accent">About me</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A little about who I am.</h2>
            </Reveal>
            <Reveal delay={100}>
              <div className="space-y-4 text-lg leading-relaxed text-fg/85">
                {(profile.bio || "Add a bio from the admin page.").split(/\n{2,}/).map((para, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {para}
                  </p>
                ))}
              </div>
              {profile.interests.length > 0 && (
                <div className="mt-10">
                  <h3 className="text-sm font-medium uppercase tracking-widest text-muted">Interests</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {profile.interests.map((i) => (
                      <li
                        key={i}
                        className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm transition hover:border-accent hover:text-accent"
                      >
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {(profile.email || profile.phone) && (
                <div className="mt-10 grid gap-3 sm:grid-cols-2">
                  {profile.email && (
                    <a
                      href={`mailto:${profile.email}`}
                      className="group flex items-center gap-3 rounded-2xl border border-line bg-card p-4 transition hover:border-accent"
                    >
                      <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                        <Icon name="email" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-muted">Email</span>
                        <span className="block truncate font-medium group-hover:text-accent">{profile.email}</span>
                      </span>
                    </a>
                  )}
                  {profile.phone && (
                    <a
                      href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}
                      className="group flex items-center gap-3 rounded-2xl border border-line bg-card p-4 transition hover:border-accent"
                    >
                      <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                        <Icon name="phone" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-muted">Phone</span>
                        <span className="block truncate font-medium group-hover:text-accent">{profile.phone}</span>
                      </span>
                    </a>
                  )}
                </div>
              )}
            </Reveal>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-line bg-card/40">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium uppercase tracking-widest text-accent">Projects</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Things I&apos;ve built.</h2>
              </div>
              <p className="max-w-sm text-muted">
                Pick a card to see the details, code and live site.
                {isAdmin && projects.some((p) => !p.isPublic) && " Private projects are shown to you only."}
              </p>
            </Reveal>
            {projects.length === 0 ? (
              <p className="mt-12 rounded-3xl border border-dashed border-line p-12 text-center text-muted">
                No projects yet. Add one from the admin page.
              </p>
            ) : (
              <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((p, i) => (
                  <Reveal as="li" key={p.id} delay={(i % 3) * 80}>
                    <ProjectCard project={p} />
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Travels */}
        <section id="travels" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-accent">Travels</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                {visited.length} {visited.length === 1 ? "country" : "countries"} and counting.
              </h2>
            </div>
            <p className="text-muted">About {worldPct}% of the world so far. Hover the map to explore.</p>
          </Reveal>
          <Reveal delay={100} className="mt-10 rounded-3xl border border-line bg-card p-4 sm:p-8">
            <WorldMap shapes={shapes} visited={visited} width={MAP_WIDTH} height={MAP_HEIGHT} />
          </Reveal>
          {visited.length > 0 && (
            <Reveal delay={150}>
              <ul className="mt-6 flex flex-wrap gap-2">
                {visited.map((c) => (
                  <li key={c} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-sm">
                    <span aria-hidden>{flagEmoji(c)}</span> {countryName(c)}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </section>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a href="#" className="hover:text-fg">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
