import { test, expect } from "@playwright/test";

const routes = ["/clasic", "/modern", "/ekg"];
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
        await page.goto(route);
        await page.waitForLoadState("networkidle");
        const fits = await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        );
        expect(fits).toBe(true);
      });

      test("no horizontal overflow after scrolling to the bottom", async ({ page }) => {
        await page.goto(route);
        await page.waitForLoadState("networkidle");
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        await page.waitForTimeout(500);
        const fits = await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        );
        expect(fits).toBe(true);
      });

      test("h1 visible without JS", async ({ browser }) => {
        const context = await browser.newContext({
          javaScriptEnabled: false,
          viewport: { width, height: 900 },
        });
        const page = await context.newPage();
        const res = await page.goto(route);
        expect(res?.status()).toBe(200);
        await expect(page.locator("h1")).toBeVisible();
        await context.close();
      });
    });
  }
}
