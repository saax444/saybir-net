import { test, expect } from "@playwright/test";
import guides from "../data/guides.json";
import screens from "../data/product-screens.json";
import { getApp } from "../data/apps";

for (const slug of Object.keys(guides) as Array<keyof typeof guides>) {
  test(`product guide and images agree with catalog: ${slug}`, async ({page}) => {
    const app = getApp(slug)!;
    const guide = guides[slug];
    const tracking: string[] = [];
    page.on("request", r => {
      if (/google-analytics|googletagmanager|doubleclick/.test(r.url())) tracking.push(r.url());
    });
    await page.addInitScript(() => localStorage.setItem("saybir-lang", "tr"));
    const response = await page.goto("/apps/" + slug);
    expect(response?.status()).toBe(200);
    expect(await response!.text()).toContain(guide.h1);
    await expect(page.locator("h1")).toHaveText(guide.h1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", guide.description);
    const schema = JSON.parse((await page.locator('main script[type="application/ld+json"]').textContent())!)["@graph"][0];
    expect(schema.softwareVersion).toBe(app.version);
    expect(schema.description).toBe(guide.description);
    await expect(page.locator("main")).toContainText("Sürüm " + app.version);
    const images = page.locator("main img");
    await expect(images).toHaveCount(screens[slug].length + 1);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((img: HTMLImageElement) => img.decode());
      expect((await image.getAttribute("alt"))?.length).toBeGreaterThan(4);
    }
    expect(tracking).toEqual([]);
  });
}
