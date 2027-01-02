import AppBreadcrumb from "@/components/AppBreadcrumb";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import { getApp } from "@/data/apps";
import styles from "../app-page.module.css";

type SupportConfig = { intro: string; topics: string[] };

const supportBySlug: Record<string, SupportConfig> = {
  filiz: {intro:"1.1 sürümünde katalog görsellerini internet bağlantısı olmadan da açabilirsiniz. Çiçek ekle düğmesine dokunun ve katalogdan çiçeklerinizi seçin. Çiçek adına dokunarak sulama günlerini düzenleyebilirsiniz.",topics:["Ücretsiz sürümde üç çiçek eklenebilir. Pro üyeliği sona erince kayıtlar korunur. Üç veya daha fazla kayıt varsa yeni çiçek eklemek için önce sayıyı azaltın veya üyeliğinizi yenileyin.","Günlük hatırlatmayı zil simgesinden açın ve iPhone ayarlarında Filiz bildirimlerine izin verin.","Filiz Pro ekranından satın alımları geri yükleyebilirsiniz. Aboneliğinizi Apple hesabınızdan yönetebilirsiniz."]},
  "notun-var": {
    intro: "Kişiler bölümünde arkadaşınızın ID’sini girerek davet gönderin. Tek bir görevi paylaşmak için notun içinden davet edin. Destek talebinize kurtarma kodunuzu veya özel notlarınızı eklemeyin.",
    topics: ["Notun yanındaki bayrak ile şikâyet nedenini seçin. Kişiler bölümünde daveti veya üyeyi engelleyebilir, Engellenenler listesinden engeli kaldırabilirsiniz.", "Davet ulaşmadığında alıcının ID’sini ve bekleyen davetlerini kontrol edin.", "Alarm için iOS bildirim izinlerini ve Odak ayarlarını kontrol edin.", "Tekrarlanan görevlerde tik yalnızca ilgili gün için geçerlidir.", "Hesabı silmek için Kişiler bölümünden Hesap ve Pro’yu açın. Aboneliğinizi ayrıca Apple hesabınızdan yönetin."],
  },
  "hushloom": {
    intro: "Hushloom için ses oynatma, reklam izni, Premium abonelik, satın alımları geri yükleme ve gizlilik desteği bu sayfa üzerinden sağlanır.",
    topics: ["Sesler ve ses katmanları", "Temalar ve favoriler", "Zamanlanmış oturumlar", "Reklam ve gizlilik seçenekleri", "Premium abonelik", "Satın alımları geri yükleme"],
  },
  "ne-secsem": {
    intro: "Ne Seçsem? için teknik destek, kullanım soruları ve geri bildirimler bu sayfa üzerinden yönetilir.",
    topics: [
      "Film, dizi ve kitap önerileri",
      "Ruh hâli ve filtreler",
      "Favoriler / İzledim / Okudum",
      "Ödüllü reklam",
      "Premium ve satın alma geri yükleme",
      "Günlük öneri bildirimleri",
        ],
  },
  "yemekolay": {
    intro: "Yemekolay için teknik destek, kullanım soruları ve geri bildirimler bu sayfa üzerinden yönetilir.",
    topics: [
      "Malzemeye göre tarif",
      "Bugün ne pişirsem / ne sipariş etsem",
      "Tarif sonuçları",
      "Ödüllü kullanım hakkı",
      "Premium ve satın alma geri yükleme",
      "Bildirimler",
        ],
  },
  "carsave-ai": {
    intro: "CarSave AI için teknik destek, kullanım soruları ve geri bildirimler bu sayfa üzerinden yönetilir.",
    topics: [
      "1.1.1 sürümünden itibaren yinelenen bakım uyarısı görürseniz aracı, günü, kilometreyi, işlemi ve durumunu kontrol edin. Yalnızca ikinci kayıt gerekiyorsa onaylayın.",
      "Araç ekleme ve düzenleme",
      "Yakıt/şarj kayıtları",
      "Bakım, servis ve masraflar",
      "Konum ve harita",
      "Hatırlatmalar",
      "Hesap ve giriş",
      "Premium / reklamlar",
        ],
  },
  "hilock": {
    intro: "HiLock için teknik destek, kullanım soruları ve geri bildirimler bu sayfa üzerinden yönetilir.",
    topics: [
      "Family Controls ve Screen Time izni",
      "Uygulama koruma",
      "PIN ve Face ID",
      "Managed Settings",
      "macOS izinleri",
      "Reklamlar",
        ],
  },
  "oduyorum": {
    intro: "1.0.6 sürümünde zil simgesinden bekleyen ödemeleri açabilirsiniz. Ana ekranda bir işleme dokunarak kaydı düzenleyebilir, Tümünü Gör ile işlem listesine geçebilirsiniz.",
    topics: [
      "Gelir/gider kayıtları",
      "Fatura ve abonelikler",
      "Hatırlatmalar",
      "Veri silme",
      "Reklamlar",
        ],
  },
  "susadim": {
    intro: "Yanlış miktar eklediyseniz ana ekranda “Son kaydı geri al” düğmesine dokunun. İstatistiklerde haftalık karşılaştırmayı görmek için önceki haftaya ait kayıt gerekir.",
    topics: [
      "Su tüketimi ve hedef",
      "Hatırlatmalar",
      "Apple Health izinleri",
      "Premium",
      "Satın alma geri yükleme",
      "Reklamlar",
        ],
  },
  "ezan-vakti": {
    intro: "Şehirlerim ekranından birden fazla şehrin namaz vakitlerini takip edebilirsiniz. Şehir eklemek mevcut konumunuzu veya bildirim ayarlarınızı değiştirmez.",
    topics: [
      "Namaz vakitleri",
      "Konum/şehir",
      "Kıble",
      "Bildirimler",
      "Yakındaki camiler",
      "Hicri takvim",
      "Ramazan/imsakiye",
      "Ayet ve hadis",
        ],
  },
  "melodymap": {
    intro: "Şarkı önermek için Apple Music katalog iznini kontrol edin. Erişim vermeden devam ederseniz katalog araması kullanılamaz.",
    topics: [
      "Müzik içeriklerinin yüklenmesi",
      "Harici müzik hizmeti bağlantıları",
      "Favoriler ve tercihler",
      "Yetkilendirme",
      "Ağ bağlantısı",
        ],
  },
  "history": {
    intro: "Keşfet’te bir konu yazıp Ara’ya dokunun. Günün hikâyesi ücretsiz açılır. Quiz’de bir yanıt seçerek açıklamayı okuyabilirsiniz.",
    topics: [
      "Günlük bilgiler",
      "İlgi alanları",
      "Ülke/dil seçimi",
      "Ödüllü reklam",
      "Premium",
      "Bildirimler",
        ],
  },
  "velomate": {
    intro: "Sürüşünüzün haritada görünmesi için konum iznini kontrol edin. Apple Sağlık iznini iPhone ayarlarından ayrıca yönetebilirsiniz.",
    topics: [
      "Temel uygulama özellikleri",
      "Cihaz izinleri",
      "Bildirimler",
      "Ağ bağlantısı",
      "Reklam/gizlilik seçenekleri",
        ],
  },
  "tartarot": {
    intro: "Öyküyü arşivlemek için açılışı, her iki yolu ve iki sonu doldurun. Taslağınız cihazınızda saklanır. TarTarot için teknik destek, kullanım soruları ve geri bildirimler bu sayfa üzerinden yönetilir.",
    topics: [
      "Günlük tarot",
      "Üç kart açılımı",
      "Evet/Hayır",
      "Kart yorumları",
      "Premium",
      "Bildirimler",
        ],
  },
  "vibelens": {
    intro: "Karşılıklı mesajların okunabildiği bir ekran görüntüsü seçin. Sohbet doğrulanamazsa analiz hakkınız geri verilir. Başka görsel seç ile tekrar deneyebilirsiniz.",
    topics: [
      "Analiz özellikleri",
      "Kullanıcı girdileri",
      "Yerel geçmiş/tercihler",
      "Premium",
      "Harici hizmet bağlantısı",
        ],
  },
  "ref-ref-ref": {
    intro: "Ref!Ref!Ref! için teknik destek, kullanım soruları ve geri bildirimler bu sayfa üzerinden yönetilir.",
    topics: [
      "Oyun kontrolleri",
      "Skor ve ilerleme",
      "Tema/şehir kilitleri",
      "Reklamlar",
      "Reklam kaldırma satın alması",
      "Ses ve haptik",
        ],
  },
  "bold-block-arcade": {
    intro: "Bold Block Arcade için teknik destek, kullanım soruları ve geri bildirimler bu sayfa üzerinden yönetilir.",
    topics: [
      "Oyun kontrolleri",
      "Skor/ilerleme",
      "Performans",
      "Reklamlar",
      "Uygulama içi satın almalar",
        ],
  },
  "usenme-yap": {
    intro: "Üşenme Yap için teknik destek, kullanım soruları ve geri bildirimler bu sayfa üzerinden yönetilir.",
    topics: [
      "Görevlar ve alışkanlıklar",
      "Bildirimler",
      "Google/Firebase giriş",
      "Premium",
      "Satın alma geri yükleme",
      "Reklamlar",
        ],
  },
  "kedilik": {
    intro: "Kedilik için teknik destek, kullanım soruları ve geri bildirimler bu sayfa üzerinden yönetilir.",
    topics: [
      "1.1.5 sürümünden itibaren profil değişikliklerini korumak için düzenlemeye dönüp kaydedin. Fotoğraf okunamazsa başka bir görsel seçin.",
      "Uygulama içerikleri",
      "Favoriler ve tercihler",
      "Cihaz izinleri",
      "Bildirimler",
      "Reklamlar",
        ],
  },
};


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const app = getApp((await params).slug);

  if (!app) {
    return {
      title: "Sayfa bulunamadı",
      robots: { index: false, follow: false },
    };
  }

  return createMetadata({
    title: `${app.name} Destek | saybir.net`,
    description: `${app.name} uygulaması için teknik destek, kullanım soruları, sorun giderme ve iletişim bilgileri.`,
    path: `/apps/${app.slug}/support`,
    image: app.image,
  });
}

