import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({ url: `${site.url}${path}`, changeFrequency: "monthly" as const, priority });
  return [
    page("", 1), page("/produits", 0.9), page("/services", 0.7), page("/entreprise", 0.7), page("/contact", 0.6),
    ...products.map((p) => page(`/produits/${p.slug}`, 0.8)),
    page("/confidentialite", 0.3),
  ];
}
