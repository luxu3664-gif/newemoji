import type { MetadataRoute } from "next";
import { categories } from "@/lib/emoji-data";
import { locales } from "@/lib/i18n";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://emoji-atlas.example.com";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = locales.flatMap((locale) => [
    {
      url: `${baseUrl}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1
    },
    {
      url: `${baseUrl}/${locale}/trending`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9
    },
    ...categories.map((category) => ({
      url: `${baseUrl}/${locale}/category/${category.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8
    }))
  ]);

  return routes;
}
