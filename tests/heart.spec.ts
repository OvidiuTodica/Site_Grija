import { test, expect } from "@playwright/test";

const visual = "[data-test=hero-visual]";

test.describe("/modern hero heart", () => {
  test("reduced motion shows the poster and no canvas", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/modern");
    await expect(page.locator(`${visual} [data-test=heart-poster]`)).toBeVisible();
    await page.waitForTimeout(2500);
    await expect(page.locator(`${visual} canvas`)).toHaveCount(0);
    await context.close();
  });

  test("no WebGL shows the poster without errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.addInitScript(() => {
      const proto = HTMLCanvasElement.prototype as unknown as {
        getContext: (type: string, ...rest: unknown[]) => unknown;
      };
      const orig = proto.getContext;
      proto.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
        if (String(type).startsWith("webgl")) return null;
        return orig.call(this, type, ...rest);
      };
    });
    await page.goto("/modern");
    await page.waitForTimeout(2500);
    await expect(page.locator(`${visual} [data-test=heart-poster]`)).toBeVisible();
    await expect(page.locator(`${visual} canvas`)).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test("with WebGL and motion allowed, the 3D canvas mounts", async ({ page }) => {
    await page.goto("/modern");
    await expect(page.locator(`${visual} canvas`)).toHaveCount(1, { timeout: 15_000 });
  });
});
