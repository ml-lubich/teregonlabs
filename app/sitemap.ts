import type { MetadataRoute } from "next";

const baseUrl = "https://teregonlabs.com";

const routes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/work", priority: 0.9, changeFrequency: "weekly" },
  { path: "/approach", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/water", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products", priority: 0.8, changeFrequency: "weekly" },
  { path: "/eria", priority: 0.7, changeFrequency: "monthly" },
  { path: "/briopedia", priority: 0.7, changeFrequency: "monthly" },
  { path: "/briobot", priority: 0.7, changeFrequency: "monthly" },
  { path: "/support-automation", priority: 0.7, changeFrequency: "monthly" },
  { path: "/support-knowledge", priority: 0.7, changeFrequency: "monthly" },
  { path: "/pitch-deck", priority: 0.6, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
