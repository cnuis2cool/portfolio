# Portfolio

A private, responsive portfolio built with **Next.js 16 (App Router)**, **MongoDB (Mongoose)** and **Tailwind CSS 4**.

- **Home**: hero with photo, headline and social links; quick stats; about me (bio, interests, email, phone); project cards; interactive world map of countries visited.
- **Project pages**: click a card to open `/projects/<slug>` with details, status, tech tags, GitHub and production links.
- **Admin** (`/admin`): add, edit, reorder and delete projects (logo upload or URL); edit profile, photo, socials and visited countries; change both accounts' usernames and passwords.
- **Public / private projects**: each project has a *Public* toggle. Visitors only see public projects (a private project's page returns 404 for them); the admin sees everything, with a *Private* badge on hidden ones. Projects created before this toggle existed count as public.
- **Admin notes**: each project has a notes field for ideas, links and comments. Notes are only ever loaded for the admin and show on the project page in an admin-only panel, with links made clickable.
- **Auth**: the whole site needs a sign-in. A **visitor** account can view; a separate **admin** account can view and edit. Passwords are bcrypt-hashed in MongoDB; sessions are signed JWTs in an httpOnly cookie. `src/proxy.ts` gates every route, and every page and server action re-checks the session.
- Light and dark mode follow the device setting. Images are stored in MongoDB, so it runs on any host with no disk.

## Run it locally

Needs Node 20.9+ and a MongoDB (local, Docker, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster).

```bash
npm install
cp .env.example .env.local      # then edit the values
npm run seed                    # creates both accounts + sample content
npm run dev                     # http://localhost:3000
```

No MongoDB installed? `docker run -d -p 27017:27017 --name mongo mongo:8`.

### Environment variables

| Name | What it is |
| --- | --- |
| `MONGODB_URI` | Mongo connection string, e.g. `mongodb+srv://user:pass@cluster.mongodb.net/portfolio` |
| `SESSION_SECRET` | 32+ random characters (`openssl rand -base64 48`) |
| `SITE_USERNAME` / `SITE_PASSWORD` | Visitor login |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | Admin login (must be a different username) |

The username/password variables are only read by `npm run seed`. After that, change credentials in **Admin → Accounts**. Re-running `npm run seed` resets both accounts to the values in `.env.local` (handy if you get locked out). `npm run seed -- --reset` also replaces the profile and projects with the samples.

## Deploy

Works on Vercel, Render, Railway, Fly or any Node host:

1. Push this folder to a GitHub repo and import it on your host.
2. Set the environment variables above (use your Atlas URI; allow your host's IPs in Atlas Network Access).
3. Run `npm run seed` once against the production database (locally with the production `MONGODB_URI` is fine).

## Project layout

```
src/
  proxy.ts                 route gate (Next 16's replacement for middleware)
  app/
    page.tsx               home
    projects/[slug]/       project page
    login/                 sign-in
    admin/                 projects, profile, accounts
    actions/               server actions (auth + admin), all re-check the session
    api/assets/[id]/       serves uploaded images from MongoDB
  components/              UI (cards, map, icons, admin forms)
  lib/                     db, models, session, data access, countries, map data
scripts/
  seed.ts                  accounts + sample content
  build-map.ts             regenerates the precomputed world map paths
```

## Scripts

`npm run dev` · `npm run build` · `npm start` · `npm run lint` · `npm run typecheck` · `npm run seed` · `npm run build:map`
