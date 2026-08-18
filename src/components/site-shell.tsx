"use client";

import { useState } from "react";
import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Growth Store", href: "/promotion" },
  { label: "YouTube SEO", href: "/youtube-seo" },
  { label: "AI Tools", href: "/youtube-title-generator" },
  { label: "Pricing", href: "/pricing" },
  { label: "Recharge", href: "/recharge" },
  { label: "Owner Admin", href: "/owner" },
  { label: "Help", href: "/help" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col justify-between">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/20">
              V
            </div>
            <div>
              <div className="text-lg font-black tracking-[0.18em] text-white">VICTORSEO</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 text-sm text-slate-300 lg:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-cyan-300">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/pricing"
              className="hidden rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 sm:inline-flex hover:bg-cyan-400/20"
            >
              Pricing
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 shadow-md shadow-white/10"
            >
              Dashboard
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-slate-950 px-4 py-5 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border border-white/5 bg-white/5 p-3 text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300 font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mx-auto mt-16 w-full max-w-7xl border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="text-lg font-black tracking-[0.2em] text-white">VICTORSEO</div>
            <p className="mt-3 max-w-md text-sm text-slate-400">
              AI-powered YouTube SEO and legitimate creator growth tools built for authentic audience discovery and content optimization.
            </p>
          </div>
          <div className="grid gap-4 text-sm text-slate-300 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <div className="mb-2 text-xs uppercase tracking-[0.22em] text-slate-400">Company</div>
              <div className="flex flex-col space-y-2">
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/help">Help</Link>
              </div>
            </div>
            <div>
              <div className="mb-2 text-xs uppercase tracking-[0.22em] text-slate-400">Legal</div>
              <div className="flex flex-col space-y-2">
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
                <Link href="/disclaimer">Disclaimer</Link>
              </div>
            </div>
            <div>
              <div className="mb-2 text-xs uppercase tracking-[0.22em] text-slate-400">Resources</div>
              <div className="flex flex-col space-y-2">
                <Link href="/youtube-seo">SEO</Link>
                <Link href="/promotion">Promotion</Link>
                <Link href="/pricing">Pricing</Link>
              </div>
            </div>
            <div>
              <div className="mb-2 text-xs uppercase tracking-[0.22em] text-slate-400">Support</div>
              <div className="flex flex-col space-y-2">
                <Link href="/donate">Support</Link>
                <a href="mailto:arasu9629@gmail.com">arasu9629@gmail.com</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
