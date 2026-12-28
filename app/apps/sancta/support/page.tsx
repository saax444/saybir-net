import AppBreadcrumb from "@/components/AppBreadcrumb";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {createMetadata} from "@/lib/seo";
import styles from "../../[slug]/app-page.module.css";

const sections = [
  [
    "Paralel okuma",
    "Bible sekmesinde Parallel reading desk’i açın. İki bölüm seçin, ayetlere dokunun ve Save comparison ile notu kaydedin. Arama sonuç vermiyorsa İngilizce bir sözcük deneyin veya aramayı temizleyin."
  ],
  [
    "İletişim",
    "iOS sürümü, Sancta sürümü ve sorunu oluşturan adımlarla hello@saybir.net adresine yazabilirsiniz. Gizli manevi veya kişisel bilgilerinizi göndermeyin."
  ],
  [
    "Mevcut durum",
    "Sancta yayın hazırlığı aşamasındadır. Henüz herkese açık App Store indirme bağlantısı yoktur. Dua ilerlemesi ve son okunan bölüm cihazda saklanır. Kutsal Kitap, kamu malı İngilizce Douay–Rheims 1899 metnini çevrimdışı sunar; metin kaynağı eBible.org’dur."
  ]
];
export const metadata=createMetadata({title:"Sancta Destek",path:"/apps/sancta/support",description:sections[0][1].slice(0,155)});
export default function Page(){
 return <div className={styles.page}>
      <AppBreadcrumb slug="sancta" name="Sancta" section="support" label="Destek" /><nav className={styles.nav}><div className={styles.navInner}><BrandLogo/><Link className={styles.back} href="/apps/sancta">← Sancta</Link></div></nav>
 <main className={styles.main}><article className={styles.content}>
 <h1>Sancta Destek</h1>{sections.map(([heading,body],i)=><section key={i}>{heading && <h2>{heading}</h2>}<p>{body}</p></section>)}
 <p><a href="mailto:hello@saybir.net">hello@saybir.net</a></p>
 <div className={styles.actions}><Link href="/apps/sancta/support">Destek</Link><Link href="/apps/sancta/privacy">Gizlilik</Link><Link href="/apps/sancta/terms">Kullanım koşulları</Link><a href="https://policies.google.com/privacy">Google Gizlilik Politikası</a><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple EULA</a></div>
 </article></main></div>
}
