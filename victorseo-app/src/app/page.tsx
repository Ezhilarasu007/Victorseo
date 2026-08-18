import Link from "next/link";
import { AnalysisForm } from "@/components/analysis-form";

const tools = [
  "AI Title Generator",
  "AI Description Generator",
  "AI Keyword Finder",
  "AI Hashtag Generator",
  "AI Hook Generator",
  "AI Thumbnail Brief Generator",
  "AI Shorts Idea Generator",
  "AI Content Calendar",
  "AI Video Script Assistant",
  "AI Channel Bio Generator",
  "AI Community Post Ideas",
  "AI Social Caption Generator",
  "AI SEO Checklist",
  "AI Content Gap Analyzer",
  "AI Publishing Planner",
];

const plans = [
  {
    name: "FREE",
    price: "₹0",
    scope: ["Basic SEO scan", "1 video analysis", "Basic keyword suggestions", "Basic title suggestions"],
  },
  {
    name: "CREATOR",
    price: "₹99",
    scope: [
      "Multiple SEO analyses",
      "Advanced title suggestions",
      "Description generator",
      "Hashtag suggestions",
      "Content ideas",
      "Thumbnail recommendations",
    ],
  },
  {
    name: "PRO",
    price: "₹299",
    scope: [
      "Advanced channel analysis",
      "Content calendar",
      "Competitor/topic research",
      "Advanced SEO recommendations",
      "Video improvement reports",
      "Social promotion planner",
    ],
  },
  {
    name: "GROWTH",
    price: "₹599",
    scope: [
      "Everything in Pro",
      "Campaign planning",
      "Cross-platform promotion strategy",
      "Advanced analytics",
      "Weekly growth reports",
      "AI content strategy",
    ],
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/60 px-6 py-8 shadow-2xl shadow-cyan-500/10 ring-1 ring-cyan-400/20 backdrop-blur-lg sm:px-8 lg:px-10 lg:py-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(103,80,255,0.35),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.28),transparent_30%)]" />
        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-cyan-200">
              AI creator growth operating system
            </div>
            <h1 className="max-w-xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              VICTORSEO
            </h1>
            <h2 className="mt-4 max-w-xl text-2xl font-semibold text-slate-100 sm:text-3xl">
              Turn Your Content Into Discoverable Content.
            </h2>
            <p className="mt-5 max-w-xl text-base text-slate-300 sm:text-lg">
              AI-powered YouTube SEO, analytics and legitimate creator growth tools.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#analyzer"
                className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Analyze My Video
              </Link>
              <Link
                href="/youtube-title-generator"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/8"
              >
                Explore AI Tools
              </Link>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-2 gap-4 text-left sm:grid-cols-3">
              {[
                ["87/100", "SEO Score"],
                ["4.8x", "Content Lift"],
                ["24/7", "AI insights"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-cyan-300">{value}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glass-panel p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-slate-400">AI scanner</div>
                  <h3 className="mt-2 text-xl font-semibold text-white">Live optimization board</h3>
                </div>
                <div className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                  Ready to review
                </div>
              </div>
              <div className="rounded-2xl border border-cyan-300/20 bg-slate-900/80 p-4">
                <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
                  <span>SEO score</span>
                  <span className="font-bold text-cyan-300">87/100</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-700">
                  <div className="h-full w-[87%] rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500" />
                </div>
                <div className="mt-5 grid gap-3 text-sm text-slate-300">
                  {[
                    ["Title", "91"],
                    ["Description", "84"],
                    ["Keywords", "88"],
                    ["Hook", "79"],
                    ["Thumbnail", "82"],
                    ["Audience Potential", "90"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2">
                      <span>{label}</span>
                      <span className="font-semibold text-white">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="analyzer" className="mt-14 scroll-mt-28">
        <AnalysisForm />
      </section>

      <section className="mt-20">
        <div className="mb-8 text-center">
          <div className="text-xs uppercase tracking-[0.28em] text-cyan-300">Why creators use VictorSEO</div>
          <h3 className="mt-3 text-3xl font-bold text-white">Authentic discovery without fake growth tactics</h3>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "SEO-first optimization",
              text: "Improve titles, descriptions, hooks, keywords, and metadata to help YouTube and search surfaces understand the value of each upload.",
            },
            {
              title: "Cross-platform promotion planning",
              text: "Map content from YouTube into Instagram, Facebook, X, and your website with structured publishing and repurposing recommendations.",
            },
            {
              title: "Real audience strategy",
              text: "Target the right intent, content gaps, and audience segments using public data and AI-generated recommendations while staying compliant.",
            },
          ].map((item) => (
            <div key={item.title} className="glass-panel p-6">
              <div className="mb-4 h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-400/30 to-violet-500/30" />
              <h4 className="text-xl font-semibold text-white">{item.title}</h4>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.28em] text-cyan-300">AI toolkit</div>
            <h3 className="mt-3 text-3xl font-bold text-white">Every stage of the content engine</h3>
          </div>
          <Link href="/youtube-title-generator" className="text-sm font-medium text-cyan-300 hover:text-cyan-200">
            Open all tools →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <Link key={tool} href="/youtube-title-generator" className="glass-panel flex items-center justify-between p-4 text-left text-white transition hover:border-cyan-300/40 hover:bg-white/[0.06]">
              <span>{tool}</span>
              <span className="text-cyan-300">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="mb-8 text-center">
          <div className="text-xs uppercase tracking-[0.28em] text-cyan-300">Plans</div>
          <h3 className="mt-3 text-3xl font-bold text-white">Legitimate creator support packages</h3>
        </div>
        <div className="grid gap-5 lg:grid-cols-4">
          {plans.map((plan) => (
            <div key={plan.name} className={`glass-panel p-6 ${plan.name === "PRO" ? "border-cyan-400/50 ring-1 ring-cyan-400/40" : ""}`}>
              <div className="mb-6 text-xs uppercase tracking-[0.24em] text-cyan-300">{plan.name}</div>
              <div className="text-4xl font-black text-white">{plan.price}</div>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {plan.scope.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 text-cyan-300">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="mt-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:border-cyan-300/40 hover:bg-cyan-400/10">
                View package
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 rounded-[30px] border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 via-violet-500/10 to-slate-950 p-8 text-center">
        <div className="text-xs uppercase tracking-[0.28em] text-cyan-300">Compliance</div>
        <h3 className="mt-4 text-3xl font-bold text-white">Real growth. No bots. No fake engagement.</h3>
        <p className="mx-auto mt-4 max-w-2xl text-slate-300">
          VictorSEO helps creators reach authentic audiences through SEO, content strategy, promotion planning, audience targeting, and ethical discovery tools. We never sell artificial views, subscribers, likes, or watch hours.
        </p>
      </section>
    </main>
  );
}
