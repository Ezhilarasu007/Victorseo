"use client";

import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import { fetchYouTubeData, calculateSeoScore, YouTubeVideoMetadata, SeoAnalysisResult } from "@/lib/youtube";

export default function YouTubeAnalyzerPage() {
  const [url, setUrl] = useState("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  const [isLoading, setIsLoading] = useState(false);
  const [meta, setMeta] = useState<YouTubeVideoMetadata | null>(null);
  const [seo, setSeo] = useState<SeoAnalysisResult | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setIsLoading(true);
    try {
      const data = await fetchYouTubeData(url);
      const seoRes = calculateSeoScore(data.title, data.authorName);
      setMeta(data);
      setSeo(seoRes);
    } catch {
      // Error fallback
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageShell
      eyebrow="YouTube Analyzer"
      title="Public Video & Metadata Analyzer"
      intro="Paste any YouTube video link to fetch public metadata, evaluate SEO performance, and generate actionable optimization steps."
    >
      <div className="space-y-8">
        {/* URL Input Form */}
        <form onSubmit={handleAnalyze} className="glass-panel p-6 space-y-4 border-cyan-400/30">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-300">
                YouTube Video or Shorts Link *
              </label>
              <input
                type="url"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto mt-auto rounded-xl bg-cyan-400 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50"
            >
              {isLoading ? "Fetching..." : "Analyze Video"}
            </button>
          </div>
        </form>

        {meta && seo && (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Video Preview & Data Card */}
            <div className="lg:col-span-5 glass-panel p-6 space-y-4 border-cyan-400/30">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-cyan-300 font-bold">Public Metadata</span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                  {meta.isRealData ? "Live YouTube Data" : "Preview Mode"}
                </span>
              </div>

              {meta.thumbnailUrl && (
                <div className="overflow-hidden rounded-xl border border-white/10 aspect-video relative bg-slate-950">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={meta.thumbnailUrl} alt={meta.title} className="w-full h-full object-cover" />
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold text-white leading-snug">{meta.title}</h3>
                <p className="mt-1 text-xs text-slate-400">Author: {meta.authorName}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-slate-950 p-4 space-y-2">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Overall SEO Score</span>
                  <span className="font-bold text-cyan-300">{seo.overallScore}/100</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                    style={{ width: `${seo.overallScore}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Analysis Breakdown */}
            <div className="lg:col-span-7 glass-panel p-6 space-y-6">
              <h3 className="text-lg font-bold text-white">Full SEO Metric Audit</h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {Object.entries(seo.scores).map(([metric, val]) => (
                  <div key={metric} className="rounded-xl border border-white/10 bg-slate-950/80 p-3 flex justify-between items-center">
                    <span className="text-xs font-medium text-slate-300 capitalize">
                      {metric === "audience" ? "Audience Potential" : metric}
                    </span>
                    <span className="text-sm font-bold text-cyan-300">{val}/100</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-white/10 pt-4">
                <h4 className="text-sm font-bold text-white">Actionable Recommendations</h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {seo.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-cyan-300 font-bold">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}
