import { test, expect } from "@playwright/test";

test.describe("/clasic", () => {
  test("has a Donează link in the header", async ({ page }) => {
    await page.goto("/clasic");
    await expect(
      page.locator("header").getByRole("link", { name: "Donează" }),
    ).toBeVisible();
  });

  test("shows 4 service cards", async ({ page }) => {
    await page.goto("/clasic");
    await expect(page.locator("[data-test=service-card]")).toHaveCount(4);
  });

  test("content stays visible with reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/clasic");
    const card = page.locator("[data-test=service-card]").first();
    await card.scrollIntoViewIfNeeded();
    await expect(card).toHaveCSS("opacity", "1");
    await context.close();
  });
});
