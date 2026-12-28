import AppBreadcrumb from "@/components/AppBreadcrumb";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {createMetadata} from "@/lib/seo";
import styles from "../../[slug]/app-page.module.css";

const sections = [
  [
    "Kapsam",
    "Sancta, Aziz Ahmet Saybir (SAYBIR) tarafından sunulan bir iOS Kutsal Kitap, dua ve tefekkür uygulamasıdır. İletişim: hello@saybir.net. Bu politika Google AdMob reklamları dahil mevcut uygulamayı açıklar."
  ],
  [
    "Karşılaştırma notları",
    "Seçtiğiniz ayetler ve kaydettiğiniz notlar cihazınızda tutulur. Bir notu paylaştığınızda metin seçtiğiniz uygulamaya iletilir. Kaydedilen karşılaştırmaları listeden silebilirsiniz."
  ],
  [
    "Cihazdaki kayıtlar",
    "Tamamlanan dua sayısı, son dua tarihi, son okunan Kutsal Kitap kitabı ve bölümü, yazı boyutu ve görünüm tercihleri cihazdaki uygulama alanında saklanır. Sancta bu kayıtları geliştiriciye göndermez ve reklam hedefleme parametresi olarak kullanmaz. Hesap veya bulut eşitleme yoktur. Cihaz yedekleri Apple tarafından ayrıca yönetilebilir."
  ],
  [
    "Reklamlar",
    "Google AdMob banner ve geçiş reklamları sunar. SDK; reklam sunumu, ölçüm ve kötüye kullanımın önlenmesi için IP adresi, IP üzerinden yaklaşık konum, cihaz veya uygulama tanımlayıcıları, reklam etkileşimleri ve tanılama/performans verilerini işleyebilir. Sancta hassas konum, kişiler, kamera veya mikrofon erişimi istemez."
  ],
  [
    "Tercihler",
    "Gereken bölgelerde reklam isteğinden önce Google izin formu gösterilir. Sunulan tercihler You → Advertising privacy choices bölümünden değiştirilebilir. İzin vermemek dua işlevlerini engellemez. Bu sürüm App Tracking Transparency izni istemez ve izinsiz IDFA erişimi yapmaz."
  ],
  [
    "Destek ve saklama",
    "E-posta gönderirseniz adresinizi ve gönderdiğiniz bilgileri destek amacıyla işleriz. Gizli dua veya itiraf ayrıntılarını göndermeyin. Yazışmalar destek ve geçerli yükümlülükler için gerektiği süre saklanır. Uygulamayı silmek yerel kayıtları kaldırır; yedekler ve Google kayıtları ilgili sağlayıcının kontrollerine ve saklama politikasına tabidir."
  ],
  [
    "Haklarınız",
    "Bulunduğunuz yere göre elimizdeki kişisel verilere erişme, düzeltme, silme, işlemeye itiraz etme, izni geri çekme veya yetkili veri koruma kurumuna başvurma haklarınız olabilir. Taleplerinizi hello@saybir.net adresine iletin. Google reklam verilerini farklı ülkelerde işleyebilir; güvenceler ve kontroller için Google gizlilik politikasına bakın."
  ],
  [
    "Çocuklar ve değişiklikler",
    "Sancta genel kitleye yöneliktir ve özellikle çocukları hedeflemez. Bir çocuğun bize kişisel bilgi gönderdiğini düşünüyorsanız silme için iletişime geçin. Politika değişiklikleri güncellenmiş tarihle burada yayımlanır."
  ]
];
export const metadata=createMetadata({title:"Sancta Gizlilik Politikası",path:"/apps/sancta/privacy",description:sections[0][1].slice(0,155)});
export default function Page(){
 return <div className={styles.page}>
      <AppBreadcrumb slug="sancta" name="Sancta" section="privacy" label="Gizlilik Politikası" /><nav className={styles.nav}><div className={styles.navInner}><BrandLogo/><Link className={styles.back} href="/apps/sancta">← Sancta</Link></div></nav>
 <main className={styles.main}><article className={styles.content}>
 <h1>Sancta Gizlilik Politikası</h1>{sections.map(([heading,body],i)=><section key={i}>{heading && <h2>{heading}</h2>}<p>{body}</p></section>)}
 <p><a href="mailto:hello@saybir.net">hello@saybir.net</a></p>
 <div className={styles.actions}><Link href="/apps/sancta/support">Destek</Link><Link href="/apps/sancta/privacy">Gizlilik</Link><Link href="/apps/sancta/terms">Kullanım koşulları</Link><a href="https://policies.google.com/privacy">Google Gizlilik Politikası</a><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple EULA</a></div>
 </article></main></div>
}
