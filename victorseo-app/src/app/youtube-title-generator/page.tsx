"use client";

import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import { generateTitles, GeneratedTitle } from "@/lib/ai-engine";

export default function YouTubeTitleGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [keyword, setKeyword] = useState("");
  const [tone, setTone] = useState("High CTR");
  const [results, setResults] = useState<GeneratedTitle[]>(() => generateTitles("YouTube SEO Strategy", "SEO", "High CTR"));
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    const generated = generateTitles(topic, keyword, tone);
    setResults(generated);
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <PageShell
      eyebrow="AI Title Generator"
      title="YouTube Title Generator"
      intro="Generate click-worthy title variations designed to maximize search discoverability, click-through rates, and audience engagement."
    >
      <div className="space-y-8">
        {/* Interactive Input Form */}
        <form onSubmit={handleGenerate} className="glass-panel p-6 space-y-4 border-cyan-400/30">
          <div className="grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-300">
                Video Topic / Main Focus *
              </label>
              <input
                type="text"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. How to grow a gaming channel, Coding tutorial..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-300">
                Target Keyword (Optional)
              </label>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g. YouTube SEO, React"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-300">
                Style & Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="High CTR">🔥 High CTR / Catchy</option>
                <option value="Educational">🎓 Educational / How-To</option>
                <option value="Curiosity">💡 Curiosity Hook</option>
                <option value="Authority">👑 Authority / Case Study</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 py-3.5 text-center text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
          >
            ⚡ Generate 10 AI YouTube Titles
          </button>
        </form>

        {/* Results List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
            <span>Generated Title Options ({results.length})</span>
            <span>Estimated CTR & Score</span>
          </div>

          <div className="grid gap-4">
            {results.map((res, idx) => (
              <div
                key={idx}
                className="glass-panel p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition hover:border-cyan-400/40"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                      {res.angle}
                    </span>
                    <span className="rounded-md bg-cyan-400/20 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
                      Power word: {res.powerWord}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white leading-snug">{res.title}</h4>
                  <div className="text-xs text-slate-400">{res.charCount} characters • Optimal for YouTube Search & Mobile</div>
                </div>

                <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">CTR Score:</span>
                    <span className="text-lg font-black text-cyan-300">{res.ctrScore}/100</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(res.title, idx)}
                    className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400/20"
                  >
                    {copiedIndex === idx ? "Copied! ✓" : "Copy Title"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
