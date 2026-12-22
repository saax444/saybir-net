"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const id = "G-KPKWWNPXP7";
const key = "saybir.analytics.v2";
const seconds = 180 * 86400;
const referrer = () => {
  try {
    const url = new URL(document.referrer);
    return url.origin === location.origin ? "" : url.origin;
  } catch { return ""; }
};
type Choice = "yes" | "no" | null;
let last = "";
let send: ((...args: unknown[]) => void) | undefined;

function start() {
  if (send) return;
  if (document.querySelector('script[src*="googletagmanager.com"]') || "gtag" in window) return;
  const layer: IArguments[] = [];
  if ("dataLayer" in window) return;
  function tag(..._args: unknown[]) { layer.push(arguments); }
  Object.assign(window, { dataLayer: layer, gtag: tag });
  send = tag;
  tag("consent", "default", {
    ad_storage: "denied", ad_user_data: "denied",
    ad_personalization: "denied", analytics_storage: "granted"
  });
  tag("js", new Date());
  tag("config", id, {
    cookie_expires: seconds, cookie_update: false, send_page_view: false, allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: referrer()
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.append(script);
}

export default function Analytics({ slugs }: { slugs: string[] }) {
  const path = usePathname();
  const [choice, setChoice] = useState<Choice>();
  const allowed = path === "/" || slugs.some(slug => path === "/apps/" + slug);
  const [open, setOpen] = useState(false);
  const [expires, setExpires] = useState(0);
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_SAYBIR_ANALYTICS !== "1") return;
    try {
      const [value, at] = (localStorage.getItem(key) || "").split(":");
      const end = Number(at) + seconds * 1000;
      if ((value === "yes" || value === "no") && end > Date.now() && Number(at) <= Date.now()) {
        setChoice(value);
        setExpires(end);
      } else setChoice(null);
    } catch { return; }
    function sync(e: StorageEvent) {
      if (e.key === key || e.key === null) {
        Object.assign(window, { ["ga-disable-" + id]: true });
        location.reload();
      }
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!expires) return;
    function check() {
      if (Date.now() >= expires) {
        Object.assign(window, { ["ga-disable-" + id]: true });
        location.reload();
      }
    }
    const timer = setInterval(check, 30000);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [expires]);

  useEffect(() => {
    if (choice !== "yes" || !allowed || Date.now() >= expires) {
      if (send) Object.assign(window, { ["ga-disable-" + id]: true });
      return;
    }
    if (send) Object.assign(window, { ["ga-disable-" + id]: false });
    start();
    if (!send) return;
    const url = location.origin + path;
    if (last !== url) {
      send("event", "page_view", { page_location: url, page_title: document.title,
        page_referrer: last || (referrer()) });
      last = url;
    }
    function track(e: MouseEvent) {
      if (Date.now() >= expires || e.defaultPrevented || !(e.target instanceof Element)) return;
      const link = e.target.closest<HTMLAnchorElement>("a[data-store-slug]");
      if (link?.origin !== "https://apps.apple.com") return;
      const app_store_id = link.pathname.match(/\/id(\d+)\/?$/)?.[1];
      if (app_store_id) send?.("event", "app_store_click", {
        app_slug: link.dataset.storeSlug, app_store_id, page_location: url
      });
    }
    document.addEventListener("click", track);
    return () => document.removeEventListener("click", track);
  }, [choice, path, allowed, expires]);

  function choose(value: Choice) {
    if (!value) return;
    const now = Date.now();
    try { localStorage.setItem(key, value + ":" + now); }
    catch { if (value === "yes") return; }
    setExpires(now + seconds * 1000);
    if (value === "no" && choice === "yes") {
      Object.assign(window, { ["ga-disable-" + id]: true });
      for (const cookie of document.cookie.split(";")) {
        const name = cookie.trim().split("=")[0];
        if (name === "_ga" || name === "_ga_" + id.slice(2))
          for (const domain of ["", "; Domain=saybir.net"])
            document.cookie = name + "=; Max-Age=0; Path=/" + domain;
      }
      location.reload();
    }
    setChoice(value);
    setOpen(false);
  }

  if (choice === undefined || (!allowed && !choice)) return null;
  const button = { background: "#242737", color: "white", border: "1px solid #83899d",
    borderRadius: 12, padding: "10px 14px", cursor: "pointer" };
  return <aside aria-label="Analiz tercihleri" style={{ position:"fixed", bottom:12, left:12,
    maxWidth:"min(410px, calc(100vw - 24px))", zIndex:9999, color:"white", fontSize:14 }}>
    {choice && !open ? <button style={button} onClick={() => setOpen(true)}>Çerez tercihleri</button> :
      <div style={{ background:"#101320", padding:18, maxHeight:"80dvh", overflowY:"auto", borderRadius:16, lineHeight:1.5 }}>
        <p>Sayfa ziyaretlerini ve App Store tıklamalarını ölçmek için Google Analytics çerezlerine izin veriyor musunuz? Veriler yurt dışında işlenebilir.</p>
        <details style={{marginTop:8}}>
          <summary style={{cursor:"pointer"}}>Çerezler ve aydınlatma metni</summary>
          <p>Veri sorumlusu Aziz Ahmet Saybir’dir. Analiz için açık rıza vermek isteğe bağlıdır. Reddetmeniz siteyi kullanmanızı engellemez.</p>
          <p>Tarayıcınız üzerinden otomatik olarak toplanan verilerle ziyaret ve tıklama sayıları analiz edilir. Saybir, ana sayfa ve ürün ziyaretlerini ölçmek için Google’a sayfa yolu, cihaz ve tarayıcı bilgileri ile çerez kimliklerini iletir. Mağaza tıklamalarında ürün kimliği de iletilir. Tercihiniz bu tarayıcıda 180 gün saklanır. _ga ve _ga_KPKWWNPXP7 çerezlerinin süresi en fazla 180 gündür. Çerez tercihlerinden izninizi geri alabilirsiniz.</p>
          <p>Google bağlantı sırasında IP adresinizi de alır. Rızanızı geri çekmek gelecekteki ölçümü durdurur. KVKK madde 11 kapsamındaki bilgi alma, düzeltme, silme ve diğer haklarınız için <a href="mailto:hello@saybir.net">hello@saybir.net</a> adresine başvurabilirsiniz.</p>
          <a style={{textDecoration:"underline"}} href="https://policies.google.com/technologies/partner-sites?hl=tr">Google’ın veri kullanımı</a>
        </details>
        <div style={{display:"flex", gap:8, marginTop:12}}>
          <button style={button} onClick={() => choose("no")}>Reddet</button>
          <button style={button} onClick={() => choose("yes")}>Kabul et</button>
        </div>
      </div>}
  </aside>;
}
