import guides from "./guides.json";

export function getGuide(slug: string) {
  return Object.prototype.hasOwnProperty.call(guides, slug) ? guides[slug as keyof typeof guides] : undefined;
}
