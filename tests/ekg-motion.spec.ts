import { test, expect } from "@playwright/test";

const prog = (page: import("@playwright/test").Page) =>
  page.locator(".ekg").evaluate((el) => parseFloat(el.getAttribute("data-progress") ?? "0"));
const beatVar = (page: import("@playwright/test").Page) =>
  page.locator("[data-test=beat-dot]").evaluate((el) => (el as HTMLElement).style.getPropertyValue("--beat"));

test("progress rises with scroll", async ({ page }) => {
  await page.goto("/ekg");
  await page.waitForTimeout(800);
  expect(await prog(page)).toBeLessThan(0.02);
  for (let i = 0; i < 4; i++) await page.mouse.wheel(0, 500);
  await page.waitForTimeout(1500);
  expect(await prog(page)).toBeGreaterThan(0.1);
});

test("Lenis runs only when motion is allowed", async ({ browser }) => {
  for (const [reducedMotion, expected] of [["no-preference", true], ["reduce", false]] as const) {
    const ctx = await browser.newContext({ reducedMotion });
    const page = await ctx.newPage();
    await page.goto("/ekg");
    await page.waitForTimeout(800);
    const has = await page.evaluate(() => document.documentElement.classList.contains("lenis"));
    expect(has, reducedMotion).toBe(expected);
    await ctx.close();
  }
});

test("beat pulses only when motion is allowed", async ({ browser }) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto("/ekg");
  await page.waitForTimeout(500);
  const values = new Set<string>();
  for (let i = 0; i < 6; i++) {
    values.add(await beatVar(page));
    await page.waitForTimeout(170);
  }
  expect(values.size).toBeGreaterThan(1);
  await ctx.close();

  const rctx = await browser.newContext({ reducedMotion: "reduce" });
  const rpage = await rctx.newPage();
  await rpage.goto("/ekg");
  await rpage.waitForTimeout(800);
  expect(await beatVar(rpage)).toBe("");
  await rctx.close();
});

test("nav link lands with heading visible", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/ekg");
  await page.waitForTimeout(600);
  await page.locator("nav[aria-label='Meniu principal'] a[href='#ce-facem']").click();
  await page.waitForTimeout(1800);
  const box = await page.locator("#ce-facem h2").boundingBox();
  expect(box).not.toBeNull();
  expect(box!.y).toBeGreaterThanOrEqual(60);
  expect(box!.y + box!.height).toBeLessThanOrEqual(900);
  await expect(page.locator("#ce-facem h2")).toBeFocused();
});
