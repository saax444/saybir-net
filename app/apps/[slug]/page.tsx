import { getGuide } from "@/data/guide";
import Image from "next/image";
import AppSchema from "@/components/AppSchema";
import { appMetadata } from "@/data/seo";
import ProductGallery from "@/components/ProductGallery";
import PageTitle from "@/components/PageTitle";
import Text from "@/components/Text";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import { PreferenceControls } from "@/components/SitePreferences";
import { apps, getApp } from "@/data/apps";
import styles from "./app-page.module.css";

export function generateStaticParams() { return apps.map((app) => ({ slug: app.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return appMetadata((await params).slug);
}

export default async function AppPage({ params }: { params: Promise<{ slug: string }> }) {
  const app = getApp((await params).slug);
  if (!app) notFound();
  const guide = getGuide(app.slug);
  return <div className={styles.page}>
    <nav className={styles.nav}><div className={styles.navInner}><BrandLogo /><PreferenceControls/><Link className={styles.back} href="/#koleksiyon"><Text>{"← Tüm uygulamalar"}</Text></Link></div></nav>
    <PageTitle title={guide?.title ?? app.name}/><main className={styles.main}>
      <AppSchema slug={app.slug} />
      <section className={styles.hero} style={{"--accent": app.accent} as React.CSSProperties}>
        {guide ? <Image className={styles.icon} src={app.image} alt={app.name} width={1024} height={1024}
          sizes="(max-width:700px) 150px, (max-width:1200px) 24vw, 290px" preload />
          : <img className={styles.icon} src={app.image} alt={app.name} />}
        <div><span className={styles.kicker}><Text>{app.category}</Text></span><h1 className={guide && styles.guideTitle}><Text>{guide?.h1 ?? app.name}</Text></h1><p><Text>{guide?.description ?? app.description}</Text></p>
          <div className={styles.meta}>{app.version && <span><Text>{"Sürüm "}</Text><Text>{app.version}</Text></span>}<span><Text>{app.status}</Text></span></div>
          <div className={styles.actions}>{app.appStoreUrl && <a href={app.appStoreUrl} target="_blank" rel="noopener noreferrer"><Text>{"App Store’da görüntüle ↗"}</Text></a>}<Link className={styles.secondary} href={`/apps/${app.slug}/support`}><Text>{"Destek"}</Text></Link><Link className={styles.secondary} href={`/apps/${app.slug}/privacy`}><Text>{"Gizlilik"}</Text></Link>{["hushloom", "retro-snake"].includes(app.slug) && <Link className={styles.secondary} href={`/apps/${app.slug}/terms`}><Text>{"Kullanım Koşulları"}</Text></Link>}{app.slug === "retro-snake" && <><Link className={styles.secondary} href="/apps/retro-snake/eula"><Text>{"EULA"}</Text></Link><Link className={styles.secondary} href="/apps/retro-snake/purchases"><Text>{"Satın Alma ve İade"}</Text></Link></>}</div>
        </div>
      </section>
      <ProductGallery slug={app.slug} name={app.name}/>
      {guide ? <section className={styles.content}>
        <h2><Text>{guide.heading}</Text></h2>
        {guide.steps.map(({label, body}, index) => {
          const Heading = index < 3 ? "h3" : "h2";
          return <section key={label}>
            <Heading><Text>{label}</Text></Heading>
            <p><Text>{body}</Text></p>
          </section>;
        })}
      </section> : <section className={styles.content}><span className={styles.kicker}><Text>{"SAYBIR / PRODUCT FILE"}</Text></span><h2><Text>{"Resmî uygulama sayfası"}</Text></h2><p><Text>{"Bu sayfa "}</Text><Text>{app.name}</Text><Text>{" için ürün bilgileri, App Store bağlantısı, destek ve gizlilik belgelerinin güncel merkezidir."}</Text></p></section>}
    </main>
  </div>;
}
