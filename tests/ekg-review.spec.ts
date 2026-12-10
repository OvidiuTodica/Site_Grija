import { test, expect, type Page } from "@playwright/test";

const sceneOn = (page: Page) =>
  expect(page.locator(".ekg")).toHaveAttribute("data-scene", "on", { timeout: 20_000 });

test("resizing across the phone breakpoint does not leak GPU geometry", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/ekg");
  await sceneOn(page);
  await page.waitForTimeout(800);
  const geos = () =>
    page.evaluate(() => (window as unknown as { __ekgGl?: { memory: { geometries: number } } }).__ekgGl?.memory.geometries ?? -1);
  const start = await geos();
  expect(start).toBeGreaterThan(0);
  for (let i = 0; i < 3; i++) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(900);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(900);
  }
  expect(await geos()).toBeLessThanOrEqual(start + 1);
});

test("the beat is written to its accents, not the page root", async ({ page }) => {
  await page.goto("/ekg");
  await page.waitForTimeout(800);
  expect(await page.locator(".ekg").evaluate((el) => (el as HTMLElement).style.getPropertyValue("--beat"))).toBe("");
  const values = new Set<string>();
  for (let i = 0; i < 6; i++) {
    values.add(await page.locator("[data-test=beat-dot]").evaluate((el) => (el as HTMLElement).style.getPropertyValue("--beat")));
    await page.waitForTimeout(170);
  }
  expect(values.size).toBeGreaterThan(1);
});

test("one beat clock drives the page accents and the 3D pulse", async ({ page }) => {
  await page.goto("/ekg");
  await sceneOn(page);
  await page.waitForTimeout(1500);
  for (let i = 0; i < 3; i++) {
    const d = await page.evaluate(() => {
      const w = window as unknown as { __ekgPhase?: { dom?: number; gl?: number } };
      const p = w.__ekgPhase;
      if (p?.dom === undefined || p?.gl === undefined) return 1;
      const x = Math.abs(p.dom - p.gl) % 1;
      return Math.min(x, 1 - x);
    });
    expect(d).toBeLessThan(0.12);
    await page.waitForTimeout(230);
  }
});

test.describe("phone with the 3D sky", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test("nav bar and glass buttons do not blur over the moving sky", async ({ page }) => {
    await page.goto("/ekg");
    await sceneOn(page);
    const filters = await page.evaluate(() =>
      [".ekg-nav .bar", ".btn-glass"].map((s) => getComputedStyle(document.querySelector(s)!).backdropFilter),
    );
    expect(filters).toEqual(["none", "none"]);
  });
});

test.describe("landscape phone", () => {
  test.use({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true });
  test("gets the light 3D settings", async ({ page }) => {
    await page.goto("/ekg");
    await sceneOn(page);
    await expect(page.locator("[data-test=ekg-bg]")).toHaveAttribute("data-quality", "lite");
  });
});

test("Contact link hands keyboard focus to the footer", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/ekg");
  await page.waitForTimeout(600);
  await page.locator("nav[aria-label='Meniu principal'] a[href='#contact']").click();
  await page.waitForTimeout(2000);
  expect(await page.evaluate(() => Boolean(document.activeElement?.closest("#contact")))).toBe(true);
});

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`nav link puts the section top at the top of the screen (${reducedMotion})`, async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion, viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto("/ekg");
    await page.waitForTimeout(600);
    await page.locator("nav[aria-label='Meniu principal'] a[href='#actiuni']").click();
    await page.waitForTimeout(2000);
    const top = await page.locator("#actiuni").evaluate((el) => el.getBoundingClientRect().top);
    expect(Math.abs(top)).toBeLessThanOrEqual(2);
    await ctx.close();
  });
}

test("Ctrl+click on a section link is left to the browser", async ({ page }) => {
  await page.goto("/ekg");
  await page.waitForTimeout(800);
  const prevented = await page.evaluate(() => {
    const a = document.querySelector("nav[aria-label='Meniu principal'] a[href='#actiuni']")!;
    let flag = false;
    const spy = (e: Event) => {
      flag = e.defaultPrevented;
      e.preventDefault();
    };
    window.addEventListener("click", spy, { once: true });
    a.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: true }));
    return flag;
  });
  expect(prevented).toBe(false);
});

test.describe("phone menu under reduced motion", () => {
  test.use({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  test("closes after a link is chosen", async ({ page }) => {
    await page.goto("/ekg");
    await page.locator("[data-test=mobile-menu] summary").click();
    await page.locator("[data-test=mobile-menu] a[href='#despre']").click();
    await page.waitForTimeout(400);
    await expect(page.locator("[data-test=mobile-menu]")).not.toHaveAttribute("open", "");
  });
});

test.describe("static fallback", () => {
  test.use({ reducedMotion: "reduce" });
  test("an ECG divider links the sections", async ({ page }) => {
    await page.goto("/ekg");
    const dividers = page.locator("[data-test=ekg-divider]");
    await expect(dividers).toHaveCount(5);
    await expect(dividers.first()).toBeVisible();
  });
});

test("no ECG divider while the 3D line is on", async ({ page }) => {
  await page.goto("/ekg");
  await sceneOn(page);
  await expect(page.locator("[data-test=ekg-divider]").first()).toBeHidden();
});
