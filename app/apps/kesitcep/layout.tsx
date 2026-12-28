import BrandLogo from "@/components/BrandLogo";
import Link from "next/link";
import styles from "../[slug]/app-page.module.css";

export default function Layout({children}: {children: React.ReactNode}) {
  return <div className={styles.page}>
    <nav className={styles.nav}><div className={styles.navInner}>
      <BrandLogo/><Link className={styles.back} href="/">← Saybir</Link>
    </div></nav>
    <main className={styles.main}><section className={styles.content}>
      <span className={styles.kicker}>KesitCep · iOS</span>
      {children}
      <h3>İletişim</h3>
      <p>Aziz Ahmet Saybir · <a href="mailto:hello@saybir.net?subject=KesitCep">hello@saybir.net</a></p>
      <p><Link href="/apps/kesitcep/support">KesitCep Destek</Link> · <Link href="/apps/kesitcep/privacy">Gizlilik Politikası</Link></p>
    </section></main>
  </div>;
}
