import { PageShell } from "@/components/page-shell";

export default function DisclaimerPage() {
  return (
    <PageShell
      eyebrow="Disclaimer"
      title="Platform disclaimer"
      intro="VictorSEO provides analysis, recommendations, and strategy tooling for legitimate content optimization. It does not act on behalf of YouTube or other platforms and does not guarantee results."
    >
      <div className="glass-panel p-6 text-slate-300">
        <p>
          The platform is designed to help creators improve SEO, channel positioning, content discovery, and audience alignment through ethical, public data analysis and AI-generated suggestions. VictorSEO does not guarantee YouTube metrics, monetization approvals, subscriber counts, watch hours, or organic reach.
        </p>
        <p className="mt-4">
          The results produced by VictorSEO are estimates and recommendations, not official YouTube analytics or certified platform audits.
        </p>
      </div>
    </PageShell>
  );
}
