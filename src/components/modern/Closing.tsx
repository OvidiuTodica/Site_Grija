import { placeholder } from "@/content/placeholder";

export function Closing() {
  return (
    <section id="implica-te" className="screen" aria-labelledby="ajuta-title">
      <div className="wrap">
        <p className="kicker">Implică-te</p>
        <h2 id="ajuta-title" className="mt-4 max-w-4xl text-[clamp(2.6rem,7vw,6.5rem)]">
          Titlu mare pentru final
        </h2>
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {placeholder.help.map((h, i) => (
            <li key={h.title}>
              <a
                href="#"
                className={`group flex h-full flex-col justify-between gap-12 rounded-[24px] p-8 transition-transform duration-300 hover:-translate-y-0.5 md:p-10 ${
                  i === 0 ? "bg-[var(--m-ink)] text-white" : "bg-[var(--m-surface)]"
                }`}
              >
                <div>
                  <h3 className="text-[clamp(1.8rem,3vw,2.6rem)]">{h.title}</h3>
                  <p className={`mt-3 max-w-sm ${i === 0 ? "text-white/75" : "text-[var(--m-muted)]"}`}>{h.text}</p>
                </div>
                <span className="inline-flex items-center gap-2 font-medium">
                  {h.cta}
                  <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                    →
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
