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
  description: "Aziz Ahmet Saybir’in geliştirdiği iPhone ve iPad uygulamalarını, mobil oyunları ve yazılım projelerini keşfedin.",
  path: "/",
  image: "/icon.png",
});

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeSchema({
            ...websiteSchema(),
            publisher: {
              "@type": "Person",
              "@id": "https://saybir.net/#developer",
              name: "Aziz Ahmet Saybir",
              url: "https://saybir.net/",
              sameAs: [
                "https://apps.apple.com/tr/developer/aziz-ahmet-saybir/id6788466053",
                "https://www.linkedin.com/in/azizahmetsaybir/",
              ],
            },
          }),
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
      <p className="container">
        <a href="https://apps.apple.com/tr/developer/aziz-ahmet-saybir/id6788466053">
          Aziz Ahmet Saybir’in App Store’daki uygulamaları
        </a>
      </p>
      <Footer />
    </>
  );
}
