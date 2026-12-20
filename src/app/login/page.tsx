import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "/";
  const adminOnly = sp.reason === "admin" || next.startsWith("/admin");

  return (
    <main className="relative grid flex-1 place-items-center overflow-hidden px-5 py-16">
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
      <div className="relative w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 grid size-12 place-items-center rounded-2xl bg-fg text-bg">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
              <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">{adminOnly ? "Admin sign in" : "Welcome"}</h1>
          <p className="mt-2 text-sm text-muted">
            {adminOnly
              ? "Use the admin account to manage projects and the profile."
              : "This portfolio is private. Sign in to continue."}
          </p>
        </div>
        <div className="rounded-3xl border border-line bg-card p-6 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.3)] sm:p-8">
          <LoginForm next={next} />
        </div>
      </div>
    </main>
  );
}
