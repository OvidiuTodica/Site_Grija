import { ArrowRight, Users } from "lucide-react";
import { placeholder } from "@/content/placeholder";

export function Hero() {
  const h = placeholder.hero;
  return (
    <section id="despre" className="bg-[var(--c-primary-soft)]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-3 font-semibold text-[var(--c-primary-dark)]">{h.kicker}</p>
          <h1 className="text-4xl font-bold md:text-5xl">{h.title}</h1>
          <p className="mt-5 max-w-prose text-[var(--c-muted)]">{h.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={h.primary.href} className="btn btn-primary">
              {h.primary.label} <ArrowRight className="size-4" aria-hidden />
            </a>
            <a href={h.secondary.href} className="btn btn-outline">
              {h.secondary.label}
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="ph aspect-[4/3] rounded-2xl">Foto</div>
          <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lg">
            <span className="grid size-10 place-items-center rounded-full bg-[var(--c-primary-soft)] text-[var(--c-primary-dark)]">
              <Users className="size-5" aria-hidden />
            </span>
            <span className="text-sm leading-tight">
              <strong className="block text-lg">120+</strong>
              Etichetă scurtă
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
