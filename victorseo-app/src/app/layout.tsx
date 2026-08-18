import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "https://www.victorseo.ai"),
  title: {
    default: "VictorSEO | AI YouTube Growth & Promotion Assistant",
    template: "%s | VictorSEO",
  },
  description:
    "AI-powered YouTube SEO, analytics, and legitimate creator growth tools for authentic audience discovery.",
  keywords: [
    "VictorSEO",
    "YouTube SEO",
    "creator growth",
    "AI promotion assistant",
    "video optimization",
    "content strategy",
  ],
  openGraph: {
    title: "VictorSEO",
    description:
      "AI-powered YouTube SEO, analytics and legitimate creator growth tools.",
    url: process.env.NEXT_PUBLIC_APP_URL ?? "https://www.victorseo.ai",
    siteName: "VictorSEO",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VictorSEO",
    description:
      "Turn Your Content Into Discoverable Content with AI-powered SEO and creator growth tools.",
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#070b17",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full bg-slate-950 text-slate-50 antialiased">
        <SiteShell>{children}</SiteShell>
        <Analytics />
      </body>
    </html>
  );
}
