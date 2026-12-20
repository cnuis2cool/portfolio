import "server-only";
import { connectDB } from "./db";
import { Profile, Project } from "./models";
import type { ProfileData, ProjectData } from "./types";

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
    updatedAt: p.updatedAt ? new Date(p.updatedAt).toISOString() : "",
  };
}

export async function listProjects(): Promise<ProjectData[]> {
  await connectDB();
  const rows = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
  return rows.map(toProject);
}

export async function getProjectBySlug(slug: string): Promise<ProjectData | null> {
  await connectDB();
  const p = await Project.findOne({ slug }).lean();
  return p ? toProject(p) : null;
}

export async function getProjectById(id: string): Promise<ProjectData | null> {
  await connectDB();
  if (!/^[a-f0-9]{24}$/i.test(id)) return null;
  const p = await Project.findById(id).lean();
  return p ? toProject(p) : null;
}
