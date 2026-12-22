// Varsayılan görsel, yeni eklenen uygulamalarda da çalışır.
const variants = new Set(["bold-block-arcade","carsave-ai","ezan-vakti","hilock","history","kedilik","melodymap","ne-secsem","oduyorum","refrefref","retro-snake","susadim","tartarot","usenme-yap","velomate","vibelens","yemekolay"]);
export function cardIcon(src: string) {
  const name = src.match(/^\/apps\/([^/]+)\.png$/)?.[1];
  return name && variants.has(name) ? `/icons-450/${name}.webp` : src;
}
