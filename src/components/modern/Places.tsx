import { placeholder } from "@/content/placeholder";

// Rough positions (viewBox 0..800 x 0..520) of the communes inside a simplified Timiș outline.
export const placeDots = [
  { name: placeholder.places[0], x: 560, y: 300 },
  { name: placeholder.places[1], x: 520, y: 360 },
  { name: placeholder.places[2], x: 620, y: 250 },
];

// A pulse (ECG) that turns into a route through the dots.
export const routeD =
  "M40 300 H150 l18 -40 l22 90 l20 -120 l18 70 H330 C420 300 470 330 520 360 C560 384 580 330 560 300 C545 278 590 262 620 250";

export function Places() {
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
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
          />
          {placeDots.map((p) => (
            <g key={p.name} data-test="route-dot">
              <circle cx={p.x} cy={p.y} r="16" fill="var(--m-accent)" opacity="0.15" />
              <circle cx={p.x} cy={p.y} r="7" fill="var(--m-accent)" />
              <text x={p.x + 18} y={p.y - 14} fontSize="20" fill="var(--m-ink)">
                {p.name}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
