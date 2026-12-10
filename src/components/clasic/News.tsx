import { CalendarDays, ArrowRight } from "lucide-react";
import { placeholder } from "@/content/placeholder";
import { SectionTitle } from "./Services";

export function News() {
  return (
    <section id="actiuni" className="bg-[var(--c-bg-alt)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <SectionTitle kicker="Acțiuni" title="Ultimele acțiuni" />
        <ul className="grid gap-6 md:grid-cols-3">
          {placeholder.news.map((n) => (
            <li key={n.title} className="fade-in overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="ph aspect-[16/10]">Foto</div>
              <div className="p-6">
                <p className="flex items-center gap-2 text-sm text-[var(--c-muted)]">
                  <CalendarDays className="size-4" aria-hidden /> {n.date}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{n.title}</h3>
                <p className="mt-2 text-[var(--c-muted)]">{n.text}</p>
                <a href="#" className="mt-4 inline-flex items-center gap-1 font-semibold text-[var(--c-primary-dark)] hover:underline">
                  Citește mai mult <ArrowRight className="size-4" aria-hidden />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
