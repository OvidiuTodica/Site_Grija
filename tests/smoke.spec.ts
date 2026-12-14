import { test, expect } from "@playwright/test";

const routes = ["/", "/formular-230"];
const widths = [390, 1440];

for (const route of routes) {
  for (const width of widths) {
    test.describe(`${route} @ ${width}px`, () => {
      test.use({ viewport: { width, height: 900 } });

      test("renders h1", async ({ page }) => {
        const res = await page.goto(route);
        expect(res?.status()).toBe(200);
        await expect(page.locator("h1")).toBeVisible();
      });

      test("no horizontal overflow", async ({ page }) => {
        await page.goto(route, { waitUntil: "load" });
        const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
        expect(fits).toBe(true);
      });

      test("no horizontal overflow after scrolling to the bottom", async ({ page }) => {
        await page.goto(route, { waitUntil: "load" });
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        await page.waitForTimeout(500);
        const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
        expect(fits).toBe(true);
      });

      test("h1 visible without JS", async ({ browser }) => {
        const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width, height: 900 } });
        const page = await context.newPage();
        const res = await page.goto(route);
        expect(res?.status()).toBe(200);
        await expect(page.locator("h1")).toBeVisible();
        await context.close();
      });
    });
  }
}

test.describe("homepage glass widgets", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("the first chapter's widgets show at the start and are gone at the end", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    await expect(page.locator('.gc[data-chapter="0"]')).toHaveAttribute("data-on", "");
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expect(page.locator(".gc[data-on]")).toHaveCount(0);
  });

  test("the dock offers call, 230 and donate", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    const dock = page.locator("nav.gd");
    await expect(dock.locator('a[href^="tel:"]')).toBeVisible();
    await expect(dock.locator('a[href="/formular-230"]')).toBeVisible();
    await dock.getByRole("button", { name: "Donează" }).click();
    await expect(page.locator("#gd-give")).toContainText("RO89 BTRL RONC RT0D G445 3301");
  });

  test("donation details work without JS", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("#contact")).toContainText("RO89 BTRL RONC RT0D G445 3301");
    await expect(page.locator('#contact a[href^="tel:"]').first()).toBeVisible();
    await context.close();
  });
});
