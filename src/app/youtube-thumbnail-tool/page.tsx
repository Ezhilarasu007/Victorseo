"use client";

import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import { generateThumbnailBrief, ThumbnailBrief } from "@/lib/ai-engine";

export default function YouTubeThumbnailToolPage() {
  const [title, setTitle] = useState("How to Master YouTube SEO");
  const [emotion, setEmotion] = useState("Shock / Curiosity");
  const [brief, setBrief] = useState<ThumbnailBrief>(() => generateThumbnailBrief("How to Master YouTube SEO", "Shock"));

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setBrief(generateThumbnailBrief(title, emotion));
  };

  return (
    <PageShell
      eyebrow="Thumbnail Tool"
      title="AI Thumbnail Brief & Concept Generator"
      intro="Generate thumbnail visual composition guidelines, text overlay recommendations, and color contrast recommendations that maximize click-through rate."
    >
      <div className="space-y-8">
        {/* Input Form */}
        <form onSubmit={handleGenerate} className="glass-panel p-6 space-y-4 border-cyan-400/30">
          <div className="grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-8">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-300">
                Video Title or Concept *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 5 Mistakes Killing Your YouTube Channel..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-300">
                Target Viewer Emotion
              </label>
              <select
                value={emotion}
                onChange={(e) => setEmotion(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="Curiosity">💡 Curiosity / Intrigue</option>
                <option value="Shock">😮 Shock / Surprise</option>
                <option value="Expertise">👑 Authority / High Value</option>
                <option value="Urgency">⚠️ Urgency / Warning</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 py-3.5 text-center text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
          >
            🎨 Generate Thumbnail Concept Brief
          </button>
        </form>

        {/* Concept Output Cards */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Main Visual Concept */}
          <div className="lg:col-span-7 glass-panel p-6 space-y-6 border-cyan-400/30">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-cyan-300 font-bold">Visual Layout Strategy</span>
                <h3 className="text-xl font-bold text-white mt-1">Composition Concept</h3>
              </div>
              <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-bold text-cyan-300">
                CTR Potential: {brief.clickRating}/100
              </span>
            </div>

            <p className="text-sm leading-relaxed text-slate-200">{brief.visualConcept}</p>

            <div className="space-y-3 border-t border-white/10 pt-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Recommended 3-Word Text Overlay</div>
              <div className="inline-block rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-5 py-3 font-black tracking-wide text-2xl text-cyan-300">
                {brief.textOverlay}
              </div>
            </div>
          </div>

          {/* Color Palette & Optimization Tips */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-6 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Recommended Color Palette</h3>
              <div className="grid grid-cols-2 gap-2">
                {brief.colorPalette.map((color, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-slate-950 p-3 text-xs text-slate-300 font-medium">
                    🎨 {color}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel p-6 space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Click-Through Optimization Tips</h3>
              <ul className="space-y-2 text-xs text-slate-300">
                {brief.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cyan-300 font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
