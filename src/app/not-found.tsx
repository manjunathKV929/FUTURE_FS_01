import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center px-4 py-16 sm:px-6">
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#163a5f]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#14171a]">
        The requested page does not exist.
      </h1>
      <p className="mt-3 text-base text-[#4a5565]">
        Return to the portfolio homepage to view projects, skills, and contact
        details.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-md bg-[#163a5f] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f2944]"
      >
        Back to Portfolio
      </Link>
    </main>
  );
}
