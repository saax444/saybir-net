import AppBreadcrumb from "@/components/AppBreadcrumb";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {createMetadata} from "@/lib/seo";
import styles from "../../[slug]/app-page.module.css";

const sections = [
  [
    "Hizmet",
    "Sancta, 73 kitaplık İngilizce Douay–Rheims 1899 Kutsal Kitap metnini çevrimdışı okuma, kişisel dua metinleri ve tefekkür rehberleri sunar. Bu sürümde günlük litürjik takvim, hesap, satın alma veya abonelik bulunmaz."
  ],
  [
    "Kullanım ve içerik",
    "Uygulamayı hukuka uygun kullanın ve fikrî mülkiyet haklarına saygı gösterin. Kutsal Kitap metni, eBible.org üzerinden edinilen kamu malı Douay–Rheims 1899 İngilizce baskısıdır; kaynak bilgisi uygulamada yer alır. Özgün dua metinleri resmî litürjik metin değildir; cemaat, din görevlisi, sakrament veya pastoral rehberliğin yerini almaz. Belirli bir manevi sonuç taahhüt edilmez."
  ],
  [
    "Reklamlar ve dış hizmetler",
    "Uygulama Google AdMob reklamları gösterebilir. Reklamlar tavsiye veya onay anlamına gelmez. Dış sitelerin kendi şartları ve gizlilik politikaları vardır. Bu sürümde satın alma veya abonelik sunulmaz. Gelecekteki ücretli özelliklerin fiyatları ve koşulları satın alma öncesinde gösterilmelidir."
  ],
  [
    "Erişilebilirlik ve sorumluluk",
    "Özellikler değişebilir; kesintisiz veya hatasız çalışma garanti edilmez. İlerleme kayıtlarınız önemliyse ayrıca kayıt tutun. Bu şartlar kanunen kaldırılamayan sorumlulukları veya tüketici haklarını ortadan kaldırmaz."
  ],
  [
    "Lisans ve iletişim",
    "App Store dağıtımında, mağazada özel bir lisans sunulmadıkça Apple Standart EULA geçerlidir. Bu hizmet şartları zorunlu hakların yerine geçmez. Kullanımı sonlandırmak için uygulamayı kullanmayı bırakıp silebilirsiniz. Sorular: hello@saybir.net."
  ]
];
export const metadata=createMetadata({title:"Sancta Kullanım Şartları",path:"/apps/sancta/terms",description:sections[0][1].slice(0,155)});
export default function Page(){
 return <div className={styles.page}>
      <AppBreadcrumb slug="sancta" name="Sancta" section="terms" label="Kullanım Koşulları" /><nav className={styles.nav}><div className={styles.navInner}><BrandLogo/><Link className={styles.back} href="/apps/sancta">← Sancta</Link></div></nav>
 <main className={styles.main}><article className={styles.content}>
 <h1>Sancta Kullanım Şartları</h1>{sections.map(([heading,body],i)=><section key={i}>{heading && <h2>{heading}</h2>}<p>{body}</p></section>)}
 <p><a href="mailto:hello@saybir.net">hello@saybir.net</a></p>
 <div className={styles.actions}><Link href="/apps/sancta/support">Destek</Link><Link href="/apps/sancta/privacy">Gizlilik</Link><Link href="/apps/sancta/terms">Kullanım koşulları</Link><a href="https://policies.google.com/privacy">Google Gizlilik Politikası</a><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple EULA</a></div>
 </article></main></div>
}
