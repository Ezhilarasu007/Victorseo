import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.victorseo.ai";

  const routes = [
    "",
    "/promotion",
    "/youtube-seo",
    "/youtube-title-generator",
    "/youtube-description-generator",
    "/youtube-keyword-tool",
    "/youtube-thumbnail-tool",
    "/youtube-analyzer",
    "/youtube-analytics",
    "/content-planner",
    "/dashboard",
    "/owner",
    "/pricing",
    "/recharge",
    "/referrals",
    "/checkout",
    "/donate",
    "/contact",
    "/about",
    "/help",
    "/privacy",
    "/terms",
    "/disclaimer",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route.startsWith("/youtube") ? 0.8 : 0.6,
  }));
}
