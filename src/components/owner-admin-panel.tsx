"use client";

import { useEffect, useState } from "react";
import { CampaignOrder, getStoredOrders, updateOrderStatus, saveOrders, INITIAL_MOCK_ORDERS, createOrder } from "@/lib/services";
import { siteConfig } from "@/lib/site";

const SECRET_PIN = "20032004";
const PIN_SESSION_KEY = "victorseo_owner_unlocked_v1";

interface PayoutRequest {
  id: string;
  user: string;
  amount: number;
  bankUpi: string;
  date: string;
  status: "pending" | "paid";
}

const INITIAL_PAYOUTS: PayoutRequest[] = [
  { id: "PAY-9012", user: "@TamilTechCreator", amount: 1450, bankUpi: "arasu9629@okaxis", date: "2026-08-17", status: "paid" },
  { id: "PAY-9015", user: "@GamingProIndia", amount: 2800, bankUpi: "gamingpro@upi", date: "2026-08-18", status: "pending" },
];

export function OwnerAdminPanel() {
  const [pinInput, setPinInput] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinError, setPinError] = useState("");

  const [activeTab, setActiveTab] = useState<"orders" | "free_grant" | "bank_payouts" | "commissions">("orders");
  const [orders, setOrders] = useState<CampaignOrder[]>([]);
  const [editingNotes, setEditingNotes] = useState<{ [id: string]: string }>({});
  const [savedSuccessMsg, setSavedSuccessMsg] = useState<string | null>(null);

  // Free grant form state
  const [grantTargetUrl, setGrantTargetUrl] = useState("");
  const [grantServiceId, setGrantServiceId] = useState("pkg-watch-hours");
  const [grantQuantity, setGrantQuantity] = useState(1000);

  // Payouts state
  const [payouts, setPayouts] = useState<PayoutRequest[]>(INITIAL_PAYOUTS);

  // Commission rate state
  const [commissionRate, setCommissionRate] = useState(15); // 15% default

  // Bank details state
  const [bankDetails, setBankDetails] = useState({
    accountName: "VictorSEO Official Creator Services",
    bankName: "HDFC Bank",
    accountNumber: "50200084928174",
    ifscCode: "HDFC0000128",
    primaryUpi: siteConfig.upiId || "arasu9629-1@okaxis",
    backupUpi: "victorseo@upi",
  });

  useEffect(() => {
    // Check session unlock
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem(PIN_SESSION_KEY);
      if (stored === "true") {
        setIsUnlocked(true);
      }
    }
    setOrders(getStoredOrders());
  }, []);

  const handleUnlockPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === SECRET_PIN) {
      setIsUnlocked(true);
      setPinError("");
      if (typeof window !== "undefined") {
        sessionStorage.setItem(PIN_SESSION_KEY, "true");
      }
    } else {
      setPinError("Incorrect PIN. Access Denied.");
      setPinInput("");
    }
  };

  const handleLockOut = () => {
    setIsUnlocked(false);
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(PIN_SESSION_KEY);
    }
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

  const handleResetToDemo = () => {
    saveOrders(INITIAL_MOCK_ORDERS);
    setOrders(INITIAL_MOCK_ORDERS);
    showNotification("Demo orders restored");
  };

  const handleCreateFreeGrant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grantTargetUrl.trim()) {
      alert("Please enter a valid target URL.");
      return;
    }

    const order = createOrder({
      serviceId: grantServiceId,
      targetUrl: grantTargetUrl,
      quantity: grantQuantity,
      utrNumber: `OWNER-VIP-${Math.floor(100000 + Math.random() * 900000)}`,
      customComments: "100% Free VIP Grant by Owner",
    });

    // Auto update status to delivering
    const updated = updateOrderStatus(order.id, "delivering", 50, "100% Free VIP Grant activated by Owner");
    setOrders(updated);
    setGrantTargetUrl("");
    showNotification(`Free VIP Order ${order.id} activated!`);
  };

  const handleApprovePayout = (id: string) => {
    setPayouts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "paid" } : p))
    );
    showNotification(`Payout ${id} marked as Paid`);
  };

  const showNotification = (msg: string) => {
    setSavedSuccessMsg(msg);
    setTimeout(() => setSavedSuccessMsg(null), 3000);
  };

  // Render Security Lock Screen if not unlocked
  if (!isUnlocked) {
    return (
      <div className="mx-auto max-w-md space-y-6 py-12">
        <div className="glass-panel p-8 text-center space-y-6 border-cyan-400/40 shadow-2xl shadow-cyan-500/20">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/20 text-3xl text-cyan-300">
            🔒
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Owner Security Access</h2>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              Enter your secure 8-digit owner PIN to unlock live campaign controls, payout bank details, and referral commissions.
            </p>
          </div>

          <form onSubmit={handleUnlockPin} className="space-y-4">
            <div>
              <label className="sr-only">Owner Secret PIN</label>
              <input
                type="password"
                required
                maxLength={12}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter Owner Security PIN"
                className="w-full text-center tracking-[0.4em] font-mono text-lg rounded-xl border border-cyan-400/40 bg-slate-950 px-4 py-3 text-white placeholder-slate-600 focus:border-cyan-300 focus:outline-none"
              />
            </div>

            {pinError && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs font-bold text-rose-300">
                ⚠️ {pinError}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:brightness-110"
            >
              Unlock Owner Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Calculate totals
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  const totalCommissionsPaid = payouts.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0);
  const pendingPayoutsTotal = payouts.filter((p) => p.status === "pending").reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      {/* Top Owner Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 border-cyan-400/40">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-xs font-bold text-emerald-300">
              🔓 UNLOCKED AS OWNER
            </span>
            <span className="text-xs text-slate-400">PIN Authenticated</span>
          </div>
          <h2 className="text-xl font-bold text-white mt-1">VictorSEO Owner Master Control</h2>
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
            onClick={handleLockOut}
            className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/20"
          >
            🔒 Lock Session
          </button>
        </div>
      </div>

      {savedSuccessMsg && (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-center text-xs font-bold text-emerald-300">
          ✓ {savedSuccessMsg}
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        <div className="glass-panel p-5 border-cyan-400/30">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Platform Sales</div>
          <div className="mt-2 text-3xl font-black text-cyan-300">₹{totalRevenue.toLocaleString()}</div>
          <div className="mt-1 text-[11px] text-slate-400">From {orders.length} active orders</div>
        </div>

        <div className="glass-panel p-5 border-emerald-400/30">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Commissions Paid Out</div>
          <div className="mt-2 text-3xl font-black text-emerald-300">₹{totalCommissionsPaid.toLocaleString()}</div>
          <div className="mt-1 text-[11px] text-slate-400">Per-user affiliate rate: {commissionRate}%</div>
        </div>

        <div className="glass-panel p-5 border-amber-400/30">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Payout Requests</div>
          <div className="mt-2 text-3xl font-black text-amber-300">₹{pendingPayoutsTotal.toLocaleString()}</div>
          <div className="mt-1 text-[11px] text-slate-400">
            {payouts.filter((p) => p.status === "pending").length} pending user payouts
          </div>
        </div>

        <div className="glass-panel p-5 border-violet-400/30">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Owner Account Status</div>
          <div className="mt-2 text-xl font-bold text-violet-300">ALL FREE & VIP</div>
          <div className="mt-1 text-[11px] text-slate-400">Full unrestricted platform access</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 rounded-xl border border-white/10 bg-slate-900/60 p-2">
        {[
          { id: "orders", label: "Live Order Controls 📊" },
          { id: "free_grant", label: "Grant Free VIP Services 🎁" },
          { id: "bank_payouts", label: "Bank & UPI Details 🏦" },
          { id: "commissions", label: "User Commission Rules 💸" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex-1 rounded-lg px-4 py-2.5 text-xs font-bold transition ${
              activeTab === tab.id
                ? "bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Live Orders Control */}
      {activeTab === "orders" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
            <span>All Customer Orders ({orders.length})</span>
            <span>Real-time delivery modification</span>
          </div>

          {orders.map((order) => (
            <div key={order.id} className="glass-panel p-6 space-y-4 border-white/10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-cyan-300">{order.id}</span>
                    <span className="text-sm font-bold text-white">{order.serviceTitle}</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-400 font-mono flex flex-wrap gap-x-4">
                    <span>Target: {order.targetUrl}</span>
                    <span>Qty: {order.quantity.toLocaleString()}</span>
                    <span>Total: ₹{order.totalPrice}</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-slate-400 font-mono">UTR Payment Ref</div>
                  <div className="text-xs font-bold font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                    {order.utrNumber}
                  </div>
                </div>
              </div>

              {/* Status Switcher & Progress Slider */}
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

              {/* Admin Notes */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Add execution note..."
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
          ))}
        </div>
      )}

      {/* TAB 2: Grant Free VIP Services */}
      {activeTab === "free_grant" && (
        <div className="glass-panel p-6 space-y-6 border-cyan-400/30">
          <div>
            <h3 className="text-lg font-bold text-white">Grant Free VIP Growth Campaign</h3>
            <p className="text-xs text-slate-400 mt-1">
              As owner, grant 100% free Watch Hours, Likes, Comments, or Subscribers to any YouTube video or channel.
            </p>
          </div>

          <form onSubmit={handleCreateFreeGrant} className="space-y-4 max-w-xl">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-300">Target Service Package</label>
              <select
                value={grantServiceId}
                onChange={(e) => setGrantServiceId(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="pkg-watch-hours">⏱️ YouTube Watch Hours (4000h Max)</option>
                <option value="pkg-likes">👍 Video Likes & Viewer Signals (10,000 Max)</option>
                <option value="pkg-comments">💬 Organic Comments (1,000 Max)</option>
                <option value="pkg-subscribers">🔔 Channel Subscribers & Growth (5,000 Max)</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-300">YouTube Video or Channel Link *</label>
              <input
                type="url"
                required
                value={grantTargetUrl}
                onChange={(e) => setGrantTargetUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-300">Quantity</label>
              <input
                type="number"
                min={100}
                max={10000}
                value={grantQuantity}
                onChange={(e) => setGrantQuantity(Number(e.target.value))}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-cyan-400 px-6 py-3 text-xs font-bold text-slate-950 hover:bg-cyan-300 shadow-lg shadow-cyan-500/20"
            >
              🚀 Activate Free VIP Campaign Now
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: Bank Payouts & Settlement Accounts */}
      {activeTab === "bank_payouts" && (
        <div className="glass-panel p-6 space-y-6 border-cyan-400/30">
          <div>
            <h3 className="text-lg font-bold text-white">Owner Settlement Bank & UPI Accounts</h3>
            <p className="text-xs text-slate-400 mt-1">
              Official receiving account details for customer UTR payments and wallet recharges.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-950 p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">Bank Account Details</div>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Account Name:</span>
                  <span className="font-bold text-white">{bankDetails.accountName}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Bank Name:</span>
                  <span className="font-bold text-white">{bankDetails.bankName}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Account Number:</span>
                  <span className="font-mono font-bold text-cyan-300">{bankDetails.accountNumber}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">IFSC Code:</span>
                  <span className="font-mono font-bold text-cyan-300">{bankDetails.ifscCode}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950 p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">UPI Payment Handles</div>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Primary UPI ID:</span>
                  <span className="font-mono font-bold text-cyan-300">{bankDetails.primaryUpi}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Backup UPI ID:</span>
                  <span className="font-mono font-bold text-cyan-300">{bankDetails.backupUpi}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Referral Commission Engine */}
      {activeTab === "commissions" && (
        <div className="glass-panel p-6 space-y-6 border-cyan-400/30">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white">Per-User Referral Commission Rules</h3>
              <p className="text-xs text-slate-400 mt-1">Set affiliate commission percentages and approve user payout requests.</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-300 font-medium">Commission Rate:</span>
              <select
                value={commissionRate}
                onChange={(e) => setCommissionRate(Number(e.target.value))}
                className="rounded-xl border border-white/10 bg-slate-950 px-3 py-1.5 text-xs font-bold text-cyan-300 focus:border-cyan-400 focus:outline-none"
              >
                <option value={10}>10% Per Sale</option>
                <option value={15}>15% Per Sale (Standard)</option>
                <option value={20}>20% Per Sale (VIP)</option>
                <option value={25}>25% Per Sale (Partner)</option>
              </select>
            </div>
          </div>

          {/* Payouts Table */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">User Payout Requests</h4>

            <div className="space-y-2">
              {payouts.map((p) => (
                <div key={p.id} className="rounded-xl border border-white/10 bg-slate-950 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-cyan-300">{p.id}</span>
                      <span className="font-bold text-white">{p.user}</span>
                      <span className="text-slate-400">• {p.date}</span>
                    </div>
                    <div className="mt-1 text-slate-400 font-mono">UPI / Bank: {p.bankUpi}</div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-emerald-300">₹{p.amount}</span>
                    {p.status === "pending" ? (
                      <button
                        type="button"
                        onClick={() => handleApprovePayout(p.id)}
                        className="rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-300"
                      >
                        Approve Payout
                      </button>
                    ) : (
                      <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                        Paid ✓
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
