import AppBreadcrumb from "@/components/AppBreadcrumb";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {createMetadata} from "@/lib/seo";
import styles from "../../[slug]/app-page.module.css";

const sections = [
  [
    "Sohbet ve karakterler",
    "Karakter seçerek sohbet başlatabilir veya kendi karakterini oluşturabilirsin. Sohbet geçmişi cihazında saklanır. Uygulamayı kaldırmadan önce saklamak istediklerini ayrıca kaydet. Hesap açmak zorunlu değildir. "
  ],
  [
    "Görsel ve ödül",
    "Görsel oluşturma özelliği cihazın desteklediği özelliklere bağlıdır. Profildeki görsel kredisi bölümünden isteğe bağlı reklam izleyebilirsin. Ödülü kazanırsan beş kredi eklenir. Reklam yüklenmezse bağlantını kontrol edip tekrar dene. "
  ],
  [
    "Hesabı silme",
    "Profilde hesabını aç, Hesabımı sil seçeneğini seç ve işlemi doğrula. Gerekirse aynı hesapla yeniden giriş yap. Apple abonelikleri cihazının Ayarlar bölümünden ayrı olarak yönetilir. "
  ],
  [
    "Support and feedback",
    "For help, account requests or to report an inappropriate response, email hello@saybir.net with your device model, iOS version and a brief description. Do not send passwords, login codes or private conversations. "
  ]
];
export const metadata=createMetadata({title:"Charai desteği",path:"/apps/charai/support",description:sections[0][1].slice(0,155)});
export default function Page(){
 return <div className={styles.page}>
      <AppBreadcrumb slug="charai" name="Charai" section="support" label="Destek" /><nav className={styles.nav}><div className={styles.navInner}><BrandLogo/><Link className={styles.back} href="/apps/charai">← Charai</Link></div></nav>
 <main className={styles.main}><article className={styles.content}>
 <h1>Charai desteği</h1>{sections.map(([heading,body],i)=><section key={i}>{heading && <h2>{heading}</h2>}<p>{body}</p></section>)}
 <p><a href="mailto:hello@saybir.net">hello@saybir.net</a></p>
 <div className={styles.actions}><Link href="/apps/charai/support">Destek</Link><Link href="/apps/charai/privacy">Gizlilik</Link><a href="https://policies.google.com/privacy">Google Gizlilik Politikası</a><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple EULA</a></div>
 </article></main></div>
}
