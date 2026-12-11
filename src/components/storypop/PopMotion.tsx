"use client";

import { useEffect } from "react";

/**
 * Shows the pop-ups of the chapter that is resting on screen. The story
 * (StoryMotion) fades each chapter's words in around its stop; when a
 * chapter's words are fully there, its pop-ups jump in one after another, and
 * they leave as soon as you scroll on. Without the film (reduced motion, data
 * saver) the chapter in view is taken from the story's data-active.
 * Renders nothing.
 */
export function PopMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".poveste");
    const groups = Array.from(document.querySelectorAll<HTMLElement>("[data-pop-group]"));
    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter] [data-card]"));
    const end = document.querySelector<HTMLElement>("[data-story-end]");
    if (!root || !groups.length) return;

    let current = -2;
    let raf = 0;
    const pick = () => {
      // past the story (footer on screen): nothing pops
      if (end && end.getBoundingClientRect().top < window.innerHeight * 0.6) return -1;
      const driven = cards.some((c) => c.style.opacity !== "");
      if (driven) {
        let best = -1;
        let max = 0.9; // words almost fully in = the picture is resting
        cards.forEach((c, i) => {
          const o = parseFloat(c.style.opacity);
          if (o >= max) {
            max = o;
            best = i;
          }
        });
        return best;
      }
      return Number(root.dataset.active ?? 0);
    };
    const loop = () => {
      const next = pick();
      if (next !== current) {
        current = next;
        groups.forEach((g, i) => g.toggleAttribute("data-on", i === next));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return null;
}
