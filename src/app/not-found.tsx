import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid flex-1 place-items-center px-6 py-24 text-center">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-accent">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">That page isn&apos;t here.</h1>
        <Link href="/" className="btn-primary mt-8">
          Back home
        </Link>
      </div>
    </main>
  );
}
