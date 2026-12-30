import {
  mobileApplicationSchema,
  appBreadcrumbSchema,
  serializeSchema,
} from "@/lib/schema";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import { apps, getApp } from "@/data/apps";
import styles from "./app-page.module.css";

export function generateStaticParams() { return apps.filter(a => a.slug !== "hushloom").map((app) => ({ slug: app.slug })); }

const seoTitles: Record<string, string> = {
  "ezan-vakti": "Ezan Vakti - Namaz Vakitleri ve Kıble",
  "susadim": "Susadım - Su İçme Hatırlatıcısı",
  "carsave-ai": "CarSave AI - Araç Bakım ve Takip",
  "hilock": "HiLock - Uygulama Kilitleme",
  "oduyorum": "Ödüyorum - Gelir ve Gider Takibi",
  "yemekolay": "Yemekolay - Yemek ve Tarif Önerileri",
  "kedilik": "Kedilik - Kedi Sağlık ve Bakım Takibi",
  "usenme-yap": "Üşenme Yap - Görev ve Alışkanlık Takibi",
  "ne-secsem": "Ne Seçsem? - Film, Dizi ve Kitap Önerileri",
  "velomate": "VeloMate - Bisiklet Sürüş ve Bakım Takibi",
  "vibelens": "VibeLens - Sohbet ve İletişim Analizi",
  "melodymap": "Melody Map - Müzik Keşfi ve Önerileri",
  "history": "HiStory - Günlük Tarih Bilgileri",
  "tartarot": "TarTarot - Öykü Atölyesi ve Günlük",
  "retro-snake": "Retro Snake - Klasik Yılan Oyunu",
  "bold-block-arcade": "Bold Block Arcade - Blok Bulmaca Oyunu",
  "ref-ref-ref": "Ref!Ref!Ref! - Refleks ve Hız Oyunu",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const app = getApp((await params).slug);

  if (!app) {
    return {
      title: "Uygulama bulunamadı",
      robots: { index: false, follow: false },
    };
  }

  return createMetadata({
    title: `${seoTitles[app.slug] ?? app.name} | saybir.net`,
    description: app.description,
    path: `/apps/${app.slug}`,
    image: app.image,
    appStoreUrl: app.appStoreUrl,
  });
}

