import Link from "next/link";
import { CopyButton, LogoMark } from "@/components/designs/ui";
import { groupIban, org, tel, tiktoks } from "@/components/designs/data";
import { chapters } from "@/components/poveste/chapters";
import { TiktokPop } from "./TiktokPop";

type Pop =
  | { kind: "info"; label: string; title: string; text: string }
  | { kind: "chips"; label: string; title: string; items: string[] }
  | { kind: "steps"; label: string; title: string; items: string[] }
  | { kind: "call"; label: string; title: string; text: string }
  | { kind: "tiktok"; clip: number }
  | { kind: "f230"; label: string; title: string; text: string }
  | { kind: "iban"; label: string; title: string }
  | { kind: "phones"; label: string; title: string; text: string };

/**
 * What pops up at each chapter's stop, in order. Index = chapter index.
 * All facts from docs/content/asociatie-info.md; TikToks are stand-ins.
 */
export const popsByChapter: Pop[][] = [
  // 01 · Zori
  [
    {
      kind: "info",
      label: "Cine suntem",
      title: "Asociația Grijă pentru Viață Timiș",
      text: "Aducem serviciile medicale mai aproape de oameni: în sate și în zonele izolate, acolo unde drumul până la un medic e lung.",
    },
    { kind: "tiktok", clip: 1 },
    {
      kind: "info",
      label: "De unde pornim",
      title: "Gavojdia, județul Timiș",
      text: "Aici e sediul asociației. De aici pornim spre satele din Timiș.",
    },
  ],
  // 02 · Satul
  [
    {
      kind: "info",
      label: "Pentru cine",
      title: "Persoane vulnerabile și comunități dezavantajate",
      text: "Mai ales în mediul rural, unde prevenția și consultul sunt greu de ajuns.",
    },
    {
      kind: "info",
      label: "Fără bariere",
      title: "Și pentru cei fără asigurare",
      text: "Sprijinim inclusiv persoanele fără asigurare medicală.",
    },
    {
      kind: "chips",
      label: "Cum lucrăm",
      title: "Omul e în centru",
      items: ["Te ascultăm", "Respectăm alegerile tale", "Te implicăm în decizii"],
    },
    { kind: "tiktok", clip: 3 },
  ],
  // 03 · Ziua sănătății
  [
    {
      kind: "info",
      label: "Ce facem · 1",
      title: "Campanii de prevenție și screening",
      text: "Venim în sate cu investigații și consult, ca boala să fie prinsă din timp.",
    },
    {
      kind: "info",
      label: "Ce facem · 2",
      title: "Analize medicale",
      text: "Facilităm accesul la analize, fără drumuri lungi până la oraș.",
    },
    {
      kind: "info",
      label: "Ce facem · 3",
      title: "Consultații de specialitate",
      text: "Te ajutăm să ajungi la medicul specialist de care ai nevoie.",
    },
    { kind: "tiktok", clip: 0 },
  ],
  // 04 · După diagnostic
  [
    {
      kind: "call",
      label: "Apel",
      title: "Grijă pentru Viață",
      text: "Ai primit rezultatele? Te ajutăm să înțelegi ce urmează.",
    },
    {
      kind: "steps",
      label: "Pe tot traseul medical",
      title: "Nu rămâi singur cu diagnosticul",
      items: ["Înțelegi rezultatul", "Afli pașii următori", "Găsești medicii și serviciile potrivite"],
    },
    {
      kind: "info",
      label: "Și pentru familie",
      title: "Aproape de pacienți și de cei dragi",
      text: "Informații, încurajare și sprijin în momentele grele.",
    },
    { kind: "tiktok", clip: 2 },
  ],
  // 05 · Împreună
  [
    {
      kind: "f230",
      label: "Formularul 230",
      title: "3,5% din impozit. 0 lei din buzunar.",
      text: `Trimite o parte din impozitul tău spre satele din Timiș. Termen: ${org.deadline230}.`,
    },
    { kind: "iban", label: "Donează", title: "Orice sumă aduce un consult mai aproape" },
    {
      kind: "phones",
      label: "Vino voluntar",
      title: "Vrei să ajuți la o campanie?",
      text: "Sună-ne și îți spunem cum.",
    },
  ],
];

function Head({ label }: { label: string }) {
  return (
    <div className="pop-head">
      <span className="pop-app" aria-hidden="true">
        <LogoMark />
      </span>
      <span className="pop-from">{label}</span>
      <span className="pop-time">acum</span>
    </div>
  );
}

function PopCard({ pop, k }: { pop: Pop; k: number }) {
  if (pop.kind === "tiktok") return <TiktokPop clip={tiktoks[pop.clip]} k={k} />;
  const style = { "--k": k } as React.CSSProperties;
  return (
    <article className="pop" data-kind={pop.kind} style={style}>
      <Head label={pop.label} />
      <h3 className="pop-title">{pop.title}</h3>
      {"text" in pop && <p className="pop-text">{pop.text}</p>}

      {pop.kind === "chips" && (
        <ul className="pop-chips" role="list">
          {pop.items.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      )}
      {pop.kind === "steps" && (
        <ol className="pop-steps" role="list">
          {pop.items.map((s, i) => (
            <li key={s}>
              <b>{i + 1}</b>
              {s}
            </li>
          ))}
        </ol>
      )}
      {pop.kind === "call" && (
        <div className="pop-actions">
          <a className="pop-btn pop-btn-call" href={tel(org.phones[0])}>
            Sună-ne acum
          </a>
        </div>
      )}
      {pop.kind === "f230" && (
        <div className="pop-actions">
          <Link className="pop-btn" href="/formular-230">
            Completează Formularul 230
          </Link>
        </div>
      )}
      {pop.kind === "iban" && (
        <div className="pop-iban">
          <span>{groupIban(org.ibanRon)}</span>
          <CopyButton value={org.ibanRon} label="Copiază IBAN" />
          <small>Cont RON · {org.bank}</small>
        </div>
      )}
      {pop.kind === "phones" && (
        <ul className="pop-phones" role="list">
          {org.phones.map((p) => (
            <li key={p}>
              <a href={tel(p)}>{p}</a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

/** One fixed layer; each chapter's group shows only while that chapter rests on screen. */
export function PopLayer() {
  return (
    <div className="pops">
      {popsByChapter.map((group, i) => (
        <section
          key={i}
          className="pop-group"
          data-pop-group={i}
          data-side={chapters[i]?.side ?? "left"}
          aria-label={`Detalii: ${chapters[i]?.kicker ?? ""}`}
        >
          {group.map((p, k) => (
            <PopCard key={k} pop={p} k={k} />
          ))}
        </section>
      ))}
    </div>
  );
}
