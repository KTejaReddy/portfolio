import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-2xl flex-col items-center justify-center bg-[#070709] px-6 py-16 text-center text-[#f5f5f7]">
      <p className="font-mono text-[11px] font-bold tracking-[0.24em] text-[#E11D48] uppercase">
        404 · Page Not Found
      </p>
      <h1 className="font-display mt-3 text-5xl font-extrabold tracking-tight text-white italic uppercase sm:text-6xl">
        Route Not Found
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
        The page you requested could not be found. Explore the project showcase or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#E11D48] px-6 py-2.5 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-[#FF1E2D]"
        >
          Back to Home
        </Link>
        <Link
          href="/projects"
          className="rounded-full border border-white/25 bg-white/5 px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:border-white/50"
        >
          Browse Projects
        </Link>
      </div>
    </main>
  );
}
