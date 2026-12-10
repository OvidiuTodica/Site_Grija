"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { beat, measureStops, progress } from "./progress";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Moves keyboard focus to the section's heading, or the section itself. */
function focusTarget(target: Element) {
  const el = target.querySelector<HTMLElement>("h1, h2") ?? (target as HTMLElement);
  if (!el.hasAttribute("tabindex") && el.tabIndex < 0) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

/**
 * Scroll progress and in-page links (always), plus smooth scroll, heartbeat and
 * one-time heading entrances when motion is allowed. Renders nothing.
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

    // Scrolls to a page offset; Lenis glides there when motion is allowed.
    let scrollToY = (y: number, done: () => void) => {
      window.scrollTo({ top: y, behavior: "auto" });
      done();
    };

    // In-page links land with the section's top at the top of the screen (so the
    // camera frames that beat), then hand focus to the heading. Modified clicks
    // (new tab, new window) stay with the browser.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute("href");
      if (!a || !id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      a.closest("details")?.removeAttribute("open");
      const y = Math.min(target.getBoundingClientRect().top + window.scrollY, ScrollTrigger.maxScroll(window));
      scrollToY(y, () => focusTarget(target));
      history.replaceState(null, "", id);
    };
    document.addEventListener("click", onClick);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ autoRaf: false, lerp: 0.085, wheelMultiplier: 0.9 });
      lenis.on("scroll", ScrollTrigger.update);
      const instant = scrollToY;
      scrollToY = (y, done) => lenis.scrollTo(y, { duration: 1.2, onComplete: done });

      // The one beat clock: HTML accents read --beat, the 3D scene reads progress.phase.
      const accents = gsap.utils.toArray<HTMLElement>("[data-test=beat-dot], .ekg .kicker");
      const tick = (time: number) => {
        lenis.raf(time * 1000);
        progress.velocity = lenis.velocity / 16;
        progress.phase = time % 1;
        const b = beat(progress.phase).toFixed(3);
        for (const el of accents) el.style.setProperty("--beat", b);
        if (process.env.NODE_ENV !== "production") {
          const w = window as unknown as { __ekgPhase?: { dom?: number; gl?: number } };
          w.__ekgPhase = { ...w.__ekgPhase, dom: progress.phase };
        }
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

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
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        scrollToY = instant;
        for (const el of accents) el.style.removeProperty("--beat");
        progress.velocity = 0;
      };
    });

    return () => {
      document.removeEventListener("click", onClick);
      ScrollTrigger.removeEventListener("refresh", measure);
      track.kill();
      mm.revert();
    };
  });

  return null;
}
