import type { MetadataRoute } from "next";
import { routes, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.siteUrl) {
    console.warn(
      "Set NEXT_PUBLIC_SITE_URL or a Vercel deployment URL to populate sitemap.xml.",
    );
    return [];
  }

  return routes.map(({ href }) => ({
    url: `${site.siteUrl}${href}`,
    lastModified: new Date(),
    changeFrequency: href === "/" ? "weekly" : "monthly",
    priority: href === "/" ? 1 : 0.7,
  }));
}
