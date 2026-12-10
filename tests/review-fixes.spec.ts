import { test, expect } from "@playwright/test";
import { contrastOf } from "./helpers/contrast";

test("/modern stays usable when the 3D chunk fails to load", async ({ page }) => {
  await page.route(/react-three|three_build|three\.module/, (route) => route.abort());
  await page.goto("/modern");
  await page.waitForTimeout(3000);
  await expect(page.getByRole("link", { name: "Donează" }).first()).toBeVisible();
  await expect(page.locator("[data-test=heart-poster]")).toBeVisible();
  await expect(page.locator("h1")).toBeVisible();
});

test("/clasic buttons and kickers meet WCAG AA contrast", async ({ page }) => {
  await page.goto("/clasic");
  expect(await contrastOf(page, "header a:has-text('Donează')")).toBeGreaterThanOrEqual(4.5);
  expect(await contrastOf(page, "#ce-facem p")).toBeGreaterThanOrEqual(4.5);
});

test.describe("/modern phone menu", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test("a menu opens and every nav target exists", async ({ page }) => {
    await page.goto("/modern");
    await page.getByText("Meniu", { exact: true }).click();
    const links = page.locator("[data-test=mobile-menu] a[href^='#']");
    await expect(links.first()).toBeVisible();
    const hrefs = await links.evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    expect(hrefs.length).toBeGreaterThanOrEqual(5);
    for (const h of hrefs) await expect(page.locator(h)).toHaveCount(1);
  });
});
