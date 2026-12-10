import { test, expect } from "@playwright/test";
import { contrastOf } from "./helpers/contrast";

const ids = ["acasa", "ce-facem", "actiuni", "din-teren", "despre", "implica-te"];

test("ekg sections follow the day", async ({ page }) => {
  await page.goto("/ekg");
  const got = await page.locator(".ekg-stop").evaluateAll((els) => els.map((e) => e.id));
  expect(got).toEqual(ids);
});

test.describe("/ekg without motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("reduced motion: no canvas, every stop has a coloured background", async ({ page }) => {
    await page.goto("/ekg");
    await page.waitForTimeout(2500);
    await expect(page.locator("canvas")).toHaveCount(0);
    const bgs = await page
      .locator(".ekg-stop")
      .evaluateAll((els) => els.map((e) => getComputedStyle(e).backgroundImage));
    expect(bgs).toHaveLength(6);
    for (const b of bgs) expect(b).toContain("gradient");
  });

  test("text meets AA on each stop", async ({ page }) => {
    await page.goto("/ekg");
    for (const id of ids) {
      const heading = `#${id} :is(h1, h2)`;
      const body = `#${id} p:not(.kicker)`;
      expect(await contrastOf(page, heading), `${id} heading`).toBeGreaterThanOrEqual(3);
      expect(await contrastOf(page, body), `${id} text`).toBeGreaterThanOrEqual(4.5);
    }
  });
});

test.describe("/ekg phone menu", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test("phone menu targets exist", async ({ page }) => {
    await page.goto("/ekg");
    await page.locator("[data-test=mobile-menu] summary").click();
    const links = page.locator("[data-test=mobile-menu] a[href^='#']");
    await expect(links.first()).toBeVisible();
    const hrefs = await links.evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    expect(hrefs.length).toBeGreaterThanOrEqual(5);
    for (const h of hrefs) await expect(page.locator(h)).toHaveCount(1);
  });
});

test.describe("ekg nav on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test("every nav control sits inside the screen", async ({ page }) => {
    await page.goto("/ekg");
    const outside = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-test=ekg-nav] a, [data-test=ekg-nav] summary"))
        .filter((el) => el.offsetParent !== null && el.closest("ul") === null)
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.left < 0 || r.right > window.innerWidth)
        .map((r) => Math.round(r.right)),
    );
    expect(outside).toEqual([]);
  });
});

test("Shift+Tab upward never hides focus under the fixed nav", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/ekg");
  await page.locator("footer a").last().focus();
  const navBottom = await page.locator("[data-test=ekg-nav] .bar").evaluate((el) => el.getBoundingClientRect().bottom);
  const hidden: string[] = [];
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press("Shift+Tab");
    await page.waitForTimeout(120);
    const r = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el.closest("[data-test=ekg-nav]")) return null;
      const b = el.getBoundingClientRect();
      return { top: b.top, name: el.textContent?.trim().slice(0, 20) ?? el.tagName };
    });
    // 8px: the focus ring (3px outline + 3px offset) and a little air.
    if (r && r.top - 8 < navBottom) hidden.push(`${r.name} @${Math.round(r.top)}`);
  }
  expect(hidden).toEqual([]);
});
