"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/admin", label: "Projects" },
  { href: "/admin/profile", label: "Profile" },
  { href: "/admin/accounts", label: "Accounts" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto">
      {tabs.map((t) => {
        const active = t.href === "/admin" ? path === "/admin" || path.startsWith("/admin/projects") : path.startsWith(t.href);
        return (
          <Link
            key={t.href}
            href={t.href}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition ${
              active ? "bg-fg text-bg" : "text-muted hover:bg-card hover:text-fg"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
