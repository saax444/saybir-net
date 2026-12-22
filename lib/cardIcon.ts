// Varsayılan görsel, yeni eklenen uygulamalarda da çalışır.
const variants = new Set(["bold-block-arcade","carsave-ai","ezan-vakti","hilock","history","kedilik","melodymap","ne-secsem","oduyorum","refrefref","retro-snake","susadim","tartarot","usenme-yap","velomate","vibelens","yemekolay"]);
export function cardIcon(src: string) {
  const name = src.match(/^\/apps\/([^/]+)\.png$/)?.[1];
  return name && variants.has(name) ? `/icons-450/${name}.webp` : src;
}

// Keep small artwork on the cached WebP and reserve originals for larger displays.
export function artworkSources(src: string, sizes: string) {
  const small = cardIcon(src);
  const width = /\/(bold-block-arcade|melodymap|refrefref)\.png$/.test(src) ? 512 : 1024;
  return small === src ? { src } : { src, srcSet: `${small} 450w, ${src} ${width}w`, sizes };
}
