import { MetadataRoute } from "next";
import { PROVINCES, SITE_URL } from "@/app/lib/localities";

// Nota: Google ignora las URLs con "#" (anclas), por eso solo se listan páginas reales.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/cobertura`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...PROVINCES.map((p) => ({
      url: `${SITE_URL}/cobertura/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
