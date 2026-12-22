import { apps } from "@/data/apps";
import Analytics from "@/components/Analytics";
import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "saybir.net — iOS Uygulamaları ve Yazılım Geliştirme",
  description: "iOS uygulama geliştirme, kullanıcı deneyimi, ürün tasarımı ve App Store yayın süreçleri.",
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>{children}<Analytics slugs={apps.filter(app => app.appStoreUrl).map(app => app.slug)} /></body>
    </html>
  );
}
