import { absoluteUrl, SITE_URL } from "@/lib/seo";
import { serializeSchema } from "@/lib/schema";

export default function AppBreadcrumb({ slug, name, section, label }: {
  slug: string;
  name: string;
  section: string;
  label: string;
}) {
  const appUrl = absoluteUrl(`/apps/${slug}`);
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: appUrl },
      { "@type": "ListItem", position: 3, name: label, item: `${appUrl}/${section}` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeSchema(data) }} />;
}
