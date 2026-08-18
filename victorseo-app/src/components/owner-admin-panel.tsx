"use client";

import { useEffect, useState } from "react";
import { CampaignOrder, getStoredOrders, updateOrderStatus, saveOrders, INITIAL_MOCK_ORDERS } from "@/lib/services";

export function OwnerAdminPanel() {
  const [orders, setOrders] = useState<CampaignOrder[]>([]);
  const [editingNotes, setEditingNotes] = useState<{ [id: string]: string }>({});
  const [savedSuccessMsg, setSavedSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    setOrders(getStoredOrders());
  }, []);

  const handleStatusChange = (orderId: string, newStatus: CampaignOrder["status"], currentProgress: number) => {
    let newProgress = currentProgress;
    if (newStatus === "completed") newProgress = 100;
    if (newStatus === "delivering" && currentProgress < 20) newProgress = 50;

    const updated = updateOrderStatus(orderId, newStatus, newProgress, editingNotes[orderId]);
    setOrders(updated);
    showNotification(`Order ${orderId} updated to ${newStatus}`);
  };

  const handleProgressSlider = (orderId: string, newProgress: number, currentStatus: CampaignOrder["status"]) => {
    let status = currentStatus;
    if (newProgress === 100) status = "completed";
    else if (newProgress > 0 && status === "verifying") status = "delivering";

    const updated = updateOrderStatus(orderId, status, newProgress, editingNotes[orderId]);
    setOrders(updated);
  };

  const handleNotesChange = (orderId: string, notes: string) => {
    setEditingNotes((prev) => ({ ...prev, [orderId]: notes }));
  };

  const handleSaveNotes = (orderId: string, currentStatus: CampaignOrder["status"], currentProgress: number) => {
    const updated = updateOrderStatus(orderId, currentStatus, currentProgress, editingNotes[orderId]);
    setOrders(updated);
    showNotification(`Notes saved for order ${orderId}`);
  };

  const handleResetToDemo = () => {
    saveOrders(INITIAL_MOCK_ORDERS);
    setOrders(INITIAL_MOCK_ORDERS);
    showNotification("Demo orders restored");
  };

  const showNotification = (msg: string) => {
    setSavedSuccessMsg(msg);
    setTimeout(() => setSavedSuccessMsg(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Control Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 border-cyan-400/30">
        <div>
          <h2 className="text-xl font-bold text-white">Owner Order Execution Control</h2>
          <p className="text-xs text-slate-400">
            Verify payment UTRs, adjust live 24/48h delivery progress %, and trigger work completion.
          </p>
        </div>
        <button
          type="button"
          onClick={handleResetToDemo}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/10"
        >
          Reset Demo Data
        </button>
      </div>

      {savedSuccessMsg && (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-center text-xs font-bold text-emerald-300 animate-fade-in">
          ✓ {savedSuccessMsg}
        </div>
      )}

      {/* Orders List */}
      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="glass-panel p-8 text-center text-sm text-slate-400">No orders found in database.</div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="glass-panel p-6 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-cyan-300">{order.id}</span>
                    <span className="text-sm font-bold text-white">{order.serviceTitle}</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-400 font-mono flex flex-wrap gap-x-4">
                    <span>Target: {order.targetUrl}</span>
                    <span>Quantity: {order.quantity.toLocaleString()}</span>
                    <span>Total: ₹{order.totalPrice}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-xs text-slate-400 font-mono">UTR Payment Ref</div>
                    <div className="text-xs font-bold font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                      {order.utrNumber}
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Selector & Progress Bar Controls */}
              <div className="grid gap-6 md:grid-cols-12 items-center">
                {/* Status Switcher */}
                <div className="md:col-span-4 space-y-1">
                  <label className="text-xs font-bold text-slate-300">Execution Status</label>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value as CampaignOrder["status"], order.progressPercent)
                    }
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-xs font-semibold text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="verifying">1. Verifying UTR (0-2h)</option>
                    <option value="processing">2. Campaign Queued (2-6h)</option>
                    <option value="delivering">3. Active 24-48h Delivery</option>
                    <option value="completed">4. Completed (100%)</option>
                    <option value="cancelled">Cancelled / Refunded</option>
                  </select>
                </div>

                {/* Progress Slider */}
                <div className="md:col-span-8 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium">Progress Bar: {order.progressPercent}%</span>
                    <span className="text-cyan-300 font-mono font-bold">
                      {order.deliveredQty.toLocaleString()} / {order.quantity.toLocaleString()} Delivered
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={order.progressPercent}
                    onChange={(e) => handleProgressSlider(order.id, Number(e.target.value), order.status)}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-cyan-400"
                  />
                </div>
              </div>

              {/* Admin Execution Notes Box */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Add execution note (e.g. UTR Verified by Victor Official, server cluster running...)"
                  value={editingNotes[order.id] !== undefined ? editingNotes[order.id] : order.adminNotes || ""}
                  onChange={(e) => handleNotesChange(order.id, e.target.value)}
                  className="flex-1 rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleSaveNotes(order.id, order.status, order.progressPercent)}
                  className="rounded-xl bg-cyan-400/20 border border-cyan-400/30 px-4 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-400/30"
                >
                  Save Note
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
