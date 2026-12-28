import { getApp } from "@/data/apps";
import { mobileApplicationSchema, appBreadcrumbSchema, serializeSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import styles from "../[slug]/app-page.module.css";



export default function HushloomPage() {
  const app = getApp("hushloom");
  return (
    <div className={styles.page}>
      {app && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeSchema([mobileApplicationSchema(app), appBreadcrumbSchema(app)]),
          }}
        />
      )}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <BrandLogo />
          <Link className={styles.back} href="/#uygulamalar">← Tüm uygulamalar</Link>
        </div>
      </nav>

      <main className={styles.main}>
        <section className={styles.hero}>
          <img className={styles.icon} src="/apps/hushloom.png" alt="Hushloom uygulama ikonu" />
          <div>
            <span className={styles.kicker}>Sağlık ve Fitness</span>
            <h1>Hushloom</h1>
            <p>
              Yağmur, şömine, rüzgâr, fırtına, orman, okyanus ve diğer gerçek ortam seslerini
              katmanlayarak uyku, dinlenme ve odaklanma için kendi ambiyansınızı oluşturun.
            </p>
            <div className={styles.meta}>
              <span>Sürüm 1.2 · İncelemede</span>
              <span>iPhone</span>
              <span>Free + Premium</span>
            </div>
            <div className={styles.actions}>
              <Link className={styles.secondary} href="/apps/hushloom/support">Destek</Link>
              <Link className={styles.secondary} href="/apps/hushloom/privacy">Gizlilik</Link>
              <Link className={styles.secondary} href="/apps/hushloom/terms">Kullanım Koşulları</Link>
            </div>
          </div>
        </section>

        <section className={styles.content}>
          <h2>Ses yolculuğunuzu çizin</h2><p>Sound Lab bölümünde iki ses seçin. Beş kaydırıcıyla başlangıçtan bitişe kadar hangi sesin öne çıkacağını belirleyin. Eğriyi ters çevirip dinleyin veya farklı geçişleri isim vererek kaydedin.</p>
          <p>
            Hushloom, farklı ses temalarını keşfetmenize, ortam kayıtlarını aynı anda
            çalmanıza, her katmanın ses seviyesini ayrı ayrı ayarlamanıza ve bir zamanlayıcıyla ambiyanslar oluşturmanıza
            yardımcı olur. Ücretsiz sürümde aynı anda en fazla üç ses ve en fazla bir saatlik
            oturum kullanılabilir. Premium sürüm reklamsız kullanım, daha fazla katman ve 24 saate
            kadar zamanlayıcı sunar.
          </p>
          <h3>İletişim</h3>
          <p>
            Hushloom ile ilgili destek ve gizlilik talepleri için{" "}
            <a href="mailto:hello@saybir.net?subject=Hushloom%20Destek">hello@saybir.net</a>
            {" "}adresini kullanabilirsiniz.
          </p>
        </section>
      </main>
    </div>
  );
}

export const metadata: Metadata = createMetadata({
  title: "Hushloom - Uyku ve Rahatlama Sesleri | saybir.net",
  description: "Yağmur, ateş, rüzgâr, fırtına ve orman sesleriyle kişisel uyku ve odak ortamları oluşturun.",
  path: "/apps/hushloom",
  image: "/apps/hushloom.png",
});
