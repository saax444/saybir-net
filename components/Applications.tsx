"use client";

import { cardIcon } from "@/lib/cardIcon";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ProductArtwork from "./ProductArtwork";
import Image from "next/image";
import Text from "./Text";
import { apps } from "@/data/apps";
import { useSitePreferences } from "./SitePreferences";
import "./Applications.css";


export default function Applications(){
 const{lang}=useSitePreferences();const tr=lang==="tr";
 const[active,setActive]=useState(apps.findIndex(a=>a.slug==="velomate")),[indexOpen,setIndexOpen]=useState(false),[paused,setPaused]=useState(false);
 const section=useRef<HTMLElement>(null),filmstrip=useRef<HTMLDivElement>(null),indexButton=useRef<HTMLButtonElement>(null);
 const app=apps[active];
 const[ready,setReady]=useState(false);
 const [visible, setVisible] = useState(false);
 useEffect(() => {
   const stage = section.current?.querySelector(".work-stage");
   if (!stage) return;
   const observer = new IntersectionObserver(([entry]) => {
     const inView = entry.intersectionRatio > 0;
     if (inView) setReady(true);
     setVisible(inView);
   }, { threshold: [0, .001] });
   observer.observe(stage);
   return () => observer.disconnect();
 }, []);
 useEffect(()=>{const hash=()=>{const slug=location.hash.replace("#story-","");const i=apps.findIndex(a=>a.slug===slug);if(i>=0){setActive(i);setIndexOpen(false);section.current?.scrollIntoView({behavior:"instant"})}};hash();addEventListener("hashchange",hash);return()=>removeEventListener("hashchange",hash)},[]);
 useEffect(()=>{const strip=filmstrip.current;const item=strip?.children[active] as HTMLElement|undefined;if(strip&&item)strip.scrollTo({left:item.offsetLeft-strip.clientWidth/2+item.clientWidth/2,behavior:paused||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})},[active,paused]);
 function choose(i:number){const next=(i+apps.length)%apps.length;setActive(next);setIndexOpen(false);if(indexOpen)indexButton.current?.focus();history.replaceState(null,"",`#story-${apps[next].slug}`)}
 useEffect(()=>{
   if(!indexOpen)return;
   const panel=document.getElementById("work-index");
   const previous=document.activeElement as HTMLElement|null;
   panel?.querySelector<HTMLButtonElement>("button")?.focus();
   const keyboard=(e:KeyboardEvent)=>{
     if(e.key==="Escape"){setIndexOpen(false);previous?.focus();}
     if(e.key==="Tab"&&panel){const buttons=Array.from(panel.querySelectorAll<HTMLElement>('button,a[href]'));const first=buttons[0],last=buttons[buttons.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}
   };addEventListener("keydown",keyboard);return()=>{removeEventListener("keydown",keyboard);previous?.focus()};
 },[indexOpen]);
 return <section className="work-theatre" id="uygulamalar" ref={section} aria-label={tr?"Uygulama deneyimleri":"App experiences"}>
  <div className="work-stage" data-paused={paused}>
   <div className="work-scene">
    {ready?<ProductArtwork slug={app.slug} paused={paused||indexOpen||!visible}/>:<div className="world-loading"><Image src={cardIcon(app.image)} alt="" width={120} height={120}/></div>}
   </div>
   <div className="work-vignette" aria-hidden="true"/>
   <div className="work-edition" aria-hidden="true"><span>{tr?"UYGULAMALAR":"APPLICATIONS"}</span><b>{String(active+1).padStart(2,"0")}</b><span>SAYBIR STUDIO</span></div>
   <header className="work-toolbar"><span>02 / {tr?"ÜRÜN DÜNYALARI":"PRODUCT WORLDS"}</span><div><button type="button" onClick={()=>setPaused(!paused)} aria-pressed={paused}>{paused?(tr?"Hareketi başlat":"Play motion"):(tr?"Hareketi durdur":"Pause motion")}</button><button ref={indexButton} type="button" aria-expanded={indexOpen} aria-controls="work-index" onClick={()=>setIndexOpen(!indexOpen)}>{tr?"Tüm uygulamalar":"All apps"} <b>{indexOpen?"−":"+"}</b></button></div></header>
   <div className="work-selector"><button type="button" onClick={()=>choose(active-1)} aria-label={tr?"Önceki uygulama":"Previous app"}>←</button><span>{String(active+1).padStart(2,"0")} <i>/ {apps.length}</i></span><button type="button" onClick={()=>choose(active+1)} aria-label={tr?"Sonraki uygulama":"Next app"}>→</button></div>
   <div className="work-filmstrip" ref={filmstrip} aria-label={tr?"Ürün sahneleri":"Product scenes"}>{apps.map((a,i)=><button key={a.slug} type="button" onClick={()=>choose(i)} aria-label={a.name} aria-pressed={active===i}><Image src={cardIcon(a.image)} alt="" width={40} height={40}/><span>{a.name}</span></button>)}</div>
   <div className="work-caption" key={`caption-${app.slug}`} aria-live="polite"><span className="work-category"><Text>{app.category}</Text></span><h2>{app.name}</h2><div className="work-description"><p><Text>{app.description}</Text></p><div className="work-actions"><Link href={`/apps/${app.slug}`}>{tr?"Ürünü keşfet":"Explore product"} ↗</Link></div></div></div>
   <div id="work-index" className="work-index" role="dialog" aria-modal="true" aria-label={tr?"Uygulama seç":"Choose an app"} hidden={!indexOpen}><div className="work-index-heading"><span>{tr?"BİR DÜNYA SEÇ":"CHOOSE A WORLD"}</span><button type="button" onClick={()=>{setIndexOpen(false);indexButton.current?.focus()}}>{tr?"Kapat":"Close"} ×</button></div><div className="work-index-grid">{apps.map((a,i)=><button type="button" key={a.slug} onClick={()=>choose(i)} aria-pressed={i===active}><small>{String(i+1).padStart(2,"0")}</small><span>{a.name}</span><b>↗</b></button>)}</div></div>

  </div>
 </section>
}
