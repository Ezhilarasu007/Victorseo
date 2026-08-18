import Link from "next/link";
import { AnalysisForm } from "@/components/analysis-form";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <section className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-cyan-200">
          VictorSEO Smart Navigation Engine
        </div>
        <h1 className="text-3xl font-black text-white sm:text-4xl">
          Enter Any Video, Shorts, or Channel URL
        </h1>
        <p className="max-w-2xl mx-auto text-sm text-slate-300">
          Paste your link below to run an instant AI SEO scan, audit channel metadata, or explore creator growth packages.
        </p>
      </section>

      {/* Embedded Analyzer Form */}
      <AnalysisForm />

      {/* Navigation Quick Links */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 pt-4">
        <Link href="/promotion" className="glass-panel p-5 text-center transition hover:border-cyan-400">
          <div className="text-2xl mb-1">🚀</div>
          <div className="font-bold text-white text-sm">Growth Store</div>
          <div className="text-xs text-slate-400 mt-1">Watch Hours, Likes, Comments</div>
        </Link>

        <Link href="/youtube-title-generator" className="glass-panel p-5 text-center transition hover:border-cyan-400">
          <div className="text-2xl mb-1">⚡</div>
          <div className="font-bold text-white text-sm">AI Title Generator</div>
          <div className="text-xs text-slate-400 mt-1">High-CTR title ideas</div>
        </Link>

        <Link href="/youtube-seo" className="glass-panel p-5 text-center transition hover:border-cyan-400">
          <div className="text-2xl mb-1">🔍</div>
          <div className="font-bold text-white text-sm">YouTube SEO Audit</div>
          <div className="text-xs text-slate-400 mt-1">Metadata & score audit</div>
        </Link>

        <Link href="/pricing" className="glass-panel p-5 text-center transition hover:border-cyan-400">
          <div className="text-2xl mb-1">💎</div>
          <div className="font-bold text-white text-sm">Pricing & Plans</div>
          <div className="text-xs text-slate-400 mt-1">Creator growth packages</div>
        </Link>
      </div>
    </main>
  );
}
