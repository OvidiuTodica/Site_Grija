"use client";

import { useRef } from "react";
import { placeholder } from "@/content/placeholder";

/** Vertical "TikTok" clips, scrolled sideways by buttons, keyboard or touch. */
export function Rail() {
  const rail = useRef<HTMLUListElement>(null);
  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 24 : 280;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * w, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <>
      <div className="mt-8 flex gap-2">
        <button type="button" onClick={() => step(-1)} aria-label="Clip anterior" className="btn btn-glass !px-0 size-[54px]">
          ←
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Clip următor" className="btn btn-glass !px-0 size-[54px]">
          →
        </button>
      </div>
      <ul ref={rail} data-test="video-rail" tabIndex={0} aria-label="Clipuri video" className="rail mt-8">
        {placeholder.videos.map((v) => (
          <li key={v} data-test="video-card" className="phone">
            {/* Client slot: short vertical clip (MP4) + poster, muted autoplay when in view. */}
            <div className="phone-screen slot !rounded-[23px] !border-0 !text-white/60">{v}</div>
          </li>
        ))}
      </ul>
    </>
  );
}
