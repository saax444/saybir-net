import AppBreadcrumb from "@/components/AppBreadcrumb";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title:"SayTuner Destek | Saybir", path:"/apps/saytuner/support",
  description:"SayTuner ile akort, mikrofon izni, referans sesi ve Pro satın alımlarını geri yükleme hakkında yardım."
});

export default function Support() {
  return <>
      <AppBreadcrumb slug="saytuner" name="SayTuner" section="support" label="Destek" />
    <h1>SayTuner Destek</h1>
    <p>Çalgını ve akort düzenini üstteki menüden seç. “Dinlemeye başla” düğmesine dokun ve diğer telleri susturup tek bir tele vur.</p>
    <h3>İbreyi nasıl okuyabilirim?</h3>
    <p>Eksi değer telin pes, artı değer tiz olduğunu gösterir. Doğru teli ve oktavı seçtiğinden emin ol. Burguyu küçük adımlarla çevir. Hedefe ±4 cent yaklaştığında ibre yeşile döner.</p>
    <h3>Bir oktav uyarısı ne anlama geliyor?</h3>
    <p>Ölçülen frekans hedefin yaklaşık yarısı veya iki katı. Teli daha fazla germeden önce çalgıyı, seçtiğin teli ve hedef oktavı kontrol et.</p>
    <h3>Akort olana dek modu ne zaman durur?</h3>
    <p>Hedefe ±4 cent yakın art arda beş ayrı ölçüm alındığında tekrarlama durur. Ses kesilirse tek tele yeniden vur.</p>
    <h3>Mikrofon sesi algılamıyor</h3>
    <p>iPhone’da Ayarlar → Gizlilik ve Güvenlik → Mikrofon bölümünden SayTuner’a izin ver. Sessiz bir ortamda tekrar dene. Başka bir tel seçiliyorsa istediğin notaya dokunarak hedefi sabitle.</p>
    <h3>Bağlamada hangi teli seçmeliyim?</h3>
    <p>Kısa sap veya bozuk düzeni seç. Tel grupları alt, orta ve üst sırasıyla gösterilir. Önce ana telleri, ardından oktav tellerini kromatik modda kontrol et.</p>
    <h3>Referans sesini nasıl kullanabilirim?</h3>
    <p>Oynat simgesinin yanından notayı ve süreyi seç. 1.0.1 sürümünde ses yumuşak başlar ve çalınan frekans ekranda görünür. “Akort olana dek” seçeneği önce örnek sesi çalar, ardından telini dinler. Sürekli sesi durdurmak için kare simgesine dokun.</p>
    <h3>Pro aldım, reklam görüyorum</h3>
    <p>Satın alırken kullandığın Apple hesabıyla App Store’a giriş yaptığını kontrol et. İnternete bağlanıp SayTuner’da PRO → Satın alımları geri yükle seçeneğini kullan. Pro tek seferlik bir satın alımdır.</p>
    <h3>Yardıma mı ihtiyacın var?</h3>
    <p><a href="mailto:hello@saybir.net?subject=SayTuner%20Destek">Destek ekibine yaz</a>. iPhone modelini, iOS ve SayTuner sürümünü, seçtiğin çalgıyı ve sorunu anlat. Parola, ödeme bilgisi veya ses kaydı göndermene gerek yok.</p>
  </>;
}
