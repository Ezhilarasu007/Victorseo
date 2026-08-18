import { PageShell } from "@/components/page-shell";

const stats = [
  ["Referral link", "https://www.victorseo.ai/?ref=arasu9629"],
  ["Clicks", "1,284"],
  ["Signups", "92"],
  ["Eligible rewards", "₹4,600"],
  ["Pending rewards", "₹1,200"],
  ["Paid rewards", "₹3,400"],
];

export default function ReferralsPage() {
  return (
    <PageShell
      eyebrow="Referral system"
      title="Earn through legitimate product referrals"
      intro="Users can share VictorSEO referral links and earn rewards based on genuine subscriptions or product referrals, not YouTube engagement manipulation."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="glass-panel p-6">
            <div className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</div>
            <div className="mt-4 break-words text-lg font-semibold text-white">{value}</div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
