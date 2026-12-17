import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = (process.env.NEXT_PUBLIC_SITE_URL || "https://warung-sumatra.pl").replace(/\/$/, "");
  if (!origin) return [];
  return [
    { url: origin, changeFrequency: "monthly", priority: 1 },
    { url: `${origin}/menu`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${origin}/menu/druk`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