export function generateStaticParams() { return [{ slug: "notun-var" }]; }

export default async function SupportPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const app = getApp((await params).slug);
  if (!app) notFound();

  const config = supportBySlug[app.slug] ?? {
    intro: `${app.name} için teknik destek ve geri bildirim.`,
    topics: ["Teknik sorunlar", "Uygulama özellikleri", "Geri bildirim"],
  };

  return (
    <div className={styles.page}>
      <AppBreadcrumb slug={app.slug} name={app.name} section="support" label="Destek" />
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <BrandLogo />
          <Link className={styles.back} href={`/apps/${app.slug}`}>← {app.name}</Link>
        </div>
      </nav>

      <main className={styles.main}>
        <section className={styles.content}>
          <span className={styles.kicker}>Destek</span>
          <h1>{app.name} Destek</h1>
          <p>{config.intro}</p>
          <p>
            Bir sorun yaşıyorsanız aşağıdaki adımları uygulayın. Sorun devam ederse
            sayfanın altındaki e-posta bağlantısıyla ayrıntıları gönderin.
          </p>

          <h3>Destek Verilen Konular</h3>
          <ul>
            {config.topics.map((topic) => <li key={topic}>{topic}</li>)}
            <li>Uygulamanın açılmaması, donması veya beklenmeyen şekilde kapanması</li>
            <li>Uygulama sürümüyle ilgili diğer teknik sorunlar</li>
          </ul>

          <h3>Önce Bunları Kontrol Edin</h3>
          <ul>
            <li>App Store üzerinden uygulamanın en güncel sürümünün kurulu olduğundan emin olun.</li>
            <li>İnternet gerektiren özelliklerde Wi-Fi veya mobil veri bağlantısını kontrol edin.</li>
            <li>Uygulamayı tamamen kapatıp yeniden açın.</li>
            <li>Gerekirse cihazı yeniden başlatın.</li>
            <li>Özellik bir sistem izni gerektiriyorsa iPhone/iPad Ayarlar bölümünden uygulama izinlarını kontrol edin.</li>
          </ul>

          <h3>Bildirimler Çalışmıyorsa</h3>
          <p>
            Ayarlar → Bildirimler → {app.name} bölümünden bildirim iznini kontrol edin.
            Odak modu, Sessiz Mod veya sistem bildirim ayarlarının teslimatı etkileyebileceğini
            unutmayın. Uygulama içindeki bildirim anahtarları varsa onların da etkin olduğundan
            emin olun.
          </p>

          <h3>Premium veya Satın Alma Sorunları</h3>
          <p>
            Uygulama Premium abonelik veya uygulama içi satın alma sunuyorsa işlemler Apple
            App Store üzerinden gerçekleştirilir. Satın alma tamamlandığı hâlde özellik
            açılmadıysa uygulamadaki “Satın Almaları Geri Yükle” seçeneğini kullanın.
            Aboneliklerinizi iPhone/iPad Ayarlar → Apple Hesabı → Abonelikler bölümünden
            yönetebilirsiniz.
          </p>
          <p>
            Destek ekibine Apple Hesabı parolanızı, doğrulama kodunuzu veya ödeme kartı
            bilgilerinizi hiçbir zaman göndermeyin.
          </p>

          <h3>Reklamlar veya Ödüllü Reklamlar</h3>
          <p>
            Reklam destekli özelliklerde reklam bulunabilirliği ülkeye, bağlantıya, reklam
            sağlayıcısına ve mevcut reklam envanterine göre değişebilir. Ödüllü reklam
            tamamlandığı hâlde hak tanımlanmadıysa uygulamayı yeniden açın ve sorun devam
            ederse yaklaşık zamanı ve yaptığınız işlemi destek mesajına ekleyin.
          </p>

          <h3>İzin Sorunları</h3>
          <p>
            Konum, bildirim, Health, Screen Time, kamera, fotoğraf veya diğer sistem izinleri
            yalnızca ilgili özelliği kullanan uygulamalarda gereklidir. İzinler Apple'ın
            Ayarlar/Sistem Ayarları ekranından değiştirilebilir. Bir izin kapalıysa yalnızca
            o izne bağlı özellik çalışmayabilir.
          </p>

          <h3>Veri ve Gizlilik Talepleri</h3>
          <p>
            Gizlilik, veri silme veya uygulamanın veri kullanımına ilişkin bir talebiniz
            varsa e-posta konu satırına “{app.name} - Gizlilik Talebi” yazın. Talebin
            anlaşılması için gerekli olmayan hassas bilgileri mesajınıza eklemeyin.
          </p>

          <h3>Destek Mesajına Neleri Eklemelisiniz?</h3>
          <ul>
            <li>iPhone/iPad/Mac modeli</li>
            <li>iOS, iPadOS veya macOS sürümü</li>
            <li>{app.name} uygulama sürümü ve mümkünse build numarası</li>
            <li>Sorunun hangi ekranda oluştuğu</li>
            <li>Sorunu tekrar oluşturmak için izlenen adımlar</li>
            <li>Ekranda görünen hata mesajının tam metni</li>
            <li>Mümkünse kişisel bilgi içermeyen ekran görüntüsü</li>
          </ul>

          <h3>İletişim</h3>
          <p>
            Destek talepleri için{" "}
            <a href={`mailto:hello@saybir.net?subject=${encodeURIComponent(app.name + " Destek")}`}>
              hello@saybir.net
            </a>{" "}
            adresini kullanabilirsiniz.
          </p>

          <div className={styles.actions}>
            <Link href={`/apps/${app.slug}/privacy`}>Gizlilik Politikası</Link>
            <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
              Apple Standart EULA
            </a>
            <Link href={`/apps/${app.slug}`}>Resmî Uygulama Sayfası</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
