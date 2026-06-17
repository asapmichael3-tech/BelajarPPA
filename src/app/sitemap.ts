import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://e-aham-magazine.vercel.app",
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: "https://e-aham-magazine.vercel.app/article/masa-depan-ai-dalam-editorial-modern",
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: "https://e-aham-magazine.vercel.app/magazine/edisi-januari-2026",
      changeFrequency: "monthly",
      priority: 0.95
    }
  ];
}
