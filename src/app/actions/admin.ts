"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/dal";
import { Profile, Project, User } from "@/lib/models";
import { STATUSES } from "@/lib/types";
import { saveImage } from "@/lib/uploads";

export type FormState = { error?: string; ok?: string } | undefined;

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const list = (v: string) =>
  v
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);

function url(v: string, field: string) {
  if (!v) return "";
  if (v.startsWith("/")) return v;
  try {
    const u = new URL(v);
    if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error();
    return u.toString();
  } catch {
    throw new Error(`${field} must be a full http(s) URL.`);
  }
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

function refresh() {
  revalidatePath("/", "layout");
}

export async function saveProject(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  await connectDB();
  const id = str(fd, "id");
  let savedSlug = "";
  try {
    const title = str(fd, "title");
    if (!title) return { error: "Title is required." };
    const status = str(fd, "status") as (typeof STATUSES)[number];
    if (!(STATUSES as readonly string[]).includes(status)) return { error: "Pick a valid status." };
    const slug = slugify(str(fd, "slug") || title);
    if (!slug) return { error: "Slug can only use letters, numbers and dashes." };

    const clash = await Project.findOne({ slug, ...(id ? { _id: { $ne: id } } : {}) }).lean();
    if (clash) return { error: `Another project already uses the slug "${slug}".` };

    const uploaded = await saveImage(fd.get("logoFile"));
    const doc = {
      title,
      slug,
      status,
      summary: str(fd, "summary"),
      description: String(fd.get("description") ?? ""),
      logoUrl: uploaded ?? url(str(fd, "logoUrl"), "Logo URL"),
      link: url(str(fd, "link"), "Link"),
      githubUrl: url(str(fd, "githubUrl"), "GitHub URL"),
      productionUrl: url(str(fd, "productionUrl"), "Production URL"),
      tags: list(str(fd, "tags")),
      order: Number(str(fd, "order")) || 0,
      isPublic: fd.get("isPublic") === "on",
      notes: String(fd.get("notes") ?? "").trim(),
    };

    if (id) {
      const res = await Project.findByIdAndUpdate(id, doc, { runValidators: true });
      if (!res) return { error: "That project no longer exists." };
    } else {
      await Project.create(doc);
    }
    savedSlug = slug;
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Could not save the project." };
  }
  refresh();
  redirect(`/admin?saved=${encodeURIComponent(savedSlug)}`);
}

export async function deleteProject(fd: FormData) {
  await requireAdmin();
  await connectDB();
  await Project.findByIdAndDelete(str(fd, "id"));
  refresh();
  redirect("/admin?deleted=1");
}

export async function saveProfile(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  await connectDB();
  try {
    const platforms = fd.getAll("socialPlatform").map(String);
    const urls = fd.getAll("socialUrl").map(String);
    const socials = platforms
      .map((platform, i) => ({ platform: platform.trim(), url: (urls[i] ?? "").trim() }))
      .filter((s) => s.platform && s.url)
      .map((s) => ({
        platform: s.platform,
        url: s.platform.toLowerCase() === "email" && !s.url.includes("://") ? `mailto:${s.url}` : url(s.url, s.platform),
      }));

    const email = str(fd, "email");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Email doesn't look right." };

    const uploaded = await saveImage(fd.get("photoFile"));
    await Profile.findOneAndUpdate(
      { key: "main" },
      {
        name: str(fd, "name"),
        headline: str(fd, "headline"),
        bio: String(fd.get("bio") ?? "").trim(),
        location: str(fd, "location"),
        photoUrl: uploaded ?? url(str(fd, "photoUrl"), "Photo URL"),
        interests: list(str(fd, "interests")),
        phone: str(fd, "phone"),
        email,
        socials,
        countries: [...new Set(fd.getAll("countries").map(String).filter((c) => /^[A-Z]{2}$/.test(c)))],
      },
      { upsert: true, runValidators: true },
    );
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Could not save the profile." };
  }
  refresh();
  return { ok: "Profile saved." };
}

export async function updateAccount(_prev: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  await connectDB();
  const role = str(fd, "role");
  if (role !== "admin" && role !== "viewer") return { error: "Unknown account." };
  const username = str(fd, "username").toLowerCase();
  const password = String(fd.get("password") ?? "");
  const confirm = String(fd.get("confirm") ?? "");

  if (!/^[a-z0-9._-]{3,32}$/.test(username))
    return { error: "Username needs 3–32 characters: letters, numbers, dot, dash or underscore." };
  if (password && password.length < 8) return { error: "Password needs at least 8 characters." };
  if (password !== confirm) return { error: "Passwords don't match." };

  const existing = await User.findOne({ role });
  const taken = await User.findOne({ username, role: { $ne: role } }).lean();
  if (taken) return { error: "That username belongs to the other account." };
  if (!existing && !password) return { error: "Set a password for this new account." };

  const update: Record<string, string> = { username, role };
  if (password) update.passwordHash = await bcrypt.hash(password, 12);
  await User.findOneAndUpdate({ role }, update, { upsert: true });

  const who = role === "admin" ? "Admin" : "Visitor";
  return {
    ok:
      role === "admin" && me.username !== username
        ? `${who} account updated. Use the new username next time you sign in.`
        : `${who} account updated.`,
  };
}
