export type Social = { platform: string; url: string };

export type ProfileData = {
  name: string;
  headline: string;
  bio: string;
  location: string;
  photoUrl: string;
  interests: string[];
  phone: string;
  email: string;
  socials: Social[];
  countries: string[];
};

export type ProjectData = {
  id: string;
  slug: string;
  title: string;
  logoUrl: string;
  summary: string;
  description: string;
  status: string;
  link: string;
  githubUrl: string;
  productionUrl: string;
  tags: string[];
  order: number;
  isPublic: boolean;
  updatedAt: string;
};

/** Admin-only view of a project: includes private notes. */
export type AdminProjectData = ProjectData & { notes: string };

export const STATUSES = ["Live", "In progress", "Beta", "Paused", "Archived", "Idea"] as const;
