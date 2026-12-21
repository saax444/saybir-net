import { websiteSchema, serializeSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Applications from "@/components/Applications";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = createMetadata({
  title: "saybir.net — iOS Uygulamaları ve Yazılım Geliştirme",
  description: "Saybir.net tarafından geliştirilen iPhone ve iPad uygulamalarını, mobil oyunları ve yazılım projelerini keşfedin.",
  path: "/",
  image: "/icon.png",
});

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeSchema(websiteSchema()),
        }}
      />
      <Header />
      <main>
        <Hero />
        <Applications />
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
