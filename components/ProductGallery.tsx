"use client";
import screens from "@/data/product-screens.json";
import Image from "next/image";
import { useSitePreferences } from "./SitePreferences";
import "./ProductGallery.css";

const captions: Record<string, {tr: string[], en: string[]}> = {
  "ezan-vakti": {
    tr: ["İkindiye kalan süre, güneş ve akşam vakitleri", "Kıble yönünü gösteren pusula", "Yakındaki camiler, zekât hesaplayıcı ve zikirmatik"],
    en: ["Countdown to Asr, sunrise and Maghrib times", "Compass showing the Qibla direction", "Nearby mosques, zakat calculator and prayer counter"],
  },
  vibelens: {
    tr: ["Örnek analiz sonucu ve mesajlardaki iletişim ipuçları", "Sohbet ekran görüntüsü seçimi ve analiz adımları"],
    en: ["Sample analysis and communication cues in messages", "Selecting a chat screenshot and reviewing the analysis steps"],
  },
  history: {
    tr: ["Telefonun iletişimi değiştirmesi üzerine günlük hikâye", "Tarihte Bugün bölümündeki olaylar", "Bilim, uzay ve sanat gibi ilgi alanlarının seçimi"],
    en: ["Daily story about how the telephone changed communication", "Events in On This Day", "Choosing interests such as science, space and art"],
  },
  oduyorum: {
    tr: ["Aylık bakiye ve haftalık harcama grafiği", "Ödeme takibi, aylık bütçe ve birikim hedefi"],
    en: ["Monthly balance and weekly spending chart", "Payment tracking, monthly budget and savings goal"],
  },
  "ref-ref-ref": {
    tr: ["Neon şehirde aktif hedefe dokunma", "Üç yıldız, puan ve seri özeti", "1000 bölüm ve neon sezonlar"],
    en: ["Tapping the active target in a neon city", "Three stars, score and streak summary", "1,000 levels and neon seasons"],
  },
  velomate: {
    tr: ["Haritada sürüş kaydını başlatma", "İstanbul’da bisiklet rotası keşfi", "Garajda zincir, lastik ve fren bakım planı"],
    en: ["Starting a ride recording on the map", "Exploring cycling routes in Istanbul", "Chain, tyre and brake maintenance in the garage"],
  },
  yemekolay: {
    tr: ["Bezelye ve taze fasulyeli hindi tarifinde süreler, porsiyon ve ölçüler", "Malzemelerle yemek bulma ve mutfak planı seçenekleri"],
    en: ["Time, servings and quantities for turkey with peas and green beans", "Recipe search by ingredient and meal planning options"],
  },
  "bold-block-arcade": {
    tr: ["Sonsuz modda renkli bloklarla 250 puanlık oyun", "Bölüm yolculuğu ve açılan ilk bölüm", "Bölüm ve sonsuz mod seçenekleri"],
    en: ["Colourful blocks and a score of 250 in endless mode", "Level map with the first level unlocked", "Level and endless mode options"],
  },
  "usenme-yap": {
    tr: ["Bugün ekranında yaşam paketleri, ilerleme ve odak oturumu"],
    en: ["Lifestyle packs, progress and focus session on Today"],
  },
  "carsave-ai": {
    tr: ["Araç profili ve yaklaşan bakım", "Aylık bakım planı ve kayıt ekleme", "Sigorta, muayene ve MTV tarihleri"],
    en: ["Vehicle profile and upcoming service", "Monthly maintenance plan and new entry button", "Insurance, inspection and motor vehicle tax dates"],
  },
  "ne-secsem": {
    tr: ["Film, dizi ve kitap seçimi, ruh hali ve süre filtreleri"],
    en: ["Movie, TV and book options with mood and runtime filters"],
  },
  melodymap: {
    tr: ["Hard Rock Essentials ve Metal Discovery listeleri ile müzik servisi seçenekleri"],
    en: ["Hard Rock Essentials and Metal Discovery playlists with music service options"],
  },
  kedilik: {
    tr: ["Tamamlanan mama ve su görevleri ile bekleyen oyun zamanı", "Veteriner, ilaç ve günlük bakım seçenekleri", "Takvimde aylık bakım geçmişi"],
    en: ["Completed feeding and water tasks with playtime still pending", "Vet, medication and daily care options", "Monthly care history on the calendar"],
  },
  susadim: {
    tr: ["Günlük su hedefi ve miktar seçenekleri", "Hatırlatma aralığı ve sessiz saat ayarları", "Son yedi günün su kayıtları ve günlük ortalama"],
    en: ["Daily water goal and serving sizes", "Reminder interval and quiet hours", "Water entries and daily average for the past seven days"],
  },
  hilock: {
    tr: ["Altı haneli PIN ve biyometrik giriş", "Hatalı PIN denemesi sınırı ve bekleme süresi ayarları"],
    en: ["Six-digit PIN and biometric sign-in", "Failed PIN attempt limit and lockout duration settings"],
  },
  "retro-snake": {
    tr: ["Filiz Vadisi’nde ilk bölüm ve yön okları", "Bölüm ve antrenman seçenekleri", "Filiz, Mercan, Buzul ve Gece karakterleri"],
    en: ["First level in Filiz Valley with directional arrows", "Level and practice options", "Filiz, Mercan, Buzul and Gece characters"],
  },
};

