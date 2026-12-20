import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { getSession } from "@/lib/dal";

export async function Header({ name }: { name: string }) {
  const session = await getSession();
  const first = name.split(" ")[0] || "Home";
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/75 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid size-7 place-items-center rounded-lg bg-fg text-xs text-bg">{first[0]}</span>
          <span className="hidden sm:inline">{first}</span>
        </Link>
        <div className="flex items-center gap-1 text-sm">
          <Link href="/#about" className="rounded-full px-3 py-1.5 text-muted transition hover:bg-card hover:text-fg">
            About
          </Link>
          <Link href="/#projects" className="rounded-full px-3 py-1.5 text-muted transition hover:bg-card hover:text-fg">
            Projects
          </Link>
          <Link href="/#travels" className="hidden rounded-full px-3 py-1.5 text-muted transition hover:bg-card hover:text-fg sm:inline">
            Travels
          </Link>
          {session?.role === "admin" && (
            <Link href="/admin" className="rounded-full px-3 py-1.5 font-medium text-accent transition hover:bg-accent-soft">
              Admin
            </Link>
          )}
          {session && (
            <form action={logout}>
              <button className="ml-1 rounded-full border border-line px-3 py-1.5 text-muted transition hover:border-fg/30 hover:text-fg">
                Sign out
              </button>
            </form>
          )}
        </div>
      </nav>
    </header>
  );
}
