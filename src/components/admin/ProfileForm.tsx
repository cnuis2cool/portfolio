"use client";

import { useActionState, useMemo, useState } from "react";
import { saveProfile } from "@/app/actions/admin";
import { Icon, SOCIAL_PLATFORMS } from "@/components/icons";
import type { ProfileData, Social } from "@/lib/types";
import { ImageField } from "./ImageField";
import { submitWithoutReset } from "./useNoResetAction";

type Country = { code: string; name: string; flag: string };

export function ProfileForm({ profile, countries }: { profile: ProfileData; countries: Country[] }) {
  const [state, action, pending] = useActionState(saveProfile, undefined);
  const [socials, setSocials] = useState<Social[]>(profile.socials.length ? profile.socials : [{ platform: "GitHub", url: "" }]);
  const [selected, setSelected] = useState<Set<string>>(new Set(profile.countries));
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? countries.filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase() === q) : countries;
  }, [countries, query]);

  const toggle = (code: string) =>
    setSelected((s) => {
      const n = new Set(s);
      if (n.has(code)) n.delete(code);
      else n.add(code);
      return n;
    });

  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-8">
      <section className="grid gap-5 rounded-3xl border border-line bg-card p-6 sm:grid-cols-2">
        <h2 className="text-sm font-medium uppercase tracking-widest text-muted sm:col-span-2">About me</h2>
        <div className="sm:col-span-2">
          <ImageField label="Photo" urlName="photoUrl" fileName="photoFile" defaultUrl={profile.photoUrl} round />
        </div>
        <div>
          <label className="label" htmlFor="name">Name</label>
          <input id="name" name="name" defaultValue={profile.name} className="field" required />
        </div>
        <div>
          <label className="label" htmlFor="location">Location</label>
          <input id="location" name="location" defaultValue={profile.location} className="field" placeholder="City, Country" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="headline">Headline</label>
          <input id="headline" name="headline" defaultValue={profile.headline} className="field" placeholder="I build calm, useful software." />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="bio">Bio</label>
          <textarea id="bio" name="bio" rows={6} defaultValue={profile.bio} className="field" placeholder="Blank lines start new paragraphs." />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="interests">Interests</label>
          <input id="interests" name="interests" defaultValue={profile.interests.join(", ")} className="field" placeholder="Photography, Hiking, Chess" />
          <p className="mt-1.5 text-xs text-muted">Separate with commas.</p>
        </div>
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" defaultValue={profile.email} className="field" />
        </div>
        <div>
          <label className="label" htmlFor="phone">Contact number</label>
          <input id="phone" name="phone" type="tel" defaultValue={profile.phone} className="field" placeholder="+1 555 123 4567" />
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-card p-6">
        <h2 className="mb-5 text-sm font-medium uppercase tracking-widest text-muted">Social links</h2>
        <ul className="space-y-3">
          {socials.map((s, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon name={s.platform} />
              </span>
              <select
                name="socialPlatform"
                value={s.platform}
                onChange={(e) => setSocials((a) => a.map((x, j) => (j === i ? { ...x, platform: e.target.value } : x)))}
                className="field w-36 shrink-0"
              >
                {[...new Set([...SOCIAL_PLATFORMS, s.platform])].map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
              <input
                name="socialUrl"
                value={s.url}
                onChange={(e) => setSocials((a) => a.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))}
                className="field"
                placeholder="https://…"
              />
              <button
                type="button"
                aria-label="Remove link"
                onClick={() => setSocials((a) => a.filter((_, j) => j !== i))}
                className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-red-500/10 hover:text-red-600"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setSocials((a) => [...a, { platform: "Website", url: "" }])} className="btn-ghost mt-4">
          + Add link
        </button>
      </section>

      <section className="rounded-3xl border border-line bg-card p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-medium uppercase tracking-widest text-muted">
            Countries visited <span className="ml-1 rounded-full bg-accent-soft px-2 py-0.5 text-accent">{selected.size}</span>
          </h2>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search countries…" className="field max-w-60" />
        </div>
        {[...selected].map((c) => (
          <input key={c} type="hidden" name="countries" value={c} />
        ))}
        {selected.size > 0 && (
          <div className="mb-4 flex flex-wrap gap-1.5">
            {[...selected]
              .map((c) => countries.find((x) => x.code === c) ?? { code: c, name: c, flag: "" })
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((c) => (
                <button
                  type="button"
                  key={c.code}
                  onClick={() => toggle(c.code)}
                  className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-fg hover:opacity-80"
                  title="Remove"
                >
                  {c.flag} {c.name} ✕
                </button>
              ))}
          </div>
        )}
        <div className="grid max-h-72 grid-cols-1 gap-1 overflow-y-auto rounded-2xl border border-line p-2 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <label key={c.code} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-bg">
              <input type="checkbox" checked={selected.has(c.code)} onChange={() => toggle(c.code)} className="accent-[var(--accent)]" />
              <span aria-hidden>{c.flag}</span>
              <span className="truncate">{c.name}</span>
            </label>
          ))}
          {filtered.length === 0 && <p className="p-2 text-sm text-muted">No match.</p>}
        </div>
      </section>

      {state?.error && (
        <p role="alert" className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">{state.error}</p>
      )}
      {state?.ok && (
        <p role="status" className="rounded-2xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">{state.ok}</p>
      )}
      <button type="submit" disabled={pending} className="btn-accent">
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}
