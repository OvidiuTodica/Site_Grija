import type { Metadata } from "next";
import Image from "next/image";
import { Fraunces, Figtree } from "next/font/google";
import "@/components/poveste/poveste.css";
import { chapters } from "@/components/poveste/chapters";
import { StoryMotion } from "@/components/poveste/StoryMotion";

const display = Fraunces({ subsets: ["latin", "latin-ext"], axes: ["opsz", "SOFT"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin", "latin-ext"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Grijă pentru Viață — povestea (test)",
  description: "Test de pagină-poveste: o zi, de la zori până noaptea.",
};

const phones = ["0728 550 566", "0735 310 105", "0733 073 212"];

export default function PovestePage() {
  return (
    <div className={`poveste ${display.variable} ${body.variable}`} data-active="0">
      <StoryMotion />

      <div className="stage" aria-hidden="true">
        {chapters.map((c, i) => (
          <div key={c.id} className="layer" data-layer={i} style={{ "--pos": c.pos } as React.CSSProperties}>
            <Image src={c.image} alt="" fill sizes="100vw" priority={i === 0} />
          </div>
        ))}
        {/* the story film, drawn frame by frame; StoryMotion loads it only when motion is allowed */}
        <canvas className="film" />
        <div className="shade shade-l" />
        <div className="shade shade-r" />
      </div>

      <header className="top">
        <a className="brand" href="#zori">
          <svg viewBox="0 0 32 28" aria-hidden="true">
            <path d="M16 27 3.6 15.2A7.6 7.6 0 0 1 16 5.4a7.6 7.6 0 0 1 12.4 9.8Z" />
            <path className="beat" d="M1 15h8l2-3 2 3h2l2-8 3 14 2-9 1 3h9" />
          </svg>
          <span>Grijă pentru Viață</span>
        </a>
        <a className="cta" href="#ajuta">Donează</a>
      </header>

      <ol className="dots" aria-hidden="true">
        {chapters.map((c, i) => (
          <li key={c.id} data-dot={i} />
        ))}
      </ol>

      <main>
        {chapters.map((c, i) => (
          <section
            key={c.id}
            id={c.id}
            className="chapter"
            data-chapter={i}
            data-side={c.side}
            aria-label={c.kicker}
            // seconds of film to the next resting scene: sets how much scroll the move takes
            style={{ "--travel": i < chapters.length - 1 ? chapters[i + 1].at - c.at : 0 } as React.CSSProperties}
          >
            <div className="card" data-card>
              <p className="kicker">{c.kicker}</p>
              {i === 0 ? <h1>{c.title}</h1> : <h2>{c.title}</h2>}
              <p className="lead">{c.text}</p>
              {i === 0 && <p className="hint">Derulează ca să vezi povestea</p>}
            </div>
            <p className="sr-only">{c.alt}</p>
          </section>
        ))}

        <section id="ajuta" className="help">
          <div className="help-in">
            <p className="kicker">Cum poți ajuta</p>
            <h2>Fii alături de noi.</h2>
            <p className="lead">
              Fiecare donație, fiecare oră de voluntariat aduce un consult mai aproape de cineva care altfel nu
              l-ar avea.
            </p>

            <div className="ways">
              <article>
                <h3>Donează</h3>
                <dl>
                  <dt>Cont RON</dt>
                  <dd>RO89 BTRL RONC RT0D G445 3301</dd>
                  <dt>Cont EUR</dt>
                  <dd>RO36 BTRL EURC RT0G 4453 301</dd>
                  <dt>Titular</dt>
                  <dd>Asociația Grijă pentru Viață Timiș</dd>
                </dl>
              </article>
              <article>
                <h3>Sună-ne</h3>
                <ul>
                  {phones.map((p) => (
                    <li key={p}>
                      <a href={`tel:${p.replaceAll(" ", "")}`}>{p}</a>
                    </li>
                  ))}
                </ul>
              </article>
              <article>
                <h3>Vino voluntar</h3>
                <p>Sună-ne și îți spunem cum poți ajuta la următoarea campanie din satele Timișului.</p>
                <a className="cta" href={`tel:${phones[0].replaceAll(" ", "")}`}>
                  Vreau să ajut
                </a>
              </article>
            </div>
          </div>

          <footer className="foot">
            <p>Asociația Grijă pentru Viață Timiș · CIF 55390580</p>
            <p>com. Gavojdia, nr. 38, jud. Timiș, România</p>
            <p>Zimbrean Amalia, președinte · Sava Daniela, vicepreședinte · Stoica Ofelia, secretar</p>
          </footer>
        </section>
      </main>
    </div>
  );
}
