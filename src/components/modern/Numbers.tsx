"use client";

import { placeholder } from "@/content/placeholder";
import { useCountUp } from "./useCountUp";

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, value: shown } = useCountUp<HTMLElement>(value);
  return (
    <li className="border-t border-[var(--m-ink)] pt-6">
      <strong ref={ref} className="block text-[clamp(3.25rem,5vw,4.75rem)] font-normal leading-none tracking-[-0.05em] tabular-nums">
        {shown}
        {suffix}
      </strong>
      <span className="mt-4 block text-[var(--m-muted)]">{label}</span>
    </li>
  );
}

export function Numbers() {
  return (
    <section id="despre" className="screen" aria-labelledby="cifre-title">
      <div className="wrap">
        <p className="kicker">În cifre</p>
        <h2 id="cifre-title" className="mt-4 max-w-3xl">
          Titlu secțiune cifre
        </h2>
        <ul className="mt-16 grid gap-10 md:grid-cols-3">
          {placeholder.stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </ul>
      </div>
    </section>
  );
}
