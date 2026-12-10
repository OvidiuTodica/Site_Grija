import type { CSSProperties, ReactNode } from "react";
import { placeholder } from "@/content/placeholder";
import { placeDots, routeD } from "@/components/modern/route";
import { stops } from "./day";
import { Rail } from "./Rail";

/** Shown only without the 3D line: one heartbeat joining this section to the next. */
function EcgDivider() {
  return (
    <svg data-test="ekg-divider" className="ekg-divider" viewBox="0 0 560 48" aria-hidden>
      <path
        d="M0 30 H220 l10 -8 l10 8 h12 l8 6 l12 -34 l12 40 l8 -12 h16 c10 0 14 -10 24 -10 s14 10 24 10 H560"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Stop({ index, labelledBy, children }: { index: number; labelledBy: string; children: ReactNode }) {
  const s = stops[index];
  const style = { "--s1": s.sky[0], "--s2": s.sky[1], "--s3": s.sky[2] } as CSSProperties;
  return (
    <section id={s.id} data-stop={index} data-ink={s.ink} className="ekg-stop" style={style} aria-labelledby={labelledBy}>
      {children}
      {index < stops.length - 1 && <EcgDivider />}
    </section>
  );
}

export function Hero() {
  const h = placeholder.hero;
  return (
    <Stop index={0} labelledBy="ekg-hero-title">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div data-enter>
          <p className="kicker">{h.kicker}</p>
          <h1 id="ekg-hero-title" className="mt-6" tabIndex={-1}>
            {h.title}
          </h1>
          <p className="lead mt-7">{h.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={h.primary.href} className="btn btn-solid">
              {h.primary.label} <span aria-hidden>→</span>
            </a>
            <a href={h.secondary.href} className="btn btn-glass">
              {h.secondary.label}
            </a>
          </div>
        </div>
        {/* Client slot: hero photo (portrait), people at a caravan stop. */}
        <div data-test="photo-slot" data-slot="hero" className="slot hidden aspect-[4/5] lg:grid">
          Foto
        </div>
      </div>
    </Stop>
  );
}

export function Services() {
  return (
    <Stop index={1} labelledBy="ekg-ce-facem-title">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="kicker">Ce facem</p>
          <h2 id="ekg-ce-facem-title" className="mt-5" tabIndex={-1}>
            Titlu secțiune servicii
          </h2>
          <p className="lead mt-6">Un paragraf scurt care leagă serviciile între ele. Text provizoriu.</p>
          {/* Client slot: photo of a consultation. */}
          <div data-test="photo-slot" data-slot="servicii" className="slot mt-10 aspect-[16/10]">
            Foto
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {placeholder.services.map((s, i) => (
            <li key={s.title} className="ekg-card p-7">
              <span className="text-sm font-semibold tabular-nums text-[var(--e-teal)]">0{i + 1}</span>
              <h3 className="mt-6">{s.title}</h3>
              <p className="mt-3 text-[var(--e-muted)]">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Stop>
  );
}

export function Places() {
  return (
    <Stop index={2} labelledBy="ekg-locuri-title">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="kicker">Unde am fost</p>
          <h2 id="ekg-locuri-title" className="mt-5" tabIndex={-1}>
            Titlu secțiune locuri
          </h2>
          <p className="lead mt-6">O frază despre comunele în care am ajuns până acum. Text provizoriu.</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {placeDots.map((p) => (
              <li key={p.name} className="ekg-card !rounded-full px-4 py-2 text-[0.95rem] font-medium">
                {p.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="ekg-card p-4 sm:p-6">
          <svg viewBox="0 0 800 520" className="w-full" role="img" aria-label={`Hartă cu traseul: ${placeholder.places.join(", ")}`}>
            <path
              d="M120 120 L300 60 L470 80 L640 70 L740 160 L720 300 L760 420 L560 470 L380 450 L210 470 L90 380 L60 240 Z"
              fill="rgb(255 255 255 / 0.55)"
              stroke="rgb(16 38 45 / 0.18)"
              strokeWidth="2"
            />
            <path d={routeD} fill="none" stroke="var(--e-teal)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            {placeDots.map((p) => (
              <g key={p.name}>
                <circle cx={p.x} cy={p.y} r="18" fill="#e7705e" opacity="0.25" />
                <circle cx={p.x} cy={p.y} r="8" fill="#e7705e" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </Stop>
  );
}

export function Videos() {
  return (
    <Stop index={3} labelledBy="ekg-video-title">
      <div className="w-full">
        <div className="wrap">
          <p className="kicker">Din teren</p>
          <h2 id="ekg-video-title" className="mt-5" tabIndex={-1}>
            Titlu secțiune video
          </h2>
          <p className="lead mt-6">Clipuri scurte de la acțiuni. Text provizoriu.</p>
        </div>
        <div className="wrap">
          <Rail />
        </div>
      </div>
    </Stop>
  );
}

export function About() {
  return (
    <Stop index={4} labelledBy="ekg-despre-title">
      <div className="wrap">
        <p className="kicker">Despre noi</p>
        <h2 id="ekg-despre-title" className="mt-5 max-w-4xl" tabIndex={-1}>
          Titlu secțiune cifre și pași
        </h2>
        <p className="lead mt-6">O frază despre cine suntem și cum lucrăm. Text provizoriu.</p>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {placeholder.stats.map((s) => (
            <li key={s.label} className="ekg-card p-7">
              <strong className="block text-[clamp(3rem,6vw,5rem)] font-extrabold leading-none tracking-[-0.05em] tabular-nums">
                {s.value}
                {s.suffix}
              </strong>
              <span className="mt-3 block text-[var(--e-muted)]">{s.label}</span>
            </li>
          ))}
        </ul>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {placeholder.steps.map((s, i) => (
            <li key={s.title} className="ekg-card p-7">
              <span className="grid size-10 place-items-center rounded-full bg-[var(--e-ink)] font-semibold text-white">{i + 1}</span>
              <h3 className="mt-6">{s.title}</h3>
              <p className="mt-2 text-[var(--e-muted)]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Stop>
  );
}

export function Closing() {
  return (
    <Stop index={5} labelledBy="ekg-ajuta-title">
      <div className="wrap">
        <div className="ekg-card is-night p-8 md:p-14">
          <p className="kicker">Implică-te</p>
          <h2 id="ekg-ajuta-title" className="mt-5 max-w-4xl text-[clamp(2.6rem,6.4vw,6rem)]" tabIndex={-1}>
            Titlu mare pentru final
          </h2>
          <p className="lead mt-6">Un rând despre cum poți ajuta. Text provizoriu.</p>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {placeholder.help.map((h, i) => (
              <li key={h.title}>
                <a
                  href="#"
                  className={`group flex h-full flex-col justify-between gap-10 rounded-[24px] p-8 transition-transform duration-300 hover:-translate-y-0.5 ${
                    i === 0 ? "bg-[#ffd2b8] text-[var(--e-night)]" : "border border-white/20 bg-white/10"
                  }`}
                >
                  <span>
                    <span className="block text-[clamp(1.8rem,3vw,2.5rem)] font-bold tracking-[-0.03em]">{h.title}</span>
                    <span className={`mt-3 block max-w-sm ${i === 0 ? "text-[#24434c]" : "text-white/80"}`}>{h.text}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 font-semibold">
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
      </div>
    </Stop>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="relative bg-[var(--e-night)] text-white/80">
      <div className="wrap grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-bold tracking-tight text-white">{placeholder.brand}</p>
          <p className="mt-3 max-w-xs">O frază despre asociație. Text provizoriu.</p>
        </div>
        <nav aria-label="Linkuri subsol">
          <ul className="space-y-2">
            {placeholder.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2">
          <li>contact@exemplu.ro</li>
          <li>Localitate, Timiș</li>
        </ul>
      </div>
      <p className="wrap border-t border-white/10 py-6 text-sm">© {placeholder.brand}</p>
    </footer>
  );
}
