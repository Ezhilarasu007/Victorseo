import { PageShell } from "@/components/page-shell";

export default function DonatePage() {
  return (
    <PageShell
      eyebrow="Support"
      title="Support VictorSEO"
      intro="Donations support VictorSEO development and are not payment for YouTube views, subscribers, watch hours, likes, or guaranteed engagement."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold text-white">UPI payment</h2>
          <div className="mt-4 rounded-2xl border border-cyan-400/25 bg-slate-900/80 p-4">
            <div className="text-xs uppercase tracking-[0.24em] text-slate-400">UPI ID</div>
            <div className="mt-3 text-lg font-semibold text-white">arasu9629hf@okhdfcbank</div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            {['₹10', '₹25', '₹50', '₹100', '₹250', 'Custom amount'].map((amount) => (
              <button key={amount} type="button" className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 hover:border-cyan-300/40">
                {amount}
              </button>
            ))}
          </div>
          <button type="button" className="mt-6 inline-flex rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950">
            Copy UPI ID
          </button>
          <div className="mt-6 rounded-2xl border border-dashed border-white/15 bg-slate-950/60 p-8 text-center text-slate-400">
            QR-code area
          </div>
        </div>

        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold text-white">Payment status</h2>
          <div className="mt-4 space-y-4 text-slate-300">
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-emerald-200">
              Payment successful state: confirmation is verified server side before being recorded.
            </div>
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-rose-200">
              Payment failed state: please retry or contact support.
            </div>
            <p className="text-sm leading-7">
              Donations support VictorSEO development and are not payment for YouTube views, subscribers, watch hours, likes, or guaranteed engagement.
            </p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
