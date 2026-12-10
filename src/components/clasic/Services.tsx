import { Activity, HeartPulse, Stethoscope, Truck } from "lucide-react";
import { placeholder } from "@/content/placeholder";

const icons = [Stethoscope, HeartPulse, Activity, Truck];

export function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="font-semibold text-[var(--c-primary-dark)]">{kicker}</p>
      <h2 className="mt-2 text-3xl font-bold md:text-4xl">{title}</h2>
      <span className="mx-auto mt-4 block h-1 w-16 rounded bg-[var(--c-accent)]" aria-hidden />
    </div>
  );
}

export function Services() {
  return (
    <section id="ce-facem" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
      <SectionTitle kicker="Ce facem" title="Titlu secțiune servicii" />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {placeholder.services.map((s, i) => {
          const Icon = icons[i % icons.length];
          return (
            <li
              key={s.title}
              data-test="service-card"
              className="fade-in rounded-2xl border border-[var(--c-line)] bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-[var(--c-primary-soft)] text-[var(--c-primary-dark)]">
                <Icon className="size-7" aria-hidden />
              </span>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-[var(--c-muted)]">{s.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
