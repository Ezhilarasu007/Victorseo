import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <div className="text-xs uppercase tracking-[0.32em] text-cyan-300">404</div>
      <h1 className="mt-4 text-4xl font-black text-white">This page is unavailable.</h1>
      <p className="mt-4 max-w-xl text-slate-300">
        The requested VictorSEO route was not found or is not configured in this deployment.
      </p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950">
        Return home
      </Link>
    </main>
  );
}
