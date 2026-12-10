"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { beat, measureStops, progress } from "./progress";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function focusHeading(target: Element) {
  const h = target.querySelector<HTMLElement>("h1, h2") ?? (target as HTMLElement);
  h.focus({ preventScroll: true });
}

/**
 * Scroll progress (always), plus smooth scroll, heartbeat and one-time heading
 * entrances when motion is allowed. Renders nothing.
 */
export function EkgMotion() {
  useGSAP(() => {
    const root = document.querySelector<HTMLElement>(".ekg");
    if (!root) return;

    const track = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate(self) {
        progress.value = self.progress;
        root.setAttribute("data-progress", self.progress.toFixed(3));
      },
    });

    const measure = () => {
      progress.stops = measureStops();
    };
    measure();
    ScrollTrigger.addEventListener("refresh", measure);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ autoRaf: false, lerp: 0.085, wheelMultiplier: 0.9 });
      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
        progress.velocity = lenis.velocity / 16;
        root.style.setProperty("--beat", beat(time % 1).toFixed(3));
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // In-page links glide with Lenis, then hand focus to the section heading.
      const onClick = (e: MouseEvent) => {
        const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
        const id = a?.getAttribute("href");
        if (!a || !id || id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        a.closest("details")?.removeAttribute("open");
        lenis.scrollTo(target as HTMLElement, { duration: 1.2, onComplete: () => focusHeading(target) });
        history.replaceState(null, "", id);
      };
      document.addEventListener("click", onClick);

      // Each section heading rises once when it arrives.
      gsap.utils.toArray<HTMLElement>(".ekg-stop h2").forEach((h) => {
        gsap.from(h, {
          y: 48,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: h, start: "top 88%", once: true },
        });
      });

      // Photo slots drift a little against the scroll.
      gsap.utils.toArray<HTMLElement>("[data-test=photo-slot]").forEach((el) => {
        gsap.fromTo(el, { y: 36 }, { y: -36, ease: "none", scrollTrigger: { trigger: el, scrub: true } });
      });

      return () => {
        document.removeEventListener("click", onClick);
        gsap.ticker.remove(tick);
        lenis.destroy();
        root.style.removeProperty("--beat");
        progress.velocity = 0;
      };
    });

    return () => {
      ScrollTrigger.removeEventListener("refresh", measure);
      track.kill();
      mm.revert();
    };
  });

  return null;
}
