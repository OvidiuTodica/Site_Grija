import type { Page } from "@playwright/test";

/**
 * Lowest WCAG contrast ratio of an element's text against what is behind it.
 * Walks up the tree compositing semi-transparent backgrounds. A section whose
 * background is a gradient of --s1/--s2/--s3 counts as each of those three
 * colours, and the worst case wins.
 */
export async function contrastOf(page: Page, selector: string): Promise<number> {
  return page
    .locator(selector)
    .first()
    .evaluate((el) => {
      type RGBA = [number, number, number, number];
      const parse = (c: string): RGBA | null => {
        c = c.trim();
        if (c.startsWith("#")) {
          const h = c.slice(1);
          const n = h.length === 3 ? h.split("").map((x) => x + x).join("") : h;
          return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16)).concat(1) as RGBA;
        }
        const m = c.match(/[\d.]+/g);
        if (!m || m.length < 3) return null;
        return [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]];
      };
      const over = (top: RGBA, under: RGBA): RGBA => {
        const a = top[3];
        return [0, 1, 2].map((i) => top[i] * a + under[i] * (1 - a)).concat(1) as RGBA;
      };
      const lum = (c: RGBA) => {
        const f = (v: number) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        };
        return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
      };
      const ratio = (a: RGBA, b: RGBA) => {
        const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
        return (x + 0.05) / (y + 0.05);
      };

      const layers: RGBA[] = [];
      let bases: RGBA[] = [[255, 255, 255, 1]];
      let node: Element | null = el;
      while (node) {
        const cs = getComputedStyle(node);
        const s1 = cs.getPropertyValue("--s1");
        if (cs.backgroundImage.includes("gradient") && s1) {
          bases = ["--s1", "--s2", "--s3"].map((v) => parse(cs.getPropertyValue(v))!).filter(Boolean);
          break;
        }
        const bg = parse(cs.backgroundColor);
        if (bg && bg[3] > 0.95) {
          bases = [bg];
          break;
        }
        if (bg && bg[3] > 0) layers.push(bg);
        node = node.parentElement;
      }
      const fg = parse(getComputedStyle(el).color)!;
      return Math.min(
        ...bases.map((b) => {
          let back = b;
          for (let i = layers.length - 1; i >= 0; i--) back = over(layers[i], back);
          return ratio(over(fg, back), back);
        }),
      );
    });
}
