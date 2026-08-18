import Link from "next/link";

export function PageShell({
  title,
  eyebrow,
  intro,
  children,
}: {
  title: string;
  eyebrow?: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-[30px] border border-white/10 bg-slate-900/60 p-6 sm:p-8">
        <div className="text-xs uppercase tracking-[0.32em] text-cyan-300">{eyebrow ?? "VictorSEO"}</div>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">{title}</h1>
        {intro ? <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">{intro}</p> : null}
      </div>
      {children}
    </main>
  );
}

export function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="glass-panel p-6">
      <h2 className="mb-4 text-xl font-semibold text-white">{title}</h2>
      {children}
    </div>
  );
}

export function ActionRow({
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: {
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <div className="mt-8 flex flex-wrap gap-4">
      <Link href={primaryHref} className="inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300">
        {primaryLabel}
      </Link>
      {secondaryLabel && secondaryHref ? (
        <Link href={secondaryHref} className="inline-flex rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:border-cyan-300/40">
          {secondaryLabel}
        </Link>
      ) : null}
    </div>
  );
}
