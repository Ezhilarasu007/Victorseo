import { PageShell } from "@/components/page-shell";
import Link from "next/link";

const plans = [
  {
    id: "free",
    name: "FREE",
    price: "₹0",
    description: "Basic SEO scan and content guidance",
    features: [
      "Basic SEO scan",
      "1 video analysis",
      "Basic keyword suggestions",
      "Basic title suggestions",
    ],
  },
  {
    id: "creator",
    name: "CREATOR",
    price: "₹99",
    description: "Growth-focused AI assistance for active creators",
    features: [
      "Multiple SEO analyses",
      "Advanced title suggestions",
      "Description generator",
      "Hashtag suggestions",
      "Content ideas",
      "Thumbnail recommendations",
    ],
  },
  {
    id: "pro",
    name: "PRO",
    price: "₹299",
    description: "Deeper optimization and channel strategy",
    features: [
      "Advanced channel analysis",
      "Content calendar",
      "Competitor/topic research",
      "Advanced SEO recommendations",
      "Video improvement reports",
      "Social promotion planner",
    ],
  },
  {
    id: "growth",
    name: "GROWTH",
    price: "₹599",
    description: "Campaign planning and cross-platform growth strategy",
    features: [
      "Everything in Pro",
      "Campaign planning",
      "Cross-platform promotion strategy",
      "Advanced analytics",
      "Weekly growth reports",
      "AI content strategy",
    ],
  },
];

export default function PricingPage() {
  return (
    <PageShell
      eyebrow="Pricing"
      title="Simple plans for legitimate creator growth"
      intro="VictorSEO provides AI-assisted optimization, strategy support, and promotion planning. Packages are for software access and support, not artificial engagement or guaranteed YouTube metrics."
    >
      <div className="mb-6 rounded-[28px] border border-emerald-400/30 bg-emerald-500/10 p-4 text-center text-sm font-medium text-emerald-200">
        Real growth. No bots. No fake engagement.
      </div>

      <div className="grid gap-5 lg:grid-cols-4">
        {plans.map((plan) => (
          <div key={plan.name} className="glass-panel p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.28em] text-cyan-300">{plan.name}</div>
              <div className="mt-4 text-4xl font-black text-white">{plan.price}</div>
              <p className="mt-3 text-sm text-slate-300">{plan.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="text-cyan-300">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={`/checkout?package=${plan.id}`}
              className="mt-6 inline-flex justify-center items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm font-bold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/20"
            >
              Select package
            </Link>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
