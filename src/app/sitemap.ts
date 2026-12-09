import type { MetadataRoute } from "next";
import { categories, products } from "@/data/products";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "weekly", priority: 1 },
    {
      url: `${base}/products`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const productRoutes = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const collectionRoutes = categories.map((c) => ({
    url: `${base}/collections/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...collectionRoutes, ...productRoutes];
}