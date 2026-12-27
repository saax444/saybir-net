"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const id = "G-KPKWWNPXP7";
const preference = "saybir.analytics.v1";
type Choice = "allow" | "deny" | "ask";
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  "ga-disable-G-KPKWWNPXP7"?: boolean;
};

function initialize() {
  const w = window as AnalyticsWindow;
  if (w.gtag || w["ga-disable-G-KPKWWNPXP7"]) return;
  w.dataLayer ??= [];
  w.gtag = function () { w.dataLayer!.push(arguments); };
  w.gtag("consent", "default", {
    analytics_storage: "granted", ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied"
  });
  w.gtag("js", new Date());
  w.gtag("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
}

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (location.hostname !== "saybir.net") return;
    let value = null;
    try { value = localStorage.getItem(preference); } catch {}
    setChoice(value === "allow" || value === "deny" ? value : "ask");
    const sync = (event: StorageEvent) => {
      if (event.key === preference || event.key === null) location.reload();
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function choose(next: "allow" | "deny") {
    try { localStorage.setItem(preference, next); } catch {}
    setOpen(false);
    setChoice(next);
    if (next === "deny" && choice === "allow") {
      (window as AnalyticsWindow)["ga-disable-G-KPKWWNPXP7"] = true;
      for (const cookie of document.cookie.split(";")) {
        const name = cookie.trim().split("=")[0];
        if (name !== "_ga" && name !== "_ga_KPKWWNPXP7") continue;
        document.cookie = name + "=; Max-Age=0; Path=/";
        document.cookie = name + "=; Max-Age=0; Domain=saybir.net; Path=/";
      }
      location.reload();
    }
  }

  if (!choice) return null;
  const style = { background: "#eef2fa", color: "#162138", padding: "9px 14px",
    border: "1px solid #c8d2e0", borderRadius: 16, cursor: "pointer", fontSize: 14 };
  return <>
    {choice === "allow" && <Script id="saybir-ga4"
      src={"https://www.googletagmanager.com/gtag/js?id=" + id}
      strategy="afterInteractive" onReady={initialize} />}
    {open || choice === "ask" ?
      <aside aria-label="Analiz çerezleri" style={{ position: "fixed", zIndex: 10000,
        bottom: 14, left: 14, right: 14, margin: "auto", maxWidth: 450, padding: 18,
        borderRadius: 20, background: "#fff", color: "#162138", boxShadow: "0 6px 40px #0003" }}>
        <strong>Analiz çerezleri</strong>
        <p style={{ margin: "10px 0 14px", fontSize: 15, lineHeight: 1.5 }}>
          İzin verirseniz sayfa ziyaretlerini ölçmek için Google Analytics kullanırız.
          Tercihinizi sayfanın altından değiştirebilirsiniz.
        </p>
        <button type="button" style={style} onClick={() => choose("deny")}>Reddet</button>{" "}
        <button type="button" style={style} onClick={() => choose("allow")}>İzin ver</button>
      </aside> :
      <div style={{ textAlign: "center", padding: 12 }}>
        <button style={style} type="button" onClick={() => setOpen(true)}>Çerez tercihleri</button>
      </div>}
  </>;
}
