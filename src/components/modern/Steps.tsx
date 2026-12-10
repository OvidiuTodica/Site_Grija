"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { placeholder } from "@/content/placeholder";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Steps() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-step]");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${window.innerHeight * 1.5}`,
            pin: true,
            scrub: 0.6,
          },
        });
        items.forEach((el, i) => {
          if (i === 0) return;
          tl.fromTo(el, { opacity: 0.5 }, { opacity: 1, duration: 1 }).to(
            items[i - 1],
            { opacity: 0.5, duration: 1 },
            "<",
          );
        });
        gsap.set(items.slice(1), { opacity: 0.5 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="screen bg-[var(--m-surface)]" aria-labelledby="pasi-title">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="kicker">Cum lucrăm</p>
          <h2 id="pasi-title" className="mt-4">
            Titlu secțiune pași
          </h2>
        </div>
        <ol className="grid gap-10">
          {placeholder.steps.map((s, i) => (
            <li key={s.title} data-step className="grid grid-cols-[2.5rem_1fr] gap-4 lg:grid-cols-[4.5rem_1fr] lg:gap-5">
              <span className="text-[2rem] leading-none lg:text-[3.5rem] tracking-[-0.05em] text-[var(--m-accent)]">{i + 1}</span>
              <div>
                <h3 className="text-[clamp(1.6rem,2.4vw,2.2rem)]">{s.title}</h3>
                <p className="mt-2 max-w-md text-[var(--m-muted)]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
