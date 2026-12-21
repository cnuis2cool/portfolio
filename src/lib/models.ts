import mongoose, { Schema, type Model } from "mongoose";

export const ROLES = ["admin", "viewer"] as const;
export type Role = (typeof ROLES)[number];

export const PROJECT_STATUSES = ["Live", "In progress", "Beta", "Paused", "Archived", "Idea"] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export interface IUser {
  username: string;
  passwordHash: string;
  role: Role;
}
export interface IProject {
  slug: string;
  title: string;
  logoUrl: string;
  summary: string;
  description: string;
  status: ProjectStatus;
  link: string;
  githubUrl: string;
  productionUrl: string;
  tags: string[];
  order: number;
  isPublic: boolean;
  notes: string;
  createdAt?: Date;
  updatedAt?: Date;
}
export interface IProfile {
  key: string;
  name: string;
  headline: string;
  bio: string;
  location: string;
  photoUrl: string;
  interests: string[];
  phone: string;
  email: string;
  socials: { platform: string; url: string }[];
  countries: string[];
}
export interface IAsset {
  contentType: string;
  data: Buffer;
  size?: number;
}

const userSchema = new Schema<IUser>(
  {
    username: { type: String, required: true, unique: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ROLES, required: true },
  },
  { timestamps: true },
);

const projectSchema = new Schema<IProject>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    logoUrl: { type: String, default: "" },
    summary: { type: String, default: "", trim: true },
    description: { type: String, default: "" },
    status: { type: String, enum: PROJECT_STATUSES, default: "In progress" },
    link: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    productionUrl: { type: String, default: "" },
    tags: { type: [String], default: [] },
    order: { type: Number, default: 0 },
    // Projects saved before this field existed have no value and count as public.
    isPublic: { type: Boolean, default: true },
    // Admin-only scratchpad: ideas, links, comments. Never sent to visitors.
    notes: { type: String, default: "" },
  },
  { timestamps: true },
);

const socialSchema = new Schema({ platform: String, url: String }, { _id: false });

const profileSchema = new Schema<IProfile>(
  {
    key: { type: String, default: "main", unique: true },
    name: { type: String, default: "" },
    headline: { type: String, default: "" },
    bio: { type: String, default: "" },
    location: { type: String, default: "" },
    photoUrl: { type: String, default: "" },
    interests: { type: [String], default: [] },
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    socials: { type: [socialSchema], default: [] },
    countries: { type: [String], default: [] }, // ISO 3166-1 alpha-2 codes
  },
  { timestamps: true },
);

const assetSchema = new Schema<IAsset>(
  {
    contentType: { type: String, required: true },
    data: { type: Buffer, required: true },
    size: Number,
  },
  { timestamps: true },
);

function model<T>(name: string, schema: Schema<T>): Model<T> {
  return (mongoose.models[name] as Model<T> | undefined) ?? mongoose.model<T>(name, schema);
}

export const User = model<IUser>("User", userSchema);
export const Project = model<IProject>("Project", projectSchema);
export const Profile = model<IProfile>("Profile", profileSchema);
export const Asset = model<IAsset>("Asset", assetSchema);
