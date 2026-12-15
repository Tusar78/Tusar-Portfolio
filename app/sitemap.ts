import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://tusar.netlify.app";
  return [
    { url: base, priority: 1 },
    { url: `${base}/about`, priority: 0.8 },
    { url: `${base}/projects`, priority: 0.9 },
    { url: `${base}/contact`, priority: 0.7 },
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, priority: p.featured ? 0.8 : 0.6 })),
  ];
}
