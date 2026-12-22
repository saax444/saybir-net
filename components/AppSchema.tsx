import { getGuide } from "@/data/guide";
import { getApp } from "@/data/apps";
import { siteUrl } from "@/data/seo";

export default function AppSchema({ slug }: { slug: string }) {
  const app = getApp(slug);
  if (!app) return null;
  const url = new URL("/apps/" + slug, siteUrl).href;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MobileApplication",
        "@id": url + "#application",
        name: app.name,
        description: getGuide(slug)?.description ?? app.description,
        url,
        image: new URL(app.image, siteUrl).href,
        operatingSystem: slug === "hilock" ? "iOS, iPadOS, macOS" : slug === "velomate" ? "iOS, iPadOS, watchOS" : ["ezan-vakti", "history", "oduyorum", "yemekolay", "usenme-yap", "kedilik", "susadim"].includes(slug) ? "iOS, iPadOS" : "iOS",
        softwareVersion: app.version,
        installUrl: app.appStoreUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteUrl },
          { "@type": "ListItem", position: 2, name: app.name, item: url },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
