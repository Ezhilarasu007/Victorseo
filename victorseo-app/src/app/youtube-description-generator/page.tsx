"use client";

import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import { generateDescription } from "@/lib/ai-engine";

export default function YouTubeDescriptionGeneratorPage() {
  const [title, setTitle] = useState("How to Master YouTube SEO & Channel Growth");
  const [keyPoints, setKeyPoints] = useState("Search intent & keyword matching\nHigh-retention video intro hooks\nThumbnail & metadata optimization");
  const [ctaLink, setCtaLink] = useState("https://www.victorseo.ai");
  const [hashtags, setHashtags] = useState("#YouTubeSEO #CreatorGrowth #YouTubeTips");
  const [copied, setCopied] = useState(false);

  const descriptionOutput = generateDescription(title, keyPoints, ctaLink, hashtags);

  const handleCopy = () => {
    navigator.clipboard.writeText(descriptionOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageShell
      eyebrow="AI Description Generator"
      title="YouTube Video Description Generator"
      intro="Build searchable, structured video descriptions with strong keyword alignment, chapter outlines, social CTAs, and tag blocks."
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Input Form */}
        <div className="space-y-4 lg:col-span-5">
          <div className="glass-panel p-6 space-y-4 border-cyan-400/30">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Video Information</h3>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Video Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter video title..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Key Points / Topics (One per line)</label>
              <textarea
                rows={4}
                value={keyPoints}
                onChange={(e) => setKeyPoints(e.target.value)}
                placeholder="Enter topic key points..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Custom Resource / CTA Link</label>
              <input
                type="text"
                value={ctaLink}
                onChange={(e) => setCtaLink(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Hashtags</label>
              <input
                type="text"
                value={hashtags}
                onChange={(e) => setHashtags(e.target.value)}
                placeholder="#YouTubeSEO #Creator..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Live Formatted Output */}
        <div className="lg:col-span-7">
          <div className="glass-panel overflow-hidden border-cyan-400/30">
            <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/70 p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">Live Formatted Output</span>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-xl bg-cyan-400/20 px-4 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-400/30"
              >
                {copied ? "Copied! ✓" : "Copy Description"}
              </button>
            </div>
            <pre className="whitespace-pre-wrap p-6 text-sm leading-7 text-slate-200 font-sans">
              {descriptionOutput}
            </pre>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
