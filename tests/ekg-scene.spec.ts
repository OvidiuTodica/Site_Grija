import { test, expect } from "@playwright/test";

test("scene mounts and the page switches to the transparent sections", async ({ page }) => {
  await page.goto("/ekg");
  await expect(page.locator("[data-test=ekg-bg] canvas")).toHaveCount(1, { timeout: 15_000 });
  await expect(page.locator(".ekg")).toHaveAttribute("data-scene", "on", { timeout: 15_000 });
});

test("camera follows scroll", async ({ page }) => {
  await page.goto("/ekg");
  await expect(page.locator(".ekg")).toHaveAttribute("data-scene", "on", { timeout: 15_000 });
  await page.waitForTimeout(800);
  const camZ = () => page.evaluate(() => (window as unknown as { __ekgCam?: number }).__ekgCam ?? NaN);
  const before = await camZ();
  expect(Number.isFinite(before)).toBe(true);
  for (let i = 0; i < 6; i++) await page.mouse.wheel(0, 500);
  await page.waitForTimeout(1800);
  expect(await camZ()).toBeLessThan(before - 0.5);
});

test("reduced motion: no canvas", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/ekg");
  await page.waitForTimeout(2500);
  await expect(page.locator("canvas")).toHaveCount(0);
  await ctx.close();
});

test("no WebGL: no canvas, no errors", async ({ page }) => {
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
  await page.goto("/ekg");
  await page.waitForTimeout(2500);
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("3D chunk blocked keeps the page", async ({ page }) => {
  await page.route(/react-three|three_build|three\.module/, (route) => route.abort());
  await page.goto("/ekg");
  await page.waitForTimeout(3000);
  await expect(page.getByRole("link", { name: "Donează" }).first()).toBeVisible();
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator(".ekg")).not.toHaveAttribute("data-scene", "on");
});
