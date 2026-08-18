import { PageShell } from "@/components/page-shell";

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title="About VictorSEO"
      intro="VictorSEO is an independent AI-assisted creator growth and SEO platform for publishers and brands that want better discoverability without compromising ethics or platform policies."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold text-white">What VictorSEO is</h2>
          <p className="mt-4 text-slate-300">
            VictorSEO helps creators and marketing teams improve titles, descriptions, metadata, content planning, keyword alignment, and promotion strategy. It analyzes public web and platform content to provide SEO recommendations and audience discovery ideas.
          </p>
          <p className="mt-4 text-slate-300">
            VictorSEO is not YouTube, Google, Meta, Instagram, Facebook, or X. It is a separate AI-assisted creator growth and SEO platform.
          </p>
        </div>
        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold text-white">What it is not</h2>
          <ul className="mt-4 space-y-3 text-slate-300">
            <li>• It does not sell fake YouTube views, subscribers, likes, comments, or watch hours.</li>
            <li>• It does not guarantee monetization, rankings, or subscriber milestones.</li>
            <li>• It does not automate spam or engagement manipulation.</li>
          </ul>
        </div>
      </div>
    </PageShell>
  );
}
