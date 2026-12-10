import { test, expect } from "@playwright/test";

test.describe("/modern sections", () => {
  test("video rail has at least 4 vertical cards", async ({ page }) => {
    await page.goto("/modern");
    const cards = page.locator("[data-test=video-card]");
    expect(await cards.count()).toBeGreaterThanOrEqual(4);
    const box = await cards.first().boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThan(box!.width);
  });

  test("video rail is reachable by keyboard with a visible focus ring", async ({ page }) => {
    await page.goto("/modern");
    const rail = page.locator("[data-test=video-rail]");
    await expect(rail).toHaveAttribute("tabindex", "0");
    await rail.focus();
    const outline = await rail.evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).not.toBe("none");
  });

  test("hero has a visual slot and the places section has a route map", async ({ page }) => {
    await page.goto("/modern");
    await expect(page.locator("[data-test=hero-visual]")).toBeVisible();
    await expect(page.locator("svg[data-test=route-map] [data-test=route-path]")).toHaveCount(1);
  });

  test("donate action is in the nav", async ({ page }) => {
    await page.goto("/modern");
    await expect(page.locator("header").getByRole("link", { name: "Donează" })).toBeVisible();
  });
});