export default async function AppPage({ params }: { params: Promise<{ slug: string }> }) {
  const app = getApp((await params).slug);
  if (!app) notFound();
  return <div className={styles.page}>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeSchema(mobileApplicationSchema(app)),
      }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeSchema(appBreadcrumbSchema(app)),
      }}
    />

    <nav className={styles.nav}><div className={styles.navInner}><BrandLogo /><Link className={styles.back} href="/#uygulamalar">← Tüm uygulamalar</Link></div></nav>
    <main className={styles.main}>
      <section className={styles.hero}>
        <img className={styles.icon} src={app.image} alt={`${app.name} ikonu`} />
        <div><span className={styles.kicker}>{app.category}</span><h1>{app.name}</h1><p>{app.description}</p>
          <div className={styles.meta}><span>{app.status}</span>{app.pendingVersion && <span>{app.slug === "hilock" ? "iOS " : ""}{app.pendingVersion} {app.slug === "carsave-ai" ? "onaylandı, yayına hazırlanıyor" : "inceleme bekliyor"}</span>}{app.version && <span>{app.slug === "hilock" ? "iOS " + app.version + " · macOS 1.1.1" : "Sürüm " + app.version}</span>}<span>{app.slug === "hilock" ? "iPhone, iPad ve Mac" : app.slug === "notun-var" ? "iPhone ve Apple Watch" : ["filiz", "hushloom", "retro-snake", "tartarot"].includes(app.slug) ? "iPhone" : "iPhone ve iPad"}</span></div>
          <div className={styles.actions}>
            {app.slug === "notun-var" && <a className={styles.secondary} href="https://notunvar.saybir.net/">Notun Var sitesi ↗</a>}
            {app.slug === "history" && <a className={styles.secondary} href="https://saax444.github.io/history-site/">HiStory sitesi ↗</a>}
            {app.appStoreUrl && <a href={app.appStoreUrl} target="_blank" rel="noopener noreferrer">App Store’da görüntüle ↗</a>}<Link className={styles.secondary} href={`/apps/${app.slug}/support`}>Destek</Link><Link className={styles.secondary} href={`/apps/${app.slug}/privacy`}>Gizlilik</Link>{["filiz","kedilik","hilock","carsave-ai"].includes(app.slug) && <a className={styles.secondary} href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer" target="_blank">Apple Standart Lisans Sözleşmesi ↗</a>}{["dreamora", "hushloom", "sancta", "retro-snake"].includes(app.slug) && <Link className={styles.secondary} href={`/apps/${app.slug}/terms`}>Kullanım Koşulları</Link>}{app.slug === "retro-snake" && <><Link className={styles.secondary} href="/apps/retro-snake/eula">EULA</Link><Link className={styles.secondary} href="/apps/retro-snake/purchases">Satın Alma ve İade</Link></>}</div>
        </div>
      </section>
      <section className={styles.content}>{app.slug === "filiz" ? <><h2>Çiçeklerinizin bakımını takip edin</h2>
      <p>Türkçe veya bilimsel adla arama yapın. Görselli katalogdan birden fazla çiçek seçin ve her biri için sulama aralığını belirleyin.</p>
      <p>Toprağı kontrol edin, sulamayı kaydedin veya bir gün erteleyin. Bakım önerileri ve günlük hatırlatmalar çevrimdışı çalışır.</p>
      <p>Ücretsiz sürüm reklam içerir ve üç çiçeğe kadar takip sunar. Filiz Pro aylık abonelikle sınırsız çiçek ve reklamsız kullanım sağlar. Yerel fiyat satın almadan önce App Store’da gösterilir.</p>
      <p>iPhone sürümü Apple incelemesi için gönderildi.</p></> : app.slug === "notun-var" ? <><h2>Birlikte hatırlayın</h2>
      <p>Alışveriş listenize tek seferlik bir not ekleyin veya her akşam 19.00 için çöp hatırlatması kurun. Bugünkü işi işaretlediğinizde yarının hatırlatması korunur.</p>
      <p>Sayfanıza ID ile davet gönderin. Ücretsiz sayfalar sahibiyle birlikte 3, Pro sayfalar 20 kişiliktir. Ana ekran widget’ından veya Apple Watch’tan görevleri işaretleyebilirsiniz.</p>
      <p>Apple incelemesi için gönderildi.</p></> : app.slug === "dreamora" ? <><h2>Rüyalarında hangi temalar tekrarlanıyor?</h2><p>Uyandığında aklında kalanları yaz, duygunu seç ve etiketlerini ekle. İzler ekranında hangi duyguların ve etiketlerin tekrarlandığını gör.</p><p>iOS 18.2 ve üzeri iPhone’larda ücretsiz. Desteklenen cihazlarda Apple Intelligence ile Image Playground üzerinden görsel oluşturabilirsin. Diğer cihazlarda metnine göre yıldızlı bir kapak çizilir.</p></> : app.slug === "sancta" ? <><h2>İki metinde aynı izi sürün</h2><p>Bible bölümünden Parallel reading desk’i açın. Crossing water ile Çıkış 14 ve Matta 14’ü birlikte okuyun. İki sütunda da aynı sözcüğü arayabilir, ayetlere dokunarak kaynaklarıyla birlikte notunuza ekleyebilirsiniz.</p><p>Douay–Rheims 1899 metninin 73 kitabı çevrimdışı okunabilir. Kaydettiğiniz karşılaştırmaları yeniden açabilir ve paylaşabilirsiniz.</p></> : app.slug === "tartarot" ? <><h2>Bir nesne, iki ayrı son</h2><p>Defter içerisinde Öykü atölyesi’ni açın. Kahramanınızın sakladığı nesneyi yazın. İlk yolda onu bir yabancıya verin, ikincisinde saklayın. Her kararın sonuçlarını kendiniz yazıp iki metni birlikte arşivleyin.</p></> : app.slug === "saytuner" ? <><h2>İlk telinizi akort edin</h2><p>Çalgınızı ve düzeninizi seçin. Dinlemeyi başlatın, diğer telleri susturun ve tek tele vurun. İbreyi takip ederek küçük ayarlamalar yapın.</p></> : app.slug === "charai" ? <><h2>Karakterinizi oluşturun</h2><p>Karakterin özelliklerini ve konuşma tarzını belirleyin. Desteklenen cihazlarda Apple Intelligence kullanılabilir. Cihazdaki model hazır değilse yerel yanıt motoru devreye girer.</p></> : <><h2>Resmî uygulama sayfası</h2><p>Bu sayfa {app.name} için ürün bilgileri, App Store bağlantısı, destek ve gizlilik belgelerinin güncel merkezidir.</p></>}</section>
    </main>
  </div>;
}
