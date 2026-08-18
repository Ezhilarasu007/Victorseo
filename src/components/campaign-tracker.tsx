"use client";

import { useEffect, useState } from "react";
import { CampaignOrder, getStoredOrders } from "@/lib/services";

export function CampaignTracker() {
  const [orders, setOrders] = useState<CampaignOrder[]>([]);
  const [activeOrder, setActiveOrder] = useState<CampaignOrder | null>(null);

  useEffect(() => {
    const loaded = getStoredOrders();
    setOrders(loaded);
    if (loaded.length > 0) {
      setActiveOrder(loaded[0]);
    }
  }, []);

  if (orders.length === 0) {
    return (
      <div className="glass-panel p-8 text-center space-y-3">
        <div className="text-3xl">🚀</div>
        <h3 className="text-lg font-bold text-white">No Active Campaigns Yet</h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Start a new Watch Hours, Likes, Comments, or Subscribers campaign to monitor real-time 24/48-hour delivery timeline.
        </p>
      </div>
    );
  }

  const current = activeOrder || orders[0];

  // Helper for progress status badge
  const getStatusBadge = (status: CampaignOrder["status"]) => {
    switch (status) {
      case "payment_pending":
      case "verifying":
        return <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">Payment Verifying (1-2h)</span>;
      case "processing":
        return <span className="rounded-full bg-blue-400/20 px-3 py-1 text-xs font-bold text-blue-300">Campaign Queued</span>;
      case "delivering":
        return <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-bold text-cyan-300 animate-pulse">24-48h Delivery Active</span>;
      case "completed":
        return <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-bold text-emerald-300">Completed 100%</span>;
      default:
        return <span className="rounded-full bg-slate-400/20 px-3 py-1 text-xs font-bold text-slate-300">Processing</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Campaign Selector Tabs */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">Active 24/48h Work Campaigns ({orders.length})</h3>
        <div className="flex gap-2">
          {orders.map((o) => (
            <button
              key={o.id}
              onClick={() => setActiveOrder(o)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                current.id === o.id
                  ? "border-cyan-400 bg-cyan-400/20 text-cyan-200"
                  : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {o.id}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Order Detailed Card */}
      <div className="glass-panel p-6 border-cyan-400/30 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-black text-white">{current.serviceTitle}</h2>
              {getStatusBadge(current.status)}
            </div>
            <p className="mt-1 text-xs text-slate-400 font-mono">Order ID: {current.id} • Target: {current.targetUrl}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-cyan-300">₹{current.totalPrice}</div>
            <div className="text-xs text-slate-400">UTR: {current.utrNumber}</div>
          </div>
        </div>

        {/* Real-time Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="text-slate-300">Work Execution Progress</span>
            <span className="font-bold text-cyan-300">{current.progressPercent}% Completed</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-900 border border-white/10">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 transition-all duration-500 shadow-lg shadow-cyan-500/50"
              style={{ width: `${current.progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
            <span>Delivered: <strong>{current.deliveredQty.toLocaleString()}</strong> / {current.quantity.toLocaleString()}</span>
            <span>Target completion: <strong>24-48 Hours Window</strong></span>
          </div>
        </div>

        {/* Milestone Steps Timeline */}
        <div className="grid gap-3 sm:grid-cols-4 border-t border-white/10 pt-4">
          {[
            { step: "1", title: "UTR Verification", desc: "1-2 Hours", done: current.progressPercent >= 10 },
            { step: "2", title: "Campaign Queued", desc: "6-12 Hours", done: current.progressPercent >= 25 },
            { step: "3", title: "Audience Delivery", desc: "12-36 Hours", done: current.progressPercent >= 60 },
            { step: "4", title: "Final Completion", desc: "24-48 Hours", done: current.progressPercent >= 100 },
          ].map((m) => (
            <div
              key={m.step}
              className={`rounded-xl border p-3 text-center transition ${
                m.done
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                  : "border-white/10 bg-slate-950/40 text-slate-500"
              }`}
            >
              <div className="text-xs font-bold font-mono">Step {m.step}</div>
              <div className="mt-1 text-xs font-semibold text-white">{m.title}</div>
              <div className="mt-0.5 text-[10px] opacity-80">{m.desc}</div>
            </div>
          ))}
        </div>

        {/* Admin / System execution log notes */}
        {current.adminNotes && (
          <div className="rounded-xl border border-white/10 bg-slate-950 p-4 text-xs space-y-1">
            <div className="font-bold text-cyan-300">Live System Log / Admin Note:</div>
            <p className="text-slate-300 leading-relaxed">{current.adminNotes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
