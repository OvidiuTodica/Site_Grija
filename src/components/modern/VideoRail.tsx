"use client";

import { useRef } from "react";
import { placeholder } from "@/content/placeholder";

export function VideoRail() {
  const rail = useRef<HTMLUListElement>(null);
  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 24 : 300;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  return (
    <section className="screen bg-[var(--m-dark)] text-white" aria-labelledby="video-title">
      <div className="w-full">
        <div className="wrap flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker !text-[#6fc3cc]">Din teren</p>
            <h2 id="video-title" className="mt-4">
              Titlu secțiune video
            </h2>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => step(-1)} aria-label="Video anterior" className="btn btn-ghost !border-white/25 !text-white !px-0 size-[52px]">
              ←
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Video următor" className="btn btn-ghost !border-white/25 !text-white !px-0 size-[52px]">
              →
            </button>
          </div>
        </div>
        <ul
          ref={rail}
          data-test="video-rail"
          tabIndex={0}
          aria-label="Clipuri video"
          className="rail mt-10"
        >
          {placeholder.videos.map((v) => (
            <li key={v} data-test="video-card" className="phone">
              {/* Client slot: short vertical clip (MP4) + poster, muted autoplay when in view. */}
              <div className="phone-screen ph !bg-[#1d3139] !text-white/60">{v}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
