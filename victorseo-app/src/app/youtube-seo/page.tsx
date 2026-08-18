"use client";

import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import { calculateSeoScore, SeoAnalysisResult } from "@/lib/youtube";

export default function YouTubeSeoPage() {
  const [videoTitle, setVideoTitle] = useState("How to Build a Successful YouTube Channel in 2026");
  const [audit, setAudit] = useState<SeoAnalysisResult>(() =>
    calculateSeoScore("How to Build a Successful YouTube Channel in 2026")
  );

  const handleAudit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoTitle.trim()) return;
    setAudit(calculateSeoScore(videoTitle));
  };

  return (
    <PageShell
      eyebrow="YouTube SEO"
      title="YouTube SEO Growth Assistant"
      intro="Audit titles, keyword intent, metadata structure, thumbnail potential, and topic relevance for maximum YouTube search visibility."
    >
      <div className="space-y-8">
        {/* Input Form */}
        <form onSubmit={handleAudit} className="glass-panel p-6 space-y-4 border-cyan-400/30">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-300">
                Enter Video Title to Audit *
              </label>
              <input
                type="text"
                required
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                placeholder="e.g. How to grow on YouTube..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto mt-auto rounded-xl bg-cyan-400 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-950 transition hover:bg-cyan-300"
            >
              Run Instant Audit
            </button>
          </div>
        </form>

        {/* Audit Results */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Score Meters */}
          <div className="lg:col-span-5 glass-panel p-6 space-y-6 border-cyan-400/30">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-cyan-300 font-bold">Calculated Score</span>
                <h3 className="text-2xl font-black text-white mt-1">{audit.overallScore}/100</h3>
              </div>
              <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-bold text-cyan-300">
                Title Length: {audit.titleLength} Chars
              </span>
            </div>

            <div className="grid gap-3">
              {Object.entries(audit.scores).map(([metric, val]) => (
                <div key={metric} className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span className="capitalize">{metric === "audience" ? "Audience Potential" : metric}</span>
                    <span className="font-bold text-cyan-300">{val}/100</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500"
                      style={{ width: `${val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Checklist & Recommendations */}
          <div className="lg:col-span-7 glass-panel p-6 space-y-6">
            <h3 className="text-lg font-bold text-white">Priority SEO Improvements</h3>

            <ul className="space-y-3 text-xs text-slate-300">
              {audit.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-3 rounded-xl border border-white/5 bg-slate-950 p-3">
                  <span className="text-cyan-300 font-bold">✓</span>
                  <span className="leading-relaxed">{rec}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-white/10 pt-4 space-y-2">
              <div className="text-xs font-bold text-white uppercase tracking-wider">Suggested Title Variations</div>
              <div className="space-y-2">
                {audit.suggestedTitles.map((st, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-slate-950 p-3 text-xs text-cyan-200 font-medium">
                    💡 {st}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
