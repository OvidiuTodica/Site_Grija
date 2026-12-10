import { test, expect, type Page } from "@playwright/test";

/** WCAG contrast ratio of an element's text colour on its first opaque background. */
async function contrastOf(page: Page, selector: string) {
  return page.locator(selector).first().evaluate((el) => {
    const parse = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number);
    const lum = ([r, g, b]: number[]) => {
      const f = (v: number) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const fg = parse(getComputedStyle(el).color);
    let node: Element | null = el;
    let bg = [255, 255, 255];
    while (node) {
      const c = parse(getComputedStyle(node).backgroundColor);
      if (c.length >= 3 && (c[3] ?? 1) > 0.95) {
        bg = c;
        break;
      }
      node = node.parentElement;
    }
    const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
    return (a + 0.05) / (b + 0.05);
  });
}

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
