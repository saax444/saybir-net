import BrandLogo from "@/components/BrandLogo";
import Link from "next/link";
import styles from "../[slug]/app-page.module.css";

export default function Layout({children}: {children: React.ReactNode}) {
  return <div className={styles.page}>
    <nav className={styles.nav}><div className={styles.navInner}>
      <BrandLogo/><Link className={styles.back} href="/">← Saybir</Link>
    </div></nav>
    <main className={styles.main}><section className={styles.content}>
      <span className={styles.kicker}>SayTuner · iOS</span>
      {children}
      <h3>İletişim</h3>
      <p>Aziz Ahmet Saybir · <a href="mailto:hello@saybir.net?subject=SayTuner">hello@saybir.net</a></p>
      <p><Link href="/apps/saytuner/support">SayTuner Destek</Link> · <Link href="/apps/saytuner/privacy">Gizlilik Politikası</Link></p>
    </section></main>
  </div>;
}
