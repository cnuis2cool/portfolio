import "server-only";
import { connectDB } from "./db";
import { Profile, Project } from "./models";
import type { AdminProjectData, ProfileData, ProjectData } from "./types";

const EMPTY_PROFILE: ProfileData = {
  name: "Your Name",
  headline: "",
  bio: "",
  location: "",
  photoUrl: "",
  interests: [],
  phone: "",
  email: "",
  socials: [],
  countries: [],
};

export async function getProfile(): Promise<ProfileData> {
  await connectDB();
  const p = await Profile.findOne({ key: "main" }).lean();
  if (!p) return EMPTY_PROFILE;
  return {
    name: p.name ?? "",
    headline: p.headline ?? "",
    bio: p.bio ?? "",
    location: p.location ?? "",
    photoUrl: p.photoUrl ?? "",
    interests: p.interests ?? [],
    phone: p.phone ?? "",
    email: p.email ?? "",
    socials: (p.socials ?? []).map((s) => ({ platform: s.platform ?? "", url: s.url ?? "" })),
    countries: p.countries ?? [],
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toProject(p: any): ProjectData {
  return {
    id: String(p._id),
    slug: p.slug,
    title: p.title,
    logoUrl: p.logoUrl ?? "",
    summary: p.summary ?? "",
    description: p.description ?? "",
    status: p.status ?? "In progress",
    link: p.link ?? "",
    githubUrl: p.githubUrl ?? "",
    productionUrl: p.productionUrl ?? "",
    tags: p.tags ?? [],
    order: p.order ?? 0,
    isPublic: p.isPublic !== false,
    updatedAt: p.updatedAt ? new Date(p.updatedAt).toISOString() : "",
  };
}

// Visitors only see public projects. A missing flag (older documents) counts as public.
const PUBLIC_FILTER = { isPublic: { $ne: false } };

/** Projects for the site. Private ones are included only when the viewer is the admin. */
export async function listProjects({ includePrivate = false } = {}): Promise<ProjectData[]> {
  await connectDB();
  const rows = await Project.find(includePrivate ? {} : PUBLIC_FILTER)
    .select("-notes")
    .sort({ order: 1, createdAt: -1 })
    .lean();
  return rows.map(toProject);
}

export async function getProjectBySlug(slug: string, { includePrivate = false } = {}): Promise<ProjectData | null> {
  await connectDB();
  const p = await Project.findOne({ slug, ...(includePrivate ? {} : PUBLIC_FILTER) })
    .select("-notes")
    .lean();
  return p ? toProject(p) : null;
}

/** Admin only: a project with its private notes. Callers must have checked requireAdmin(). */
export async function getProjectNotes(id: string): Promise<string> {
  await connectDB();
  const p = await Project.findById(id).select("notes").lean();
  return p?.notes ?? "";
}

/** Admin only: the full project, notes included, for the edit form. */
export async function getProjectForAdmin(id: string): Promise<AdminProjectData | null> {
  await connectDB();
  if (!/^[a-f0-9]{24}$/i.test(id)) return null;
  const p = await Project.findById(id).lean();
  return p ? { ...toProject(p), notes: p.notes ?? "" } : null;
}
