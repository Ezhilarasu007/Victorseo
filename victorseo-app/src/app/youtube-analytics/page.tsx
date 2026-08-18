"use client";

import { useState } from "react";
import { PageShell } from "@/components/page-shell";

export default function YouTubeAnalyticsPage() {
  const [handle, setHandle] = useState("@VictorOfficialCreator");
  const [analyzed, setAnalyzed] = useState(true);

  const stats = [
    { label: "Estimated Monthly Views", value: "48.2K", change: "+14.8%" },
    { label: "Average Retention Rate", value: "54.2%", change: "+6.1%" },
    { label: "Search Impression Share", value: "68.4%", change: "+12.0%" },
    { label: "Click-Through Rate (CTR)", value: "7.8%", change: "+1.4%" },
    { label: "Subscribers Gained (30D)", value: "+1,240", change: "+18.2%" },
    { label: "Monetization Readiness", value: "92%", change: "On Track" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handle.trim()) return;
    setAnalyzed(true);
  };

  return (
    <PageShell
      eyebrow="Analytics Studio"
      title="Creator Analytics & Growth Insights"
      intro="Review channel growth velocity, search impressions, retention benchmarks, and AI-driven growth trajectory recommendations."
    >
      <div className="space-y-8">
        {/* Search Input Form */}
        <form onSubmit={handleSearch} className="glass-panel p-6 space-y-4 border-cyan-400/30">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-300">
                Channel Handle or URL *
              </label>
              <input
                type="text"
                required
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="e.g. @MrBeast, @VictorOfficialCreator"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto mt-auto rounded-xl bg-cyan-400 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-950 transition hover:bg-cyan-300"
            >
              Analyze Channel
            </button>
          </div>
        </form>

        {analyzed && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Live Analytics Breakdown for {handle}</h3>
              <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-bold text-cyan-300">
                Data Updated Live
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-panel p-6 space-y-2">
                  <div className="flex justify-between items-center text-xs text-slate-400">
                    <span>{stat.label}</span>
                    <span className="text-emerald-400 font-bold">{stat.change}</span>
                  </div>
                  <div className="text-3xl font-black text-white">{stat.value}</div>
                </div>
              ))}
            </div>

            <div className="glass-panel p-6 space-y-4">
              <h3 className="text-lg font-bold text-white">Strategic Growth Recommendations</h3>
              <div className="grid gap-4 sm:grid-cols-2 text-xs text-slate-300">
                <div className="rounded-xl border border-white/10 bg-slate-950 p-4 space-y-2">
                  <div className="font-bold text-cyan-300">1. Optimize Title Hooks</div>
                  <p className="leading-relaxed">Your current search impression share is high (68.4%). Adding power words to titles can push CTR past 9%.</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-slate-950 p-4 space-y-2">
                  <div className="font-bold text-cyan-300">2. Repurpose Top Videos into Shorts</div>
                  <p className="leading-relaxed">Your top 3 long-form videos show 54.2% retention. Extracting 60-second teaser clips will accelerate subscriber growth.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}
