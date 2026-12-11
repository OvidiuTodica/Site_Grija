import Link from "next/link";
import { Fraunces, Figtree } from "next/font/google";
import "@/components/designs/shared.css";
import "./storypop.css";
import { StoryHero } from "@/components/designs/StoryHero";
import { CopyButton, LogoMark } from "@/components/designs/ui";
import { groupIban, org, tel } from "@/components/designs/data";
import { PopLayer } from "./pops";
import { PopMotion } from "./PopMotion";

const display = Fraunces({ subsets: ["latin", "latin-ext"], axes: ["opsz", "SOFT"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin", "latin-ext"], variable: "--font-body" });

export const fontClasses = `${display.variable} ${body.variable}`;

export function TopBar() {
  return (
    <header className="sp-top">
      <Link className="sp-brand" href="/">
        <LogoMark />
        <span>
          Grijă pentru <b>Viață</b>
        </span>
      </Link>
      <nav className="sp-top-links" aria-label="Principal">
        <Link className="sp-link" href="/formular-230">
          Formular 230
        </Link>
        <a className="sp-cta" href="#contact">
          Donează
        </a>
      </nav>
    </header>
  );
}

/**
 * The scroll story with its details popping up over it, chapter by chapter.
 * The story itself (film, stills, words, stops) is untouched; the pop-ups sit
 * in a layer above it as glass cards (the "carduri" look the owner chose).
 */
export function StoryPopPage() {
  return (
    <div className={`sp ${fontClasses}`} data-skin="carduri">
      <a className="skip" href="#contact">
        Sari la contact și donații
      </a>
      <TopBar />
      <main>
        <StoryHero />
        <PopLayer />

        {/* the end: plain HTML, works with no film, no motion and no WebGL */}
        <section id="contact" className="sp-end" data-story-end>
          <div className="sp-end-in">
            <p className="sp-kicker">Fii alături de noi</p>
            <h2>Donează, redirecționează 3,5% sau sună-ne.</h2>
            <div className="sp-end-grid">
              <div>
                <h3>Cont RON · {org.bank}</h3>
                <p className="sp-mono">
                  {groupIban(org.ibanRon)} <CopyButton value={org.ibanRon} />
                </p>
                <h3>Cont EUR</h3>
                <p className="sp-mono">
                  {groupIban(org.ibanEur)} <CopyButton value={org.ibanEur} />
                </p>
              </div>
              <div>
                <h3>Telefon</h3>
                <ul>
                  {org.phones.map((p) => (
                    <li key={p}>
                      <a href={tel(p)}>{p}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Formularul 230</h3>
                <p>3,5% din impozitul tău, fără niciun leu în plus. Termen: {org.deadline230}.</p>
                <Link className="sp-cta" href="/formular-230">
                  Completează Formularul 230
                </Link>
              </div>
            </div>
            <footer className="sp-foot">
              <p>
                {org.name} · CIF {org.cif} · {org.address}
              </p>
              <p>{org.team.map((m) => `${m.name}, ${m.role.toLowerCase()}`).join(" · ")}</p>
            </footer>
          </div>
        </section>
      </main>
      <PopMotion />
    </div>
  );
}
