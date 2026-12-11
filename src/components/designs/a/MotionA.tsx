"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);

/**
 * Design A motion: words light up, cards stack, phones pop up, stories slide
 * sideways, the 3,5% counts up, the form's fields light one by one.
 * Under reduced motion nothing runs and everything is visible.
 */
export function MotionA() {
  useGSAP(() => {
    // Once the story ends, keep its last clip (the storm with the pulse) behind the content.
    const story = document.querySelector(".poveste");
    if (story && document.querySelector(".a-after")) {
      ScrollTrigger.create({
        trigger: ".a-after",
        start: "top 55%",
        onEnter: () => story.setAttribute("data-active", "4"),
      });
    }

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1 · mission: words light up as you read
      const words = q(".a-mission .w");
      if (words.length)
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.06,
            ease: "none",
            scrollTrigger: { trigger: ".a-mission-text", start: "top 78%", end: "bottom 42%", scrub: true },
          },
        );

      // 2 · stacked cards: the one underneath steps back
      const cards = q(".a-card");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        const inner = card.querySelector(".a-card-in");
        if (!next || !inner) return;
        gsap.to(inner, {
          scale: 0.92,
          filter: "brightness(0.5)",
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 25%", scrub: true },
        });
      });

      // 3 · phones pop up from below, one after another
      if (q(".a-phone").length)
        gsap.from(".a-phone", {
          y: 180,
          opacity: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: "back.out(1.3)",
          scrollTrigger: { trigger: ".a-phones", start: "top 85%", toggleActions: "play none none reverse" },
        });

      // 4 · generic pop-ups
      const pops = q("[data-pop]");
      if (pops.length) {
        gsap.set(pops, { opacity: 0, y: 48, scale: 0.96 });
        ScrollTrigger.batch(pops, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.1, ease: "back.out(1.5)" }),
        });
      }

      // 5 · 3,5% counts up
      const count = document.querySelector<HTMLElement>("[data-count]");
      if (count) {
        const v = { n: 0 };
        gsap.to(v, {
          n: 3.5,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: count, start: "top 80%", once: true },
          onUpdate: () => {
            count.textContent = `${v.n.toFixed(1).replace(".", ",")}%`;
          },
        });
      }

      // 6 · the form's four fields light up in order
      const rows = q(".f-sheet [data-pin]");
      if (rows.length)
        gsap.fromTo(
          rows,
          { "--hl": 0 },
          {
            "--hl": 1,
            stagger: 0.45,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: { trigger: ".f-sheet", start: "top 70%", toggleActions: "play none none reverse" },
          },
        );
    });

    // 7 · stories slide sideways while you scroll down (wide screens only; phones swipe)
    mm.add("(min-width: 761px) and (prefers-reduced-motion: no-preference)", () => {
      const track = document.querySelector<HTMLElement>(".a-track");
      const sec = document.querySelector<HTMLElement>(".a-hscroll");
      if (!track || !sec) return;
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    });
  });

  return null;
}
