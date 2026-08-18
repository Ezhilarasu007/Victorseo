"use client";

import { useState } from "react";
import { fetchYouTubeData, calculateSeoScore, YouTubeVideoMetadata, SeoAnalysisResult } from "@/lib/youtube";

const platforms = [
  "YouTube",
  "Shorts",
  "Instagram",
  "Facebook",
  "X",
  "Website",
];

export function AnalysisForm() {
  const [url, setUrl] = useState("");
  const [platform, setPlatform] = useState("YouTube");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [meta, setMeta] = useState<YouTubeVideoMetadata | null>(null);
  const [seo, setSeo] = useState<SeoAnalysisResult | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const trimmed = url.trim();
    if (!trimmed) {
      setError("Please enter a valid video or channel URL.");
      setMeta(null);
      setSeo(null);
      return;
    }

    const isValid = /^(https?:\/\/)/i.test(trimmed);
    if (!isValid) {
      setError("URL must start with http:// or https://");
      setMeta(null);
      setSeo(null);
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const data = await fetchYouTubeData(trimmed);
      const seoData = calculateSeoScore(data.title, data.authorName);
      setMeta(data);
      setSeo(seoData);
    } catch {
      setError("Could not analyze URL. Please check the link and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="section-shell p-5 sm:p-7 lg:p-8">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.28em] text-cyan-300">URL analyzer</div>
          <h3 className="mt-3 text-3xl font-bold text-white">AI SEO Report Studio</h3>
        </div>
        <div className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          REAL DATA • ESTIMATES • AI RECOMMENDATIONS
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5">
        <div className="grid gap-3 lg:grid-cols-[1fr_180px_auto] lg:items-center">
          <div className="input-shell px-4 py-3">
            <label htmlFor="analysis-url" className="sr-only">
              Paste your YouTube, Shorts, Instagram, Facebook, X or website URL
            </label>
            <input
              id="analysis-url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="Paste YouTube Video URL (e.g. https://www.youtube.com/watch?v=...)"
              className="w-full bg-transparent text-base text-slate-50 placeholder:text-slate-500 focus:outline-none"
            />
          </div>

          <select
            aria-label="Platform"
            value={platform}
            onChange={(event) => setPlatform(event.target.value)}
            className="input-shell h-[54px] px-4 text-base text-slate-100 bg-slate-950"
          >
            {platforms.map((item) => (
              <option key={item} value={item} className="bg-slate-900">
                {item}
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={isLoading}
            className="h-[54px] rounded-full bg-cyan-400 px-6 text-sm font-bold uppercase tracking-[0.14em] text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50"
          >
            {isLoading ? "Scanning..." : "Analyze with VictorSEO"}
          </button>
        </div>

        {error ? (
          <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        ) : null}
      </form>

      {meta && seo ? (
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left Column: Metadata & SEO Score */}
          <div className="space-y-6">
            {/* Real YouTube Preview Card */}
            <div className="rounded-[24px] border border-white/10 bg-slate-900/80 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.24em] text-cyan-300">Live Video Preview</span>
                {meta.isRealData && (
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                    Real YouTube Metadata
                  </span>
                )}
              </div>

              {meta.thumbnailUrl && (
                <div className="overflow-hidden rounded-xl border border-white/10 aspect-video relative bg-slate-950">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={meta.thumbnailUrl}
                    alt={meta.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div>
                <h4 className="text-base font-bold text-white line-clamp-2">{meta.title}</h4>
                <p className="mt-1 text-xs text-slate-400">By {meta.authorName}</p>
              </div>
            </div>

            {/* Score Card */}
            <div className="rounded-[24px] border border-white/10 bg-slate-900/80 p-5">
              <div className="text-xs uppercase tracking-[0.24em] text-cyan-300">CALCULATED SEO SCORE</div>
              <div className="mt-4 flex items-end gap-3">
                <div className="text-5xl font-black text-white">{seo.overallScore}</div>
                <div className="pb-1 text-xl text-slate-400">/100</div>
              </div>
              <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-slate-700">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-500"
                  style={{ width: `${seo.overallScore}%` }}
                />
              </div>

              <div className="mt-6 space-y-3 text-sm text-slate-300">
                {Object.entries(seo.scores).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2">
                    <span className="capitalize">{key === "audience" ? "Audience Potential" : key}</span>
                    <span className="font-semibold text-white">{value}/100</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: AI Recommendations & Suggested Keywords */}
          <div className="rounded-[24px] border border-white/10 bg-slate-900/80 p-5 space-y-6">
            <div className="text-xs uppercase tracking-[0.24em] text-cyan-300">VictorSEO AI Audit Recommendations</div>

            <div className="space-y-4 text-sm text-slate-300">
              <div>
                <div className="text-white font-bold mb-2">Key Action Items</div>
                <ul className="space-y-2">
                  {seo.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed">
                      <span className="text-cyan-300 font-bold">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="text-white font-bold mb-2">High-Intent Keywords</div>
                <div className="flex flex-wrap gap-2">
                  {seo.suggestedKeywords.map((kw, idx) => (
                    <span key={idx} className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="text-white font-bold mb-2">Alternative Title Variations</div>
                <div className="space-y-2">
                  {seo.suggestedTitles.map((t, idx) => (
                    <div key={idx} className="rounded-xl border border-white/5 bg-white/5 p-3 text-xs text-slate-200 font-medium">
                      💡 {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
