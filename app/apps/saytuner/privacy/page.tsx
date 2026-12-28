import AppBreadcrumb from "@/components/AppBreadcrumb";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title:"SayTuner Gizlilik Politikası | Saybir", path:"/apps/saytuner/privacy",
  description:"SayTuner’da mikrofon, cihaz ayarları, reklamlar, satın alımlar ve gizlilik tercihleri."
});

export default function Privacy(){
  return <>
      <AppBreadcrumb slug="saytuner" name="SayTuner" section="privacy" label="Gizlilik Politikası" />
    <h1>SayTuner Gizlilik Politikası</h1>
    <p>Son güncelleme 24 Aralık 2026</p>
    <p>Bu politika, Aziz Ahmet Saybir tarafından sunulan SayTuner iOS uygulamasını kapsar. SayTuner hesabı açmadan akort yapabilirsiniz.</p>
    <h3>Mikrofon ve ses</h3>
    <p>SayTuner, izin verdiğinizde telin frekansını ölçmek için mikrofonu kullanır. Ses örnekleri anlık olarak cihazda işlenir. Uygulama sesi kaydetmez, sunucuya göndermez ve reklam sağlayıcısıyla paylaşmaz. Mikrofon iznini iPhone’un Ayarlar → Gizlilik ve Güvenlik → Mikrofon bölümünden kaldırabilirsiniz.</p>
    <h3>Cihazda tutulan tercihler</h3>
    <p>Çalgı düzeni, La frekansı, transpoze, referans notası ve çalma süresi gibi tercihler cihazınızda saklanır. Uygulamayı silerek yerel ayarlarını kaldırabilirsiniz.</p>
    <h3>Reklamlar ve izinler</h3>
    <p>Ücretsiz sürümde Google AdMob reklam gösterir. Google User Messaging Platform, bölgeye göre gerekli izin seçeneklerini sunar. Bu hizmetler IP adresinden tahmin edilen yaklaşık konum, cihaz tanımlayıcıları, reklam gösterimleri ve etkileşimleri, uygulama kullanımı, çökme, performans ve diğer tanılama verilerini işleyebilir. SayTuner hassas konum izni istemez.</p>
    <p>Google bu verileri reklam sunma, ölçüm, izin yönetimi, analiz, hizmet güvenliği ve sorun giderme amacıyla işleyebilir. Bazı veriler cihazınızla ilişkilendirilebilir. İşleme ve saklama koşulları için <a href="https://policies.google.com/technologies/partner-sites?hl=tr">Google’ın iş ortağı hizmetleri açıklamasını</a> ve <a href="https://policies.google.com/privacy?hl=tr">Google Gizlilik Politikası’nı</a> inceleyebilirsiniz.</p>
    <p>Bölgenizde sunuluyorsa SayTuner ayarlarındaki “Reklam gizliliği” seçeneğinden tercihlerinizi değiştirebilirsiniz. Pro etkin olduğunda uygulama reklam göstermez.</p>
    <h3>Satın alımlar</h3>
    <p>Ödemeyi Apple işler. SayTuner, Pro erişimini doğrulamak ve geri yüklemek için Apple StoreKit üzerinden satın alma durumunu kontrol eder. Ödeme kartı bilgilerinizi almayız. Satın alma geçmişiniz Apple hesabınızla yönetilir. <a href="https://www.apple.com/legal/privacy/tr/">Apple Gizlilik Politikası</a></p>
    <h3>Destek ve veri talepleri</h3>
    <p>E-posta gönderirseniz adresinizi ve paylaştığınız bilgileri talebinizi yanıtlamak için kullanırız. Yazışmaları destek süreci ve varsa yasal saklama yükümlülükleri için gereken süreyle saklarız. Erişim, düzeltme veya silme taleplerinizi aşağıdaki adrese iletebilirsiniz.</p>
    <p>Politika değişikliklerini bu sayfada güncelleme tarihiyle birlikte yayımlarız.</p>
  </>;
}
