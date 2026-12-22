"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const id = "G-KPKWWNPXP7";
const key = "saybir.analytics.v1";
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
  tag("js", new Date());
  tag("config", id, {
    send_page_view: false, allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer ? new URL(document.referrer).origin : ""
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.append(script);
}

export default function Analytics() {
  const path = usePathname();
  const [choice, setChoice] = useState<Choice>();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_SAYBIR_ANALYTICS !== "1") return;
    try {
      const value = localStorage.getItem(key);
      setChoice(value === "yes" || value === "no" ? value : null);
    } catch { return; }
    function sync(e: StorageEvent) {
      if (e.key === key || e.key === null) location.reload();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (choice !== "yes") return;
    start();
    if (!send) return;
    const url = location.origin + path;
    if (last !== url) {
      send("event", "page_view", { page_location: url, page_title: document.title,
        page_referrer: last || (document.referrer ? new URL(document.referrer).origin : "") });
      last = url;
    }
    function track(e: MouseEvent) {
      if (e.defaultPrevented || !(e.target instanceof Element)) return;
      const link = e.target.closest<HTMLAnchorElement>("a[data-store-slug]");
      if (link?.origin !== "https://apps.apple.com") return;
      const app_store_id = link.pathname.match(/\/id(\d+)\/?$/)?.[1];
      if (app_store_id) send?.("event", "app_store_click", {
        app_slug: link.dataset.storeSlug, app_store_id, page_location: url
      });
    }
    document.addEventListener("click", track);
    return () => document.removeEventListener("click", track);
  }, [choice, path]);

  function choose(value: Choice) {
    if (!value) return;
    try { localStorage.setItem(key, value); } catch { return; }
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

  if (choice === undefined) return null;
  const button = { background: "#242737", color: "white", border: "1px solid #83899d",
    borderRadius: 12, padding: "10px 14px", cursor: "pointer" };
  return <aside aria-label="Analiz tercihleri" style={{ position:"fixed", bottom:12, left:12,
    maxWidth:"min(410px, calc(100vw - 24px))", zIndex:9999, color:"white", fontSize:14 }}>
    {choice && !open ? <button style={button} onClick={() => setOpen(true)}>Çerez tercihleri</button> :
      <div style={{ background:"#101320", padding:18, borderRadius:16, lineHeight:1.5 }}>
        <p>Saybir, izninizle sayfa ziyaretlerini ve App Store bağlantılarına tıklamaları
        ölçmek için Google Analytics çerezlerini kullanır. Veriler Google’a iletilir ve
        yurt dışında işlenebilir. Tercihinizi her zaman değiştirebilirsiniz.{" "}
        <a style={{textDecoration:"underline"}} href="https://policies.google.com/technologies/partner-sites?hl=tr">Google’ın veri kullanımı</a></p>
        <div style={{display:"flex", gap:8, marginTop:12}}>
          <button style={button} onClick={() => choose("no")}>Reddet</button>
          <button style={button} onClick={() => choose("yes")}>Kabul et</button>
        </div>
      </div>}
  </aside>;
}
