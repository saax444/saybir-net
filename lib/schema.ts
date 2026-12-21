import { SITE_URL, SITE_NAME, absoluteUrl } from "@/lib/seo";

type AppSchemaInput = {
  slug: string;
  name: string;
  description: string;
  image: string;
  version?: string;
  appStoreUrl?: string;
};

const context = "https:" + "//schema.org";

export function websiteSchema() {
  return {
    "@context": context,
    "@type": "WebSite",
    "@id": SITE_URL + "/#website",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "tr",
  };
}

export function mobileApplicationSchema(app: AppSchemaInput) {
  const url = absoluteUrl(`/apps/${app.slug}`);

  return {
    "@context": context,
    "@type": "MobileApplication",
    "@id": url + "#application",
    name: app.name,
    description: app.description,
    url,
    image: absoluteUrl(app.image),
    operatingSystem: "iOS",
    inLanguage: "tr",
    ...(app.version ? { softwareVersion: app.version } : {}),
    ...(app.appStoreUrl
      ? { installUrl: app.appStoreUrl }
      : {}),
  };
}

export function appBreadcrumbSchema(app: AppSchemaInput) {
  return {
    "@context": context,
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: app.name,
        item: absoluteUrl(`/apps/${app.slug}`),
      },
    ],
  };
}

export function serializeSchema(data: object): string {
  return JSON.stringify(data).replaceAll(
    String.fromCharCode(60),
    String.fromCharCode(92) + "u003c"
  );
}
