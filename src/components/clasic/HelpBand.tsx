import { HandHeart, HeartHandshake } from "lucide-react";
import { placeholder } from "@/content/placeholder";
import { SectionTitle } from "./Services";

const icons = [HandHeart, HeartHandshake];

export function HelpBand() {
  return (
    <section id="implica-te" className="bg-[var(--c-primary-soft)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <SectionTitle kicker="Implică-te" title="Cum poți ajuta" />
        <ul className="grid gap-6 md:grid-cols-2">
          {placeholder.help.map((h, i) => {
            const Icon = icons[i];
            return (
              <li key={h.title} className="fade-in flex flex-col items-start gap-4 rounded-2xl bg-white p-8 shadow-sm sm:flex-row">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[var(--c-accent)] text-white">
                  <Icon className="size-7" aria-hidden />
                </span>
                <div>
                  <h3 className="text-2xl font-bold">{h.title}</h3>
                  <p className="mt-2 text-[var(--c-muted)]">{h.text}</p>
                  <a href="#" className="btn btn-primary mt-5">
                    {h.cta}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
