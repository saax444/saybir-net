import type { Metadata } from "next";

export const SITE_URL = "https:" + "//saybir.net";
export const SITE_NAME = "saybir.net";
export const SITE_LOCALE = "tr_TR";

type SEOOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  appStoreUrl?: string;
};

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export function createMetadata({
  title,
  description,
  path,
  image = "/icon.png",
  appStoreUrl,
}: SEOOptions): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  const appId = appStoreUrl?.match(/id([0-9]+)(?:[/?#]|$)/)?.[1];

  return {
    title,
    description,

    alternates: {
      canonical: url,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type: "website",
      images: [
        {
          url: imageUrl,
          alt: title,
        },
      ],
    },

    twitter: {
      card: "summary",
      title,
      description,
      images: [imageUrl],
    },

    ...(appId
      ? {
          itunes: {
            appId,
          },
        }
      : {}),
  };
}
