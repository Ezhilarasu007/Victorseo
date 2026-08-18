"use client";

import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import { generateKeywords, GeneratedKeyword } from "@/lib/ai-engine";

export default function YouTubeKeywordToolPage() {
  const [seedTopic, setSeedTopic] = useState("YouTube SEO");
  const [{ keywords, tagsString }, setOutput] = useState(() => generateKeywords("YouTube SEO"));
  const [copiedTags, setCopiedTags] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!seedTopic.trim()) return;
    setOutput(generateKeywords(seedTopic));
  };

  const handleCopyTags = () => {
    navigator.clipboard.writeText(tagsString);
    setCopiedTags(true);
    setTimeout(() => setCopiedTags(false), 2000);
  };

  return (
    <PageShell
      eyebrow="Keyword Tool"
      title="AI YouTube Keyword & Tag Finder"
      intro="Identify search terms, long-tail variations, search volume ratings, and generate ready-to-copy YouTube tags."
    >
      <div className="space-y-8">
        {/* Search Input Form */}
        <form onSubmit={handleSearch} className="glass-panel p-6 space-y-4 border-cyan-400/30">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-300">
                Seed Topic or Target Keyword *
              </label>
              <input
                type="text"
                required
                value={seedTopic}
                onChange={(e) => setSeedTopic(e.target.value)}
                placeholder="e.g. YouTube SEO, Python coding, Fitness routines..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto mt-auto rounded-xl bg-cyan-400 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-950 transition hover:bg-cyan-300"
            >
              Search Keywords
            </button>
          </div>
        </form>

        {/* Copyable YouTube Tags Box */}
        <div className="glass-panel p-6 space-y-3 border-cyan-400/30">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Ready-to-Copy YouTube Tags (Comma-Separated)
            </h3>
            <button
              type="button"
              onClick={handleCopyTags}
              className="rounded-xl bg-cyan-400/20 px-4 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-400/30"
            >
              {copiedTags ? "Copied All Tags! ✓" : "Copy Tags String"}
            </button>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-950 p-4 font-mono text-xs text-slate-300 leading-relaxed">
            {tagsString}
          </div>
        </div>

        {/* Keywords Grid */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Target Keyword Opportunities ({keywords.length})
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {keywords.map((item, idx) => (
              <div key={idx} className="glass-panel p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      item.category === "High Volume"
                        ? "bg-cyan-400/20 text-cyan-300"
                        : item.category === "Long-Tail Search"
                        ? "bg-blue-400/20 text-blue-300"
                        : "bg-emerald-400/20 text-emerald-300"
                    }`}
                  >
                    {item.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400">Comp: {item.competition}</span>
                </div>

                <h4 className="text-base font-bold text-white">{item.keyword}</h4>

                <div className="space-y-1 pt-2 border-t border-white/5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Search Volume Index</span>
                    <span className="font-bold text-cyan-300">{item.searchVolume}/100</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                      style={{ width: `${item.searchVolume}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
