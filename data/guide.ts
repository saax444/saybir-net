import guides from "./guides.json";

export function getGuide(slug: string) {
  return slug === "hilock" || slug === "retro-snake" ? guides[slug] : undefined;
}
