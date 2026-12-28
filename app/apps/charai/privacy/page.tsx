import AppBreadcrumb from "@/components/AppBreadcrumb";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {createMetadata} from "@/lib/seo";
import styles from "../../[slug]/app-page.module.css";

const sections = [
  [
    "",
    "Aziz Ahmet Saybir tarafından sunulan Charai uygulamasında kişisel verilerin nasıl kullanıldığı aşağıda açıklanmıştır. "
  ],
  [
    "Sohbetler ve cihaz",
    "Karakterler, sohbet geçmişi, karakter hafızası, uygulama tercihleri ve kredi bakiyesi cihazında saklanır. Cihaz yedekleme ayarların bu verileri etkileyebilir. Desteklenen cihazlarda Apple’ın sistem modelleri ve görsel oluşturma araçları kullanılabilir. Sohbetlere özel veya hassas bilgiler ekleme. "
  ],
  [
    "İsteğe bağlı hesap",
    "Giriş için Apple, Google ve Firebase Authentication kullanılır. Giriş sağlayıcına göre ad, e-posta adresi, kullanıcı kimliği ve güvenlik amaçlı teknik bilgiler işlenebilir. Hesap kimlik bilgileri oturum yönetimi ve hesabını korumak için kullanılır. Parolanı Charai ile paylaşma. "
  ],
  [
    "Reklam ve satın alma",
    "Ödüller ekranında Google AdMob ve Google’ın izin yönetimi hizmeti kullanılır. Reklam sunumu, ölçümü ve sahtekârlığın önlenmesi için IP adresi, yaklaşık konum, cihaz tanımlayıcıları, reklam etkileşimleri ve tanılama bilgileri işlenebilir. Geçerli olduğu yerlerde reklam tercihlerini Ödüller bölümünden yönetebilirsin. Satın alma sunulduğunda ödemeyi Apple işler. Uygulama erişim hakkını StoreKit ile doğrular. "
  ],
  [
    "Saklama ve silme",
    "Sohbetlerini uygulamada silebilirsin. Hesabını silmek için Profil bölümünden hesabını açıp Hesabımı sil seçeneğini doğrula. Bu işlem oturum hesabını ve bu cihazdaki uygulama içi sohbetleri, karakterlerini ve hafızayı siler. Başka cihazlardaki yerel kayıtlar ve Apple abonelikleri ayrı yönetilir. Yerel tercih ve kredi verilerini kaldırmak için uygulamayı silebilirsin. Hizmet sağlayıcılar güvenlik ve yasal gereklilikler kapsamında kayıt tutabilir. "
  ],
  [
    "İletişim ve talepler",
    "Bilgi, düzeltme ve silme talepleri için hello@saybir.net. Destek için ilettiğin bilgileri talebini yanıtlamak amacıyla kullanırız. Google ve Apple gizlilik açıklamalarını inceleyebilirsin. "
  ]
];
export const metadata=createMetadata({title:"Charai gizlilik politikası",path:"/apps/charai/privacy",description:sections[0][1].slice(0,155)});
export default function Page(){
 return <div className={styles.page}>
      <AppBreadcrumb slug="charai" name="Charai" section="privacy" label="Gizlilik Politikası" /><nav className={styles.nav}><div className={styles.navInner}><BrandLogo/><Link className={styles.back} href="/apps/charai">← Charai</Link></div></nav>
 <main className={styles.main}><article className={styles.content}>
 <h1>Charai gizlilik politikası</h1>{sections.map(([heading,body],i)=><section key={i}>{heading && <h2>{heading}</h2>}<p>{body}</p></section>)}
 <p><a href="mailto:hello@saybir.net">hello@saybir.net</a></p>
 <div className={styles.actions}><Link href="/apps/charai/support">Destek</Link><Link href="/apps/charai/privacy">Gizlilik</Link><a href="https://policies.google.com/privacy">Google Gizlilik Politikası</a><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple EULA</a></div>
 </article></main></div>
}