const examples = {
  "ne-secsem": {
    tr: ["Kısa bir film akşamı", "Film sekmesini aç.", "Gülmek istiyorum seçeneğini işaretle.", "90 dakikanın altında filtresini aç ve öneri al."],
    en: ["A short movie night", "Open the movie tab.", "Choose the mood “I want to laugh”.", "Filter for films under 90 minutes and get a pick."],
  },
  melodymap: {
    tr: ["Hard Rock keşfi", "Sevdiğin rock sanatçılarını seç.", "Listeler’de Hard Rock Essentials’ı bul.", "Dinlemek için tercih ettiğin müzik servisinde aç."],
    en: ["Discover hard rock", "Choose your favourite rock artists.", "Find Hard Rock Essentials in Lists.", "Open it in your preferred music service to listen."],
  },
};

export default function ProductGallery({ slug, name }: { slug: string; name: string }) {
  const { lang } = useSitePreferences();
  const example = slug === "ne-secsem" || slug === "melodymap" ? examples[slug][lang] : undefined;
  const labels = captions[slug]?.[lang];
  const images = (screens as Record<string,string[]>)[slug] ?? [];
  if (!images.length) return null;
  return <section className={`product-gallery product-gallery--${slug}`} aria-label={lang === "tr" ? "Uygulama ekranları" : "App screenshots"}>
    <div className="product-gallery__heading"><span>01 — {lang === "tr" ? "DENEYİM" : "THE EXPERIENCE"}</span><h2>{labels ? name + (lang === "tr" ? " ekranları" : " screenshots") : lang === "tr" ? "Her ayrıntısıyla." : "Every detail considered."}</h2><p>{lang === "tr" ? "Uygulamanın içinden gerçek ekranlar." : "Real screens from inside the app."}</p></div>
    <div className="product-gallery__screens">{images.map((src,i)=><figure key={i}><Image src={src} alt={labels ? `${name} — ${labels[i]}` : `${name} — ${lang === "tr" ? "ekran" : "screen"} ${i+1}`} width={960} height={2078} sizes="(max-width: 700px) 65vw, 27vw"/><figcaption>0{i+1} / {labels?.[i] ?? name}</figcaption></figure>)}
      {example && <aside className="daily-example">
        <small>{lang === "tr" ? "KULLANIM ÖRNEĞİ" : "EXAMPLE"}</small>
        <h3>{example[0]}</h3>
        <ol>{example.slice(1).map((step, index) => <li key={step}><span aria-hidden="true">0{index+1}</span>{step}</li>)}</ol>
      </aside>}
      {slug === "usenme-yap" && <aside className="daily-example">
        <small>{lang === "tr" ? "ÖRNEK PLAN" : "SAMPLE PLAN"}</small>
        <h3>{lang === "tr" ? "Pazar akşamı" : "Sunday evening"}</h3>
        <ol>
          <li><time>19:00</time>{lang === "tr" ? "Masadaki beş eşyayı kaldır" : "Put away five things on the desk"}</li>
          <li><time>19:05</time>{lang === "tr" ? "Yarın için çantanı hazırla" : "Pack your bag for tomorrow"}</li>
          <li><time>19:10</time>{lang === "tr" ? "Pazartesinin ilk işini seç" : "Choose the first task for Monday"}</li>
        </ol>
      </aside>}
    </div>
  </section>;
}
