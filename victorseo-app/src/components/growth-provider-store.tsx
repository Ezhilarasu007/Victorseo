"use client";

import { useState } from "react";
import { SERVICE_PACKAGES, ServicePackage, createOrder } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import Link from "next/link";

export function GrowthProviderStore() {
  const [selectedCategory, setSelectedCategory] = useState<string>("watch_hours");
  const [activePackage, setActivePackage] = useState<ServicePackage>(SERVICE_PACKAGES[0]);
  const [quantity, setQuantity] = useState<number>(SERVICE_PACKAGES[0].minQty);
  const [targetUrl, setTargetUrl] = useState<string>("");
  const [customComments, setCustomComments] = useState<string>("");
  const [utrNumber, setUtrNumber] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [orderCreatedId, setOrderCreatedId] = useState<string | null>(null);
  const [copiedUpi, setCopiedUpi] = useState<boolean>(false);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    const firstPkg = SERVICE_PACKAGES.find((p) => p.category === cat) || SERVICE_PACKAGES[0];
    setActivePackage(firstPkg);
    setQuantity(firstPkg.minQty);
  };

  const handlePackageSelect = (pkg: ServicePackage) => {
    setActivePackage(pkg);
    setQuantity(pkg.minQty);
  };

  const totalPrice = Math.round(quantity * activePackage.ratePerUnit);

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(siteConfig.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetUrl.trim()) {
      alert("Please enter a valid YouTube Video or Channel URL.");
      return;
    }
    if (!utrNumber.trim() || utrNumber.length < 6) {
      alert("Please enter your valid 12-digit UPI / UTR Transaction Reference Number.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const order = createOrder({
        serviceId: activePackage.id,
        targetUrl,
        quantity,
        utrNumber,
        customComments: activePackage.category === "comments" ? customComments : undefined,
      });
      setIsSubmitting(false);
      setOrderCreatedId(order.id);
    }, 600);
  };

  return (
    <div className="space-y-8">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-slate-900/60 p-2 backdrop-blur-md">
        {[
          { id: "watch_hours", label: "Watch Hours ⏱️" },
          { id: "likes", label: "Likes & Viewer Signals 👍" },
          { id: "comments", label: "Organic Comments 💬" },
          { id: "subscribers", label: "Subscribers & Growth 🔔" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleCategoryChange(tab.id)}
            className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold transition ${
              selectedCategory === tab.id
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Order Builder Form & Summary */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Column: Form Setup */}
        <div className="space-y-6 lg:col-span-7">
          {/* Service Cards */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span>1. Choose Growth Package</span>
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {SERVICE_PACKAGES.filter((p) => p.category === selectedCategory).map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => handlePackageSelect(pkg)}
                  className={`cursor-pointer rounded-2xl border p-5 transition ${
                    activePackage.id === pkg.id
                      ? "border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/10"
                      : "border-white/10 bg-slate-900/40 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{pkg.icon}</span>
                    {pkg.popular && (
                      <span className="rounded-full bg-cyan-400/20 px-2.5 py-0.5 text-xs font-bold text-cyan-300">
                        Popular
                      </span>
                    )}
                  </div>
                  <h4 className="mt-3 font-bold text-white">{pkg.title}</h4>
                  <p className="mt-1 text-xs text-slate-400">{pkg.subtitle}</p>
                  <div className="mt-4 flex items-baseline justify-between border-t border-white/5 pt-3">
                    <span className="text-xs text-slate-400">{pkg.deliveryTime}</span>
                    <span className="text-sm font-bold text-cyan-300">₹{pkg.ratePerUnit} / unit</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quantity Configurator */}
          <div className="glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-white">2. Select Target Quantity</label>
              <span className="rounded-lg bg-cyan-500/20 px-3 py-1 text-sm font-bold text-cyan-300">
                {quantity.toLocaleString()} {activePackage.unitLabel}
              </span>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap gap-2">
              {[
                activePackage.minQty,
                Math.round(activePackage.minQty * 2),
                Math.round((activePackage.minQty + activePackage.maxQty) / 2),
                activePackage.maxQty,
              ].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setQuantity(preset)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    quantity === preset
                      ? "border-cyan-400 bg-cyan-400/20 text-cyan-200"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20"
                  }`}
                >
                  {preset.toLocaleString()} {activePackage.unitLabel}
                </button>
              ))}
            </div>

            {/* Slider */}
            <input
              type="range"
              min={activePackage.minQty}
              max={activePackage.maxQty}
              step={activePackage.stepQty}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-cyan-400"
            />
          </div>

          {/* Target URL & Notes Input */}
          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-sm font-bold text-white">3. Link & Details</h3>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                YouTube Video or Channel Link *
              </label>
              <input
                type="url"
                required
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {activePackage.category === "comments" && (
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Custom Comment Scripts / Topics (Optional)
                </label>
                <textarea
                  rows={3}
                  value={customComments}
                  onChange={(e) => setCustomComments(e.target.value)}
                  placeholder="Enter custom phrases or key topics you want viewers to mention..."
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Checkout & Payment Proof */}
        <div className="space-y-6 lg:col-span-5">
          <div className="sticky top-24 space-y-6">
            <div className="glass-panel p-6 border-cyan-400/30">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-bold text-white">Order Summary</h3>
                  <p className="text-xs text-slate-400">{activePackage.title}</p>
                </div>
                <span className="text-2xl font-black text-cyan-300">₹{totalPrice.toLocaleString()}</span>
              </div>

              {/* Delivery Promise */}
              <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 flex items-center gap-3">
                <span className="text-xl">🚀</span>
                <div>
                  <div className="text-xs font-bold text-emerald-300">24-48 Hours Completion Guarantee</div>
                  <div className="text-[11px] text-emerald-200/80">Real work execution starts within 1-2 hours after UTR check.</div>
                </div>
              </div>

              {/* UPI Payment Box */}
              <div className="mt-5 space-y-3 rounded-xl border border-white/10 bg-slate-950/80 p-4">
                <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">UPI Payment Details</div>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-2.5">
                  <code className="text-xs font-mono text-cyan-300">{siteConfig.upiId}</code>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="rounded bg-cyan-400/20 px-2.5 py-1 text-xs font-bold text-cyan-200 hover:bg-cyan-400/30"
                  >
                    {copiedUpi ? "Copied!" : "Copy UPI"}
                  </button>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Scan via GPay, PhonePe, Paytm, or BHIM. Pay exactly <strong className="text-white">₹{totalPrice}</strong> and enter the 12-digit UTR/Ref number below.
                </p>
              </div>

              {/* UTR Input & Submit Form */}
              <form onSubmit={handleSubmitOrder} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Payment UTR / Ref Number (12 Digits) *
                  </label>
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
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 py-3.5 text-center text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:brightness-110 disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting Order..." : "Confirm & Start 24-48h Work Plan"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {orderCreatedId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-cyan-400/40 bg-slate-900 p-6 shadow-2xl shadow-cyan-500/20 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cyan-400/20 text-3xl text-cyan-300">
              🎉
            </div>
            <h3 className="text-xl font-bold text-white">Order Submitted Successfully!</h3>
            <p className="text-sm text-slate-300">
              Your order <strong className="text-cyan-300">{orderCreatedId}</strong> has been registered. Our system is verifying your UTR reference number and will initiate the 24/48-hour delivery timeline.
            </p>
            <div className="rounded-xl border border-white/10 bg-slate-950 p-3 text-xs text-slate-400">
              Track real-time progress on your Creator Dashboard at any time.
            </div>
            <div className="pt-2 flex gap-3">
              <Link
                href="/dashboard"
                className="flex-1 rounded-xl bg-cyan-400 py-3 text-center text-xs font-bold text-slate-950 hover:bg-cyan-300"
              >
                Go to Dashboard
              </Link>
              <button
                type="button"
                onClick={() => setOrderCreatedId(null)}
                className="flex-1 rounded-xl border border-white/10 bg-white/5 py-3 text-xs font-bold text-white hover:bg-white/10"
              >
                Place Another Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
