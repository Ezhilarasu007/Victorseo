"use client";

import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import { generateContentPlan, CalendarDayPlan } from "@/lib/ai-engine";

export default function ContentPlannerPage() {
  const [niche, setNiche] = useState("Creator Growth & Tech");
  const [frequency, setFrequency] = useState("3x per week");
  const [schedule, setSchedule] = useState<CalendarDayPlan[]>(() => generateContentPlan("Creator Growth & Tech", "3x per week"));

  const handleGeneratePlan = (e: React.FormEvent) => {
    e.preventDefault();
    setSchedule(generateContentPlan(niche, frequency));
  };

  return (
    <PageShell
      eyebrow="Content Planner"
      title="30-Day AI Content & Publishing Calendar"
      intro="Map out your upcoming video releases, Shorts repurposing, focus keywords, and optimal posting times to build consistent channel momentum."
    >
      <div className="space-y-8">
        {/* Form Controls */}
        <form onSubmit={handleGeneratePlan} className="glass-panel p-6 space-y-4 border-cyan-400/30">
          <div className="grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-8">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-300">
                Channel Niche / Category *
              </label>
              <input
                type="text"
                required
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="e.g. Gaming, Tech Reviews, Finance, Fitness..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-300">
                Target Upload Frequency
              </label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="1x per week">1x Long-form + Shorts / week</option>
                <option value="3x per week">3x Uploads / week (Recommended)</option>
                <option value="Daily">Daily Content Engine</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 py-3.5 text-center text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
          >
            📅 Generate 30-Day Content Calendar
          </button>
        </form>

        {/* Generated Schedule Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
            <span>Publishing Schedule ({schedule.length} Content Blocks)</span>
            <span>Target Frequency: {frequency}</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {schedule.map((item, idx) => (
              <div key={idx} className="glass-panel p-5 space-y-3 transition hover:border-cyan-400/40">
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-bold font-mono text-cyan-300">
                    {item.day}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      item.contentType === "Long-form Video"
                        ? "bg-cyan-500/20 text-cyan-300"
                        : item.contentType === "YouTube Shorts"
                        ? "bg-violet-500/20 text-violet-300"
                        : "bg-emerald-500/20 text-emerald-300"
                    }`}
                  >
                    {item.contentType}
                  </span>
                </div>

                <h4 className="text-base font-bold text-white leading-snug">{item.title}</h4>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs text-slate-400">
                  <span>Focus Keyword: <strong className="text-white">{item.focusKeyword}</strong></span>
                  <span>Best Time: <strong className="text-cyan-300">{item.publishingTime}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
