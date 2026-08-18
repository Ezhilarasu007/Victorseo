import { PageShell } from "@/components/page-shell";

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Privacy"
      title="Privacy Policy"
      intro="VictorSEO respects user privacy and is transparent about how personal data, platform access, content information, and analytics are handled."
    >
      <div className="grid gap-6">
        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold text-white">Data we collect</h2>
          <ul className="mt-4 space-y-3 text-slate-300">
            <li>• Account information such as name, email, profile details, and authentication data.</li>
            <li>• OAuth information from connected services where authorized by the user.</li>
            <li>• URLs submitted for analysis including public website or social URLs.</li>
            <li>• Usage analytics, report data, campaign activity, and AI generation requests.</li>
            <li>• Payment and donation information needed to process orders and support transactions.</li>
            <li>• Cookies and security event data for product functionality and abuse prevention.</li>
          </ul>
        </div>
        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold text-white">How we use data</h2>
          <p className="mt-4 text-slate-300">
            We use data to provide SEO scans, analyze content, generate AI recommendations, manage dashboards, verify payment activity, support compliance, and operate core product features. We do not claim zero data collection; rather, we store necessary information to deliver the service securely and lawfully.
          </p>
        </div>
        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold text-white">Retention, deletion, and rights</h2>
          <p className="mt-4 text-slate-300">
            Data is retained only as long as necessary for service delivery, account support, billing, legal compliance, or platform security. Users may request deletion or account closure by contacting arasu9629@gmail.com. Some information may be retained where required by law or for fraud prevention.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
