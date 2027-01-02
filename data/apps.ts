export type AppInfo = {
  slug: string;
  name: string;
  image: string;
  accent: string;
  category: string;
  description: string;
  status: "App Store’da" | "İncelemede" | "Hazırlanıyor";
  appStoreUrl?: string;
  version?: string;
  pendingVersion?: string;
};

export const apps: AppInfo[] = [
  {slug: "dreamora", name: "Dreamora", image: "/apps/dreamora.png", category: "Yaşam Tarzı", accent: "170 143 242", description: "Rüyalarını yaz, duygularını ve tekrar eden temaları keşfet. Uyumlu iPhone’larda Image Playground ile günlüğüne görsel ekle.", status: "App Store’da", version: "1.0", appStoreUrl: "https://apps.apple.com/tr/app/dreamora-r%C3%BCya-g%C3%BCnl%C3%BC%C4%9F%C3%BC/id6853132215"},
  {"slug": "sancta", "name": "Sancta", "image": "/apps/sancta.png", "category": "Dua ve Tefekkür", "accent": "203 172 110", "description": "İki Kutsal Kitap bölümünü yan yana okuyun, ortak ifadeleri arayın ve seçtiğiniz ayetlerle kendi notlarınızı hazırlayın.", "status": "İncelemede", "version": "1.0"},
  {"slug": "hushloom", "name": "Hushloom", "image": "/apps/hushloom.png", "category": "Ses ve Odaklanma", "accent": "141 176 242", "description": "İki ortam sesi seçin, aralarındaki geçişi beş noktada ayarlayın ve ses yolculuğunuzu kaydedin.", "status": "İncelemede", "version": "1.2"},
  {"slug": "saytuner", "name": "SayTuner", "image": "/apps/saytuner.png", "category": "Müzik", "accent": "107 211 192", "description": "Çalgınızın akort düzenini seçin. Mikrofonla telin sesini ölçün ve hedef notaya ne kadar yaklaştığınızı görün.", "status": "App Store’da", "version": "1.0", pendingVersion: "1.0.1", appStoreUrl: "https://apps.apple.com/tr/app/saytuner/id6851553555"},
  {"slug": "charai", "name": "Charai", "image": "/apps/charai.png", "category": "Sohbet", "accent": "183 154 255", "description": "Kendi karakterlerinizi tasarlayın, yanıt tarzlarını seçin ve cihazınızda saklanan sohbetlere kaldığınız yerden devam edin.", "status": "Hazırlanıyor", "version": "1.0"},
  {
    slug: "filiz", name: "Filiz", image: "/apps/filiz.png",
    accent: "153 225 145", category: "Yaşam Tarzı", version: "1.1",
    description: "Çevrimdışı katalogda 3.783 bitkinin fotoğraflarını inceleyin, bakım önerilerine bakın ve sulama günlerini takip edin.",
    status: "App Store’da",
    appStoreUrl: "https://apps.apple.com/tr/app/filiz-bitki-bak%C4%B1m%C4%B1/id6852661350",
  },
  {
    slug: "notun-var", name: "Notun Var", image: "/apps/notun-var.png",
    accent: "145 209 82", category: "Üretkenlik", version: "1.0",
    description: "Günlük işleri ve tekrarlayan hatırlatmaları ortak bir sayfada paylaşın. Biriniz görevi tamamladığında herkes görsün.",
    status: "İncelemede",
  },
  {
    slug: "retro-snake", name: "Retro Snake", image: "/apps/retro-snake.png",
    accent: "102 213 154", category: "Oyun", version: "1.5",
    description: "10 dünya ve 1000 bölüm boyunca yılanına yön ver. Yeni görünümler aç, yemleri topla ve kendi rekorunu geç.",
    status: "App Store’da",
    pendingVersion: "1.5.1",
    appStoreUrl: "https://apps.apple.com/tr/app/retro-snake/id6811011415",
  },
  {
    slug: "bold-block-arcade",
    name: "Bold Block Arcade",
    image: "/apps/bold-block-arcade.png",
    accent: "104 77 255",
    category: "Oyun",
    description:
      "Renkli blokları eşleştirerek bölümleri tamamlayın, skorunuzu geliştirin ve güçlendiricileri kullanın.",
    status: "App Store’da",
    version: "1.9",
    appStoreUrl:
      "https://apps.apple.com/tr/app/bold-block-arcade/id6797037609",
  },

  {
    slug: "history",
    name: "HiStory",
    image: "/apps/history.png",
    accent: "238 105 83",
    category: "Eğitim",
    description:
      "Her gün kısa tarih bilgileri ve akılda kalan hikâyeler keşfedin; ilgi alanlarınıza göre yeni içeriklere ulaşın.",
    status: "App Store’da",
    version: "1.0.2",
    pendingVersion: "1.0.3",
    appStoreUrl:
      "https://apps.apple.com/tr/app/history/id6799454064",
  },

  {
    slug: "velomate",
    name: "VeloMate",
    image: "/apps/velomate.png",
    accent: "159 255 83",
    category: "Sağlık ve Fitness",
    description:
      "Bisiklet sürüşlerinizi kaydedin, rotalarınızı planlayın, bakım takibini yönetin ve Apple Health ile sürüş verilerinizi tek yerde takip edin.",
    status: "App Store’da",
    version: "1.0",
    pendingVersion: "1.0.1",
    appStoreUrl:
      "https://apps.apple.com/tr/app/velomate/id6801481744",
  },

  {
    slug: "melodymap",
    name: "Melody Map",
    image: "/apps/melodymap.png",
    accent: "85 74 255",
    category: "Müzik",
    description:
      "Müzik zevkinize göre yeni şarkılar ve kişiselleştirilmiş öneriler keşfedin.",
    status: "App Store’da",
    version: "1.0",
    pendingVersion: "1.0.1",
    appStoreUrl:
      "https://apps.apple.com/tr/app/melody-map/id6797370899",
  },

  {
    slug: "ne-secsem",
    name: "Ne Seçsem?",
    image: "/apps/ne-secsem.png",
    accent: "255 104 82",
    category: "Eğlence",
    description:
      "Ruh halinize ve tercihlerinize göre film, dizi ve kitap önerileri keşfedin.",
    status: "App Store’da",
    version: "1.2.1",
    appStoreUrl:
      "https://apps.apple.com/tr/app/ne-se%C3%A7sem/id6799610934",
  },

  {
    slug: "carsave-ai",
    name: "CarSave AI",
    image: "/apps/carsave-ai.png",
    accent: "18 129 111",
    category: "Araçlar",
    description:
      "Araç bilgilerini, bakım kayıtlarını ve ilgili belgeleri tek merkezde düzenleyin.",
    status: "App Store’da",
    version: "1.1.1",
    appStoreUrl:
      "https://apps.apple.com/tr/app/carsave-ai/id6796683831",
  },

  {
    slug: "vibelens",
    name: "VibeLens",
    image: "/apps/vibelens.png",
    accent: "116 91 255",
    category: "Yaşam",
    description:
      "Sohbet ekran görüntülerindeki iletişim sinyallerini gizlilik odaklı analiz edin.",
    status: "App Store’da",
    version: "1.0.1",
    pendingVersion: "1.0.2",
    appStoreUrl:
      "https://apps.apple.com/tr/app/vibelens/id6795049298",
  },

  {
    slug: "hilock",
    name: "HiLock",
    image: "/apps/hilock.png",
    accent: "60 118 255",
    category: "Araçlar",
    description:
      "Uygulamalarınızı PIN ve biyometrik doğrulamayla koruyun, odağınızı güçlendirin.",
    status: "App Store’da",
    version: "1.0.9",
    pendingVersion: "1.1.1",
    appStoreUrl:
      "https://apps.apple.com/tr/app/hilock/id6792282040",
  },

  {
    slug: "yemekolay",
    name: "Yemekolay",
    image: "/apps/yemekolay.png",
    accent: "255 117 55",
    category: "Yiyecek ve İçecek",
    description:
      "Günlük yemek kararlarını kolaylaştıran pratik iOS uygulaması.",
    status: "App Store’da",
    version: "1.0.2",
    appStoreUrl:
      "https://apps.apple.com/tr/app/yemekolay/id6795879787",
  },

  {
    slug: "oduyorum",
    name: "Ödüyorum",
    image: "/apps/oduyorum.png",
    accent: "37 161 255",
    category: "Finans",
    description:
      "Gelir, gider, fatura ve hedeflerinizi tek bir sade finans merkezinde yönetin.",
    status: "App Store’da",
    version: "1.0.5",
    pendingVersion: "1.0.6",
    appStoreUrl:
      "https://apps.apple.com/tr/app/%C3%B6d%C3%BCyorum/id6793859068",
  },

  {
    slug: "ref-ref-ref",
    name: "Ref!Ref!Ref!",
    image: "/apps/refrefref.png",
    accent: "255 52 190",
    category: "Oyun",
    description:
      "Reflekslerinizi neon şehirlerde hızlı ve akıcı oyun deneyimiyle sınayın.",
    status: "App Store’da",
    version: "21",
    appStoreUrl:
      "https://apps.apple.com/tr/app/ref-ref-ref/id6788466051",
  },

  {
    slug: "kedilik",
    name: "Kedilik",
    image: "/apps/kedilik.png",
    accent: "255 123 90",
    category: "Yaşam",
    description:
      "Kedinizin sağlık, bakım ve önemli kayıtlarını düzenli biçimde takip edin.",
    status: "App Store’da",
    version: "1.1.5",
    appStoreUrl:
      "https://apps.apple.com/tr/app/kedilik/id6792054901",
  },

  {
    slug: "ezan-vakti",
    name: "Ezan Vakti",
    image: "/apps/ezan-vakti.png",
    accent: "229 184 71",
    category: "Araçlar",
    description:
      "Namaz vakitleri, kıble, dualar ve günlük ibadet araçlarına kolayca ulaşın.",
    status: "App Store’da",
    version: "2.0.3",
    appStoreUrl:
      "https://apps.apple.com/tr/app/ezan-vakti-namaz-ve-k%C4%B1ble/id6790400156",
  },

  {
    slug: "usenme-yap",
    name: "Üşenme Yap",
    image: "/apps/usenme-yap.png",
    accent: "139 83 255",
    category: "Verimlilik",
    description:
      "Ertelemeyi bırakın, küçük adımlarla görevlerinizi harekete dönüştürün.",
    status: "App Store’da",
    version: "1.0.2",
    appStoreUrl:
      "https://apps.apple.com/tr/app/%C3%BC%C5%9Fenme-yap/id6792234967",
  },

  {
    slug: "tartarot",
    name: "TarTarot",
    image: "/apps/tartarot.png",
    accent: "218 180 79",
    category: "Yaşam",
    description:
      "Öykü atölyesinde üç karttan yola çıkarak iki farklı son yazın. Hikâyelerinizi karşılaştırın ve arşivleyin.",
    status: "İncelemede",
    version: "1.2",
  },

  {
    slug: "susadim",
    name: "Susadım",
    image: "/apps/susadim.png",
    accent: "38 219 255",
    category: "Sağlık ve Fitness",
    description:
      "Günlük su hedefinizi takip edin ve düzenli içme alışkanlığı oluşturun.",
    status: "App Store’da",
    version: "1.0.3",
    appStoreUrl:
      "https://apps.apple.com/tr/app/susad%C4%B1m/id6792691032",
  },
];

export function getApp(slug: string) {
  return apps.find((app) => app.slug === slug);
}
