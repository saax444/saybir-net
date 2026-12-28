import type { MetadataRoute } from "next";
import { apps } from "@/data/apps";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const appPages = apps.flatMap((app) => {
    const pages = [
      { url: absoluteUrl(`/apps/${app.slug}`), priority: 0.8 },
      { url: absoluteUrl(`/apps/${app.slug}/support`), priority: 0.6 },
      { url: absoluteUrl(`/apps/${app.slug}/privacy`), priority: 0.6 },
    ];

    if (["hushloom","sancta","kesitcep"].includes(app.slug)) {
      pages.push({
        url: absoluteUrl(`/apps/${app.slug}/terms`),
        priority: 0.6,
      });
    }

    if (app.slug === "retro-snake") {
      for (const section of ["terms", "eula", "purchases"]) {
        pages.push({
          url: absoluteUrl(`/apps/retro-snake/${section}`),
          priority: 0.6,
        });
      }
    }

    return pages;
  });

  return [
    { url: absoluteUrl("/"), priority: 1 },
    ...appPages,
  ];
}
