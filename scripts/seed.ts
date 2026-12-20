/**
 * Creates the visitor and admin accounts and, on an empty database, a sample profile and projects.
 *   npm run seed            -> create/refresh accounts, add sample content if none exists
 *   npm run seed -- --reset -> also replace profile and projects with the samples
 */
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "../src/lib/db";
import { Profile, Project, User } from "../src/lib/models";

const reset = process.argv.includes("--reset");

function need(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`${name} is not set. Copy .env.example to .env.local and fill it in.`);
  return v;
}

async function upsertUser(role: "admin" | "viewer", username: string, password: string) {
  if (password.length < 8) throw new Error(`${role} password must be at least 8 characters`);
  await User.findOneAndUpdate(
    { role },
    { role, username: username.toLowerCase(), passwordHash: await bcrypt.hash(password, 12) },
    { upsert: true },
  );
  console.log(`✓ ${role} account: ${username}`);
}

async function main() {
  await connectDB();
  const admin = need("ADMIN_USERNAME");
  const viewer = need("SITE_USERNAME");
  if (admin.toLowerCase() === viewer.toLowerCase()) throw new Error("ADMIN_USERNAME and SITE_USERNAME must differ");
  await upsertUser("admin", admin, need("ADMIN_PASSWORD"));
  await upsertUser("viewer", viewer, need("SITE_PASSWORD"));

  if (reset || !(await Profile.exists({ key: "main" }))) {
    await Profile.findOneAndUpdate(
      { key: "main" },
      {
        key: "main",
        name: "Srinivas",
        headline: "Software engineer building calm, useful products.",
        location: "Earth",
        bio: "I'm a software engineer who enjoys turning fuzzy ideas into simple, well-crafted products.\n\nThis is sample text. Sign in as admin and open Admin → Profile to replace it with your own bio, photo, contact details, links and travels.",
        interests: ["Product design", "Open source", "Travel", "Photography", "Running"],
        email: "hello@example.com",
        phone: "+1 555 0100",
        photoUrl: "",
        socials: [
          { platform: "GitHub", url: "https://github.com/" },
          { platform: "LinkedIn", url: "https://www.linkedin.com/" },
          { platform: "X", url: "https://x.com/" },
        ],
        countries: ["IN", "US", "GB", "FR", "JP", "SG", "AE", "IT"],
      },
      { upsert: true },
    );
    console.log("✓ sample profile");
  }

  if (reset) await Project.deleteMany({});
  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany([
      {
        slug: "portfolio",
        title: "Portfolio",
        summary: "This site: a private, responsive portfolio with an admin area, built on Next.js and MongoDB.",
        description:
          "A modern, minimalist portfolio with sign-in for visitors and a separate admin account.\n\nProjects, profile and travels are all editable from the admin area, and images are stored in MongoDB so it runs anywhere.",
        status: "Live",
        link: "https://example.com",
        githubUrl: "https://github.com/",
        productionUrl: "https://example.com",
        tags: ["Next.js", "MongoDB", "Tailwind CSS"],
        order: 1,
      },
      {
        slug: "trip-planner",
        title: "Trip Planner",
        summary: "Plan multi-city trips with a shared itinerary, budgets and offline maps.",
        description: "Sample project. Replace it from Admin → Projects.",
        status: "In progress",
        link: "https://example.com",
        githubUrl: "https://github.com/",
        tags: ["React Native", "Supabase"],
        order: 2,
      },
      {
        slug: "habit-garden",
        title: "Habit Garden",
        summary: "A playful habit tracker where every streak grows a plant.",
        description: "Sample project. Replace it from Admin → Projects.",
        status: "Idea",
        tags: ["SvelteKit"],
        order: 3,
      },
    ]);
    console.log("✓ sample projects");
  }
}

main()
  .then(() => mongoose.disconnect())
  .catch(async (e) => {
    console.error("✗", e instanceof Error ? e.message : e);
    await mongoose.disconnect();
    process.exit(1);
  });
