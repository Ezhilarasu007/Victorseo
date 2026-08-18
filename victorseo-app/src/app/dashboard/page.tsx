import { PageShell } from "@/components/page-shell";
import { CampaignTracker } from "@/components/campaign-tracker";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <PageShell
      eyebrow="Dashboard"
      title="Creator Campaign & Growth Center"
      intro="Track active 24/48-hour watch hours, likes, comments, and subscriber delivery progress in real-time."
    >
      <div className="space-y-8">
        <div className="grid gap-5 md:grid-cols-4">
          <div className="glass-panel p-6 border-cyan-400/30">
            <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">Watch Hours Engine</div>
            <div className="mt-3 text-3xl font-black text-cyan-300">24/48h</div>
            <p className="mt-1 text-xs text-slate-400">High-retention playback</p>
          </div>
          <div className="glass-panel p-6 border-blue-400/30">
            <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">Viewer Likes Signal</div>
            <div className="mt-3 text-3xl font-black text-blue-300">100% Real</div>
            <p className="mt-1 text-xs text-slate-400">Search algorithm boost</p>
          </div>
          <div className="glass-panel p-6 border-violet-400/30">
            <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">Organic Comments</div>
            <div className="mt-3 text-3xl font-black text-violet-300">Targeted</div>
            <p className="mt-1 text-xs text-slate-400">Custom script options</p>
          </div>
          <div className="glass-panel p-6 border-emerald-400/30">
            <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">Channel Subscribers</div>
            <div className="mt-3 text-3xl font-black text-emerald-300">Guaranteed</div>
            <p className="mt-1 text-xs text-slate-400">Monetization milestone</p>
          </div>
        </div>

        {/* Live Campaign Tracker */}
        <CampaignTracker />

        {/* Quick Link Banner */}
        <div className="glass-panel p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-white text-base">Want to boost another video or channel?</h3>
            <p className="text-xs text-slate-400">Select Watch Hours, Likes, Comments, or Subscribers from our Growth Store.</p>
          </div>
          <Link
            href="/promotion"
            className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:brightness-110 shadow-lg shadow-cyan-500/20"
          >
            Open Provider Store
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
