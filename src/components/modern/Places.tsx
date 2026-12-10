"use client";

import { useRef } from "react";
import { placeholder } from "@/content/placeholder";
import { usePulseRoute } from "./usePulseRoute";

// Stylized positions (viewBox 0..800 x 0..520), spread for legibility; not to scale.
export const placeDots = [
  { name: placeholder.places[0], x: 450, y: 250 },
  { name: placeholder.places[1], x: 560, y: 370 },
  { name: placeholder.places[2], x: 670, y: 190 },
];

// A pulse (ECG) that turns into a route through the dots.
export const routeD =
  "M30 270 H130 l18 -40 l22 90 l20 -120 l18 70 H290 C360 270 390 250 450 250 C520 250 500 362 560 370 C620 378 630 250 670 190";

export function Places() {
  const svg = useRef<SVGSVGElement>(null);
  usePulseRoute(svg);
  return (
    <section id="actiuni" className="screen" aria-labelledby="locuri-title">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="kicker">Unde am fost</p>
          <h2 id="locuri-title" className="mt-4">
            Titlu secțiune locuri
          </h2>
          <p className="lead mt-6">O frază despre comunele în care am ajuns până acum. Text provizoriu.</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {placeDots.map((p) => (
              <li key={p.name} className="rounded-full border border-[var(--m-line)] px-4 py-2 text-[0.95rem]">
                {p.name}
              </li>
            ))}
          </ul>
        </div>
        <svg
          ref={svg}
          data-test="route-map"
          viewBox="0 0 800 520"
          className="w-full"
          role="img"
          aria-label={`Hartă cu traseul: ${placeholder.places.join(", ")}`}
        >
          <path
            d="M120 120 L300 60 L470 80 L640 70 L740 160 L720 300 L760 420 L560 470 L380 450 L210 470 L90 380 L60 240 Z"
            fill="var(--m-surface)"
            stroke="var(--m-line)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            data-test="route-path"
            d={routeD}
            fill="none"
            stroke="var(--m-accent)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
          />
          {placeDots.map((p) => (
            <g key={p.name} data-test="route-dot" data-x={p.x} data-y={p.y}>
              <circle cx={p.x} cy={p.y} r="16" fill="var(--m-accent)" opacity="0.15" />
              <circle cx={p.x} cy={p.y} r="7" fill="var(--m-accent)" />
              <text
                x={p.x + 20}
                y={p.y + 7}
                fontSize="22"
                fill="var(--m-ink)"
                stroke="var(--m-surface)"
                strokeWidth="8"
                strokeLinejoin="round"
                paintOrder="stroke"
              >
                {p.name}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
