"use client";
import { useEffect, useRef, useState } from "react";
import { getApp } from "@/data/apps";
import { useSitePreferences } from "./SitePreferences";
import { artworkSources } from "@/lib/cardIcon";
import LightField from "./LightField";
import "./Hero.css";

const featured = ["hushloom","kedilik","velomate","hilock","yemekolay","susadim","tartarot","vibelens","history"].map(slug => getApp(slug)!);

export default function Hero() {
  const { lang } = useSitePreferences();
  const tr = lang === "tr";
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const el = root.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, frame = 0, x = 0, y = 0;
    function draw() {
      frame = 0;
      if (!visible || paused || reduced.matches) return;
      const progress = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / el.offsetHeight));
      el.style.setProperty("--pan", x * 21 + "px");
      el.style.setProperty("--lift", y * 18 + progress * 110 + "px");
      el.style.setProperty("--roll", progress * 12 + "deg");
    }
    function queue() { if (visible && !paused && !reduced.matches && !frame) frame = requestAnimationFrame(draw); }
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      x = e.clientX / innerWidth - .5;
      y = e.clientY / innerHeight - .5;
      queue();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio > 0;
      el.toggleAttribute("data-offscreen", !visible);
      queue();
    }, { threshold: [0, .001] });
    observer.observe(el);
    el.addEventListener("pointermove", move);
    window.addEventListener("scroll", queue, { passive: true });
    reduced.addEventListener("change", queue);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", queue);
      el.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", queue);
      cancelAnimationFrame(frame);
    };
  }, [paused]);

  const lines = tr ? ["Bir fikir.", "Bir başka", "dünya."] : ["One idea.", "Another", "world."];
  return <section className="opening" id="top" ref={root} data-paused={paused}>
    <div className="opening__headline">
      <p className="opening__eyebrow">{tr ? "Bağımsız yazılım stüdyosu" : "Independent software studio"}</p>
      <h1>{lines.map((line, i) => <span key={i}><strong>{line}</strong>{i < 2 && " "}</span>)}</h1>
      <div className="opening__lower">
        <p>{tr ? "Hayatın içinden fikirleri, kendi dünyası olan dijital deneyimlere dönüştürüyorum." : "Turning ideas from everyday life into digital experiences with a world of their own."}</p>
        <a href="#uygulamalar">{tr ? "Dünyaları keşfet" : "Explore the worlds"} <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <div className="opening__gallery">
      <div className="opening__orbit">
        <div className="planet" aria-hidden="true" />
        <LightField />
        {featured.map((app,i) => <a className={`opening__tile opening__tile--${i}`} href={`#story-${app.slug}`} key={app.slug} aria-label={app.name}>
          <span><img {...artworkSources(app.image, i ? "(max-width: 720px) 19vw, 11vw" : "(max-width: 720px) 37vw, 21vw")} alt="" width={1024} height={1024} fetchPriority={i ? "auto" : "high"} /></span>
        </a>)}
      </div>
    </div>
    <button className="opening__pause" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}
      aria-label={tr ? "Açılış animasyonunu aç veya kapat" : "Toggle opening animation"}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d={paused ? "M4 2L14 8L4 14Z" : "M4 2h3v12H4zM10 2h3v12h-3z"}/>
      </svg>
    </button>
  </section>;
}
