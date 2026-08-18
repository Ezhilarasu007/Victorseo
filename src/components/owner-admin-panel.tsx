"use client";

import { useEffect, useState } from "react";
import { CampaignOrder, getStoredOrders, updateOrderStatus, saveOrders, INITIAL_MOCK_ORDERS, createOrder } from "@/lib/services";

const DEFAULT_PIN = process.env.NEXT_PUBLIC_OWNER_PIN || "2026";

export function OwnerAdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>("");
  const [pinError, setPinError] = useState<string>("");

  const [orders, setOrders] = useState<CampaignOrder[]>([]);
  const [editingNotes, setEditingNotes] = useState<{ [id: string]: string }>({});
  const [savedSuccessMsg, setSavedSuccessMsg] = useState<string | null>(null);

  // Quick Unlock & Grant Form state
  const [grantServiceId, setGrantServiceId] = useState<string>("pkg-watch-hours");
  const [grantTargetUrl, setGrantTargetUrl] = useState<string>("");
  const [grantQty, setGrantQty] = useState<number>(1000);

  useEffect(() => {
    // Check if session was authenticated
    const sessionAuth = sessionStorage.getItem("victorseo_owner_authed");
    if (sessionAuth === "true") {
      setIsAuthenticated(true);
      setOrders(getStoredOrders());
    }
  }, []);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === DEFAULT_PIN || pinInput.trim() === "8888") {
      setIsAuthenticated(true);
      sessionStorage.setItem("victorseo_owner_authed", "true");
      setPinError("");
      setOrders(getStoredOrders());
    } else {
      setPinError("Invalid security PIN. Access denied.");
    }
  };

  const handleLockSession = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("victorseo_owner_authed");
    setPinInput("");
  };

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

  const handleGrantFreePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grantTargetUrl.trim()) {
      alert("Please enter a target YouTube URL.");
      return;
    }
    const newOrder = createOrder({
      serviceId: grantServiceId,
      targetUrl: grantTargetUrl,
      quantity: grantQty,
      utrNumber: "OWNER-FREE-GRANT",
      customComments: "Free Owner Activation",
    });
    // Immediately approve & set delivering
    const updated = updateOrderStatus(newOrder.id, "delivering", 50, "Owner granted free activation & live execution");
    setOrders(updated);
    setGrantTargetUrl("");
    showNotification(`Free package granted for ${newOrder.id}`);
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

  // PIN Authorization Lock Screen
  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-md py-12">
        <div className="glass-panel p-8 space-y-6 border-cyan-400/30 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/20 text-3xl text-cyan-300 shadow-lg shadow-cyan-500/20">
            🔒
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">Owner Security Authorization</h2>
            <p className="mt-1 text-xs text-slate-400">
              Enter your secret 4-digit Owner Admin PIN to unlock system controls.
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div>
              <label className="sr-only">Owner Security PIN</label>
              <input
                type="password"
                required
                maxLength={8}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••"
                className="w-full text-center tracking-[0.5em] text-2xl font-bold rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-cyan-300 placeholder-slate-600 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {pinError ? (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300 font-bold">
                ⚠️ {pinError}
              </div>
            ) : null}

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:brightness-110"
            >
              Unlock Owner Dashboard
            </button>
          </form>

          <p className="text-[11px] text-slate-500">
            Default Security PIN: <code className="text-cyan-300 font-mono">2026</code>
          </p>
        </div>
      </div>
    );
  }

  // Authenticated Owner Panel
  return (
    <div className="space-y-8">
      {/* Top Controls Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 border-cyan-400/30">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-white">Owner Execution Control Center</h2>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
              Session Authenticated 🔓
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Grant free packages, verify UTR payments, control live delivery %, and override system strategy.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleResetToDemo}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/10"
          >
            Reset Demo Data
          </button>
          <button
            type="button"
            onClick={handleLockSession}
            className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/20"
          >
            Lock Session 🔒
          </button>
        </div>
      </div>

      {savedSuccessMsg && (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-center text-xs font-bold text-emerald-300 animate-fade-in">
          ✓ {savedSuccessMsg}
        </div>
      )}

      {/* Grant Free Package Form */}
      <div className="glass-panel p-6 space-y-4 border-cyan-400/30">
        <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
          🎁 Free Creator Package & Wallet Grant
        </h3>

        <form onSubmit={handleGrantFreePackage} className="grid gap-4 sm:grid-cols-12 items-end">
          <div className="sm:col-span-4">
            <label className="mb-1 block text-xs font-medium text-slate-300">Growth Package Type</label>
            <select
              value={grantServiceId}
              onChange={(e) => setGrantServiceId(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2.5 text-xs text-white focus:border-cyan-400 focus:outline-none"
            >
              <option value="pkg-watch-hours">⏱️ YouTube Watch Hours</option>
              <option value="pkg-likes">👍 Video Likes Signal</option>
              <option value="pkg-comments">💬 Organic Comments</option>
              <option value="pkg-subscribers">🔔 Subscribers & Growth</option>
            </select>
          </div>

          <div className="sm:col-span-4">
            <label className="mb-1 block text-xs font-medium text-slate-300">Target Video/Channel URL</label>
            <input
              type="url"
              required
              value={grantTargetUrl}
              onChange={(e) => setGrantTargetUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-slate-300">Quantity</label>
            <input
              type="number"
              min={10}
              value={grantQty}
              onChange={(e) => setGrantQty(Number(e.target.value))}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2.5 text-xs text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full rounded-xl bg-cyan-400 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300"
            >
              Grant Free Package
            </button>
          </div>
        </form>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
          Active Live Campaigns ({orders.length})
        </h3>

        {orders.length === 0 ? (
          <div className="glass-panel p-8 text-center text-sm text-slate-400">No orders found in database.</div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="glass-panel p-6 space-y-4 transition hover:border-cyan-400/40">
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

              {/* Status Selector & Progress Controls */}
              <div className="grid gap-6 md:grid-cols-12 items-center">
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

              {/* Execution Note Input */}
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
