import { PageShell } from "@/components/page-shell";

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Terms"
      title="Terms of Service"
      intro="By using VictorSEO, users agree to use the platform for legitimate SEO, content optimization, and creator growth assistance in accordance with platform rules and applicable law."
    >
      <div className="grid gap-6">
        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold text-white">Rules</h2>
          <ul className="mt-4 space-y-3 text-slate-300">
            <li>• No fake engagement, bots, view manipulation, subscriber manipulation, or spam.</li>
            <li>• No credential sharing, fraud, illegal content, or platform abuse.</li>
            <li>• No mass commenting, mass following, or automated engagement without user authorization.</li>
            <li>• No copyright infringement or unauthorized redistribution of protected content.</li>
          </ul>
        </div>
        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold text-white">No guarantee of results</h2>
          <p className="mt-4 text-slate-300">
            VictorSEO does not guarantee YouTube Partner Program acceptance, monetization, subscribers, views, watch hours, rankings, revenue, or any specific performance result. The platform provides AI-assisted recommendations and strategic suggestions based on public information and user-provided content.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
