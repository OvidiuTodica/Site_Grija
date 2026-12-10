"use client";

import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Fraction (0..1) along `path` nearest to (x, y). */
function fractionAt(path: SVGPathElement, x: number, y: number) {
  const total = path.getTotalLength();
  let best = 0;
  let bestD = Infinity;
  for (let i = 0; i <= 240; i++) {
    const p = path.getPointAtLength((total * i) / 240);
    const d = (p.x - x) ** 2 + (p.y - y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = i / 240;
    }
  }
  return best;
}

/**
 * Draws `[data-test=route-path]` inside `svg` as the section scrolls, and lights each
 * `[data-test=route-dot]` (with data-x/data-y) when the line reaches it.
 * Without JS or under reduced motion the route stays fully drawn.
 */
export function usePulseRoute(svg: RefObject<SVGSVGElement | null>) {
  useGSAP(
    () => {
      const el = svg.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const path = el.querySelector<SVGPathElement>("[data-test=route-path]");
        if (!path) return;
        const dots = Array.from(el.querySelectorAll<SVGGElement>("[data-test=route-dot]")).map((g) => ({
          g,
          at: fractionAt(path, Number(g.dataset.x), Number(g.dataset.y)),
        }));
        gsap.set(path, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(dots.map((d) => d.g), { opacity: 0.2 });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 45%",
            scrub: 0.5,
            onUpdate: (self) => {
              for (const d of dots) {
                gsap.to(d.g, { opacity: self.progress >= d.at ? 1 : 0.2, duration: 0.3, overwrite: true });
              }
            },
          },
        });
      });
      return () => mm.revert();
    },
    { scope: svg },
  );
}
