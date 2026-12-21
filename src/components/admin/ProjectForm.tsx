"use client";

import Link from "next/link";
import { useActionState } from "react";
import { saveProject } from "@/app/actions/admin";
import { STATUSES, type AdminProjectData } from "@/lib/types";
import { ImageField } from "./ImageField";
import { submitWithoutReset } from "./useNoResetAction";

export function ProjectForm({ project }: { project?: AdminProjectData }) {
  const [state, action, pending] = useActionState(saveProject, undefined);
  const p = project;
  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-8">
      {p && <input type="hidden" name="id" value={p.id} />}
      <section className="grid gap-5 rounded-3xl border border-line bg-card p-6 sm:grid-cols-2">
        <h2 className="text-sm font-medium uppercase tracking-widest text-muted sm:col-span-2">Card</h2>
        <div className="sm:col-span-2">
          <ImageField label="Logo" urlName="logoUrl" fileName="logoFile" defaultUrl={p?.logoUrl ?? ""} />
        </div>
        <div>
          <label className="label" htmlFor="title">Title *</label>
          <input id="title" name="title" required defaultValue={p?.title} className="field" />
        </div>
        <div>
          <label className="label" htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue={p?.status ?? "In progress"} className="field">
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="summary">Short description</label>
          <input id="summary" name="summary" maxLength={200} defaultValue={p?.summary} className="field" placeholder="One or two lines shown on the card" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="link">Link</label>
          <input id="link" name="link" type="url" defaultValue={p?.link} className="field" placeholder="https://… shown on the card" />
        </div>
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line p-4 sm:col-span-2 has-[:checked]:border-accent has-[:checked]:bg-accent-soft/40">
          <input
            type="checkbox"
            name="isPublic"
            defaultChecked={p?.isPublic ?? true}
            className="mt-0.5 size-4 accent-[var(--accent)]"
          />
          <span>
            <span className="block text-sm font-medium">Public</span>
            <span className="block text-sm text-muted">
              Show this project to visitors. When unchecked, only you (admin) can see it.
            </span>
          </span>
        </label>
      </section>

      <section className="grid gap-5 rounded-3xl border border-line bg-card p-6 sm:grid-cols-2">
        <h2 className="text-sm font-medium uppercase tracking-widest text-muted sm:col-span-2">Project page</h2>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="description">Details</label>
          <textarea id="description" name="description" rows={8} defaultValue={p?.description} className="field" placeholder="What it is, why you built it, what you learned. Blank lines start new paragraphs." />
        </div>
        <div>
          <label className="label" htmlFor="githubUrl">GitHub URL</label>
          <input id="githubUrl" name="githubUrl" type="url" defaultValue={p?.githubUrl} className="field" placeholder="https://github.com/…" />
        </div>
        <div>
          <label className="label" htmlFor="productionUrl">Production URL</label>
          <input id="productionUrl" name="productionUrl" type="url" defaultValue={p?.productionUrl} className="field" placeholder="https://…" />
        </div>
        <div>
          <label className="label" htmlFor="tags">Tech / tags</label>
          <input id="tags" name="tags" defaultValue={p?.tags.join(", ")} className="field" placeholder="Next.js, MongoDB, Tailwind" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="slug">URL slug</label>
            <input id="slug" name="slug" defaultValue={p?.slug} className="field" placeholder="auto" />
          </div>
          <div>
            <label className="label" htmlFor="order">Order</label>
            <input id="order" name="order" type="number" defaultValue={p?.order ?? 0} className="field" />
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-dashed border-accent/40 bg-accent-soft/30 p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <label className="text-sm font-medium uppercase tracking-widest text-accent" htmlFor="notes">
            Admin notes
          </label>
          <span className="text-xs text-muted">Only you can see these. Visitors never do.</span>
        </div>
        <textarea
          id="notes"
          name="notes"
          rows={6}
          defaultValue={p?.notes}
          className="field mt-3"
          placeholder="Ideas, links, comments, to-dos… URLs become clickable on the project page."
        />
      </section>

      {state?.error && (
        <p role="alert" className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
          {state.error}
        </p>
      )}
      <div className="flex items-center gap-3">
        <button type="submit" disabled={pending} className="btn-accent">
          {pending ? "Saving…" : p ? "Save changes" : "Create project"}
        </button>
        <Link href="/admin" className="btn-ghost">
          Cancel
        </Link>
      </div>
    </form>
  );
}
