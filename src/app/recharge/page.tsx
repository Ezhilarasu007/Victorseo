"use client";

import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import { siteConfig } from "@/lib/site";
import Link from "next/link";

const packs = [
  { label: "₹100 Pack", value: 100 },
  { label: "₹250 Pack", value: 250 },
  { label: "₹500 Pack", value: 500 },
  { label: "₹1,000 Pack", value: 1000 },
  { label: "₹2,500 Pack", value: 2500 },
  { label: "₹5,000 Pack", value: 5000 },
];

export default function RechargePage() {
  const [selectedAmount, setSelectedAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [utrNumber, setUtrNumber] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [copiedUpi, setCopiedUpi] = useState<boolean>(false);

  const activeAmount = customAmount ? Number(customAmount) || 0 : selectedAmount;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(siteConfig.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleRechargeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeAmount <= 0) {
      alert("Please select or enter a valid amount.");
      return;
    }
    if (!utrNumber.trim() || utrNumber.length < 6) {
      alert("Please enter a valid 12-digit UTR payment reference.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <PageShell
      eyebrow="Wallet & Credits"
      title="Add Balance for Provider Services"
      intro="Recharge your wallet balance via instant UPI transfer for seamless Watch Hours, Likes, Comments, and Subscriber order executions."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="glass-panel p-6 space-y-6">
          <h2 className="text-xl font-bold text-white">Select Recharge Amount</h2>

          {/* Amount presets */}
          <div className="grid grid-cols-3 gap-3">
            {packs.map((pack) => (
              <button
                key={pack.value}
                type="button"
                onClick={() => {
                  setSelectedAmount(pack.value);
                  setCustomAmount("");
                }}
                className={`rounded-xl border p-3 text-center text-sm font-bold transition ${
                  selectedAmount === pack.value && !customAmount
                    ? "border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-lg shadow-cyan-500/10"
                    : "border-white/10 bg-slate-900/60 text-slate-300 hover:border-white/20"
                }`}
              >
                {pack.label}
              </button>
            ))}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Or Enter Custom Amount (₹)</label>
            <input
              type="number"
              min={50}
              placeholder="e.g. 1500"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          {/* UPI Copy details */}
          <div className="rounded-xl border border-white/10 bg-slate-950/80 p-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Payment Method: Official UPI</div>
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3">
              <code className="text-sm font-mono text-cyan-300">{siteConfig.upiId}</code>
              <button
                type="button"
                onClick={handleCopyUpi}
                className="rounded bg-cyan-400/20 px-3 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-400/30"
              >
                {copiedUpi ? "Copied!" : "Copy UPI"}
              </button>
            </div>
            <p className="text-xs text-slate-400">
              Pay <strong className="text-white">₹{activeAmount.toLocaleString()}</strong> using GPay, PhonePe, Paytm, or BHIM UPI, then submit your 12-digit UTR number.
            </p>
          </div>

          <form onSubmit={handleRechargeSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">12-Digit UTR / Ref Number *</label>
              <input
                type="text"
                required
                maxLength={20}
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                placeholder="e.g. 329188402194"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:brightness-110"
            >
              Submit Recharge Proof
            </button>
          </form>
        </div>

        {/* Confirmation & Usage Overview */}
        <div className="glass-panel p-6 space-y-6">
          <h2 className="text-xl font-bold text-white">Recharge Benefits & Terms</h2>

          {submitted ? (
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center space-y-3">
              <div className="text-4xl">✅</div>
              <h3 className="text-lg font-bold text-white">Recharge Request Submitted!</h3>
              <p className="text-xs text-emerald-200">
                Your UTR payment reference <strong className="font-mono">{utrNumber}</strong> for ₹{activeAmount} is being verified by Victor Official.
              </p>
              <Link
                href="/promotion"
                className="inline-block rounded-xl bg-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300"
              >
                Go to Growth Store
              </Link>
            </div>
          ) : (
            <ul className="space-y-4 text-xs text-slate-300">
              <li className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 p-3">
                <span className="text-cyan-300 font-bold">✓</span>
                <div>
                  <strong className="text-white">Instant Order Credit:</strong> Wallet balance can be used directly for Watch Hours, Likes, Comments, and Subscriber campaigns.
                </div>
              </li>
              <li className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 p-3">
                <span className="text-cyan-300 font-bold">✓</span>
                <div>
                  <strong className="text-white">24/48 Hours Guarantee:</strong> All orders funded via wallet recharge carry our full 24-48 hour delivery timeline commitment.
                </div>
              </li>
              <li className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 p-3">
                <span className="text-cyan-300 font-bold">✓</span>
                <div>
                  <strong className="text-white">Manual Verification:</strong> UTR transfers are double-checked server-side by Victor Official within 1-2 hours.
                </div>
              </li>
            </ul>
          )}
        </div>
      </div>
    </PageShell>
  );
}
