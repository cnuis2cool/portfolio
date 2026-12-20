import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { requireAdmin } from "@/lib/dal";
import { getProfile } from "@/lib/data";
import { AdminNav } from "./AdminNav";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  await requireAdmin();
  const profile = await getProfile();
  return (
    <>
      <Header name={profile.name} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-accent">Admin</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">Manage your portfolio</h1>
          </div>
          <AdminNav />
        </div>
        {children}
      </main>
    </>
  );
}
