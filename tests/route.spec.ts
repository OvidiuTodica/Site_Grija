import { test, expect } from "@playwright/test";

const path = "svg[data-test=route-map] [data-test=route-path]";
const offset = (page: import("@playwright/test").Page) =>
  page.locator(path).evaluate((el) => parseFloat(getComputedStyle(el).strokeDashoffset));

test.describe("/modern route map", () => {
  test("route is hidden before scrolling and draws on scroll", async ({ page }) => {
    await page.goto("/modern");
    await page.waitForTimeout(800);
    const before = await offset(page);
    expect(before).toBeGreaterThan(0.9);
    await page.locator("svg[data-test=route-map]").scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(1200);
    const after = await offset(page);
    expect(after).toBeLessThan(before - 0.2);
  });

  test("under reduced motion the route is fully drawn from the start", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/modern");
    await page.waitForTimeout(800);
    expect(await offset(page)).toBe(0);
    await context.close();
  });
});
