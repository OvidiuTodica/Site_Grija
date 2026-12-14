"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  HandHeart,
  HeartPulse,
  HousePlus,
  MapPin,
  Phone,
  PhoneIncoming,
  Route,
  ShieldCheck,
  Stethoscope,
  TestTubes,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CopyButton } from "@/components/designs/ui";
import { faq230, groupIban, org, principles, tel, tiktoks } from "@/components/designs/data";
import { Clip } from "./Clip";

/** One glass widget: s = one column, w = both columns. */
export type Widget = { id: string; size: "s" | "w"; node: React.ReactNode };
export type WidgetGroup = { chapter: number; widgets: Widget[] };

function Eyebrow({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <p className="gw-eye">
      <span className="gw-ico" aria-hidden="true">
        <Icon size={14} strokeWidth={2.2} />
      </span>
      {children}
    </p>
  );
}

/** a small pulse line, drawn as UI (not background) */
function Pulse() {
  return (
    <svg className="gw-pulse" viewBox="0 0 220 44" aria-hidden="true">
      <path d="M0 26h52l8-10 8 10h12l8-22 12 38 9-26 5 10h106" />
    </svg>
  );
}

/**
 * Everything in the widgets is from docs/content/asociatie-info.md or the
 * shared site data; the TikToks are stand-ins. No made-up numbers.
 */
export const widgetGroups: WidgetGroup[] = [
  // 01 · Zori
  {
    chapter: 0,
    widgets: [
      {
        id: "cine",
        size: "w",
        node: (
          <>
            <Eyebrow icon={HeartPulse}>Cine suntem</Eyebrow>
            <h3 className="gw-h">Aducem serviciile medicale mai aproape de oameni.</h3>
            <p className="gw-p">În sate și în zonele izolate, unde prevenția, investigațiile și consultațiile sunt greu de ajuns.</p>
          </>
        ),
      },
      {
        id: "sediu",
        size: "s",
        node: (
          <>
            <Eyebrow icon={MapPin}>Sediu</Eyebrow>
            <p className="gw-big">Gavojdia</p>
            <p className="gw-p">nr. 38, jud. Timiș</p>
            <p className="gw-meta">CIF {org.cif}</p>
          </>
        ),
      },
      {
        id: "clip-drum",
        size: "s",
        node: <Clip clip={tiktoks[1]} />,
      },
      {
        id: "echipa",
        size: "w",
        node: (
          <>
            <Eyebrow icon={Users}>Echipa</Eyebrow>
            <ul className="gw-team" role="list">
              {org.team.map((m) => (
                <li key={m.name}>
                  <span className="gw-avatar" aria-hidden="true">
                    {m.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <span>
                    <b>{m.name}</b>
                    <small>{m.role}</small>
                  </span>
                </li>
              ))}
            </ul>
          </>
        ),
      },
    ],
  },
  // 02 · Satul
  {
    chapter: 1,
    widgets: [
      {
        id: "pentru-cine",
        size: "w",
        node: (
          <>
            <Eyebrow icon={HousePlus}>Pentru cine</Eyebrow>
            <h3 className="gw-h">Persoane vulnerabile și comunități dezavantajate.</h3>
            <p className="gw-p">Mai ales în mediul rural și în zonele greu accesibile.</p>
          </>
        ),
      },
      {
        id: "asigurare",
        size: "s",
        node: (
          <>
            <Eyebrow icon={ShieldCheck}>Fără asigurare?</Eyebrow>
            <p className="gw-big gw-accent">Te ajutăm.</p>
            <p className="gw-p">Sprijinim inclusiv persoanele fără asigurare medicală.</p>
          </>
        ),
      },
      {
        id: "citat",
        size: "s",
        node: (
          <>
            <Eyebrow icon={HandHeart}>Cum lucrăm</Eyebrow>
            <p className="gw-quote">„Fiecare persoană merită să fie ascultată, respectată și implicată.”</p>
          </>
        ),
      },
      {
        id: "principii",
        size: "w",
        node: (
          <>
            <Eyebrow icon={HeartPulse}>Omul e în centru</Eyebrow>
            <ul className="gw-chips" role="list">
              {principles.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </>
        ),
      },
    ],
  },
  // 03 · Ziua sănătății
  {
    chapter: 2,
    widgets: [
      {
        id: "servicii",
        size: "w",
        node: (
          <>
            <Eyebrow icon={Stethoscope}>Ce facem într-o zi de campanie</Eyebrow>
            <ol className="gw-list" role="list">
              <li>
                <b>01</b>Campanii de prevenție și screening
              </li>
              <li>
                <b>02</b>Analize medicale, chiar în sat
              </li>
              <li>
                <b>03</b>Consultații de specialitate
              </li>
              <li>
                <b>04</b>Îndrumare după rezultate
              </li>
            </ol>
          </>
        ),
      },
      {
        id: "ekg",
        size: "s",
        node: (
          <>
            <Eyebrow icon={HeartPulse}>EKG pe loc</Eyebrow>
            <Pulse />
            <p className="gw-p">Boala, prinsă din timp.</p>
          </>
        ),
      },
      {
        id: "clip-camp",
        size: "s",
        node: <Clip clip={tiktoks[0]} />,
      },
      {
        id: "analize",
        size: "w",
        node: (
          <div className="gw-row">
            <span className="gw-tile" aria-hidden="true">
              <TestTubes size={22} />
            </span>
            <span>
              <b className="gw-b">Fără drum până la oraș</b>
              <span className="gw-p">Analizele și consultul vin în căminul cultural din sat.</span>
            </span>
          </div>
        ),
      },
    ],
  },
  // 04 · După diagnostic
  {
    chapter: 3,
    widgets: [
      {
        id: "apel",
        size: "w",
        node: (
          <div className="gw-call">
            <span className="gw-call-ring" aria-hidden="true">
              <PhoneIncoming size={20} />
            </span>
            <span className="gw-call-who">
              <small>Apel · acum</small>
              <b>Grijă pentru Viață</b>
              <span>Ai primit rezultatele? Te ajutăm să înțelegi ce urmează.</span>
            </span>
            <a className="gw-call-btn" href={tel(org.phones[0])} aria-label={`Sună-ne la ${org.phones[0]}`}>
              <Phone size={20} />
            </a>
          </div>
        ),
      },
      {
        id: "traseu",
        size: "w",
        node: (
          <>
            <Eyebrow icon={Route}>Pe tot traseul medical</Eyebrow>
            <ol className="gw-steps" role="list">
              <li>Înțelegi rezultatul</li>
              <li>Afli pașii următori</li>
              <li>Găsești medicii și serviciile potrivite</li>
              <li>Nu rămâi singur pe drum</li>
            </ol>
          </>
        ),
      },
      {
        id: "familie",
        size: "s",
        node: (
          <>
            <Eyebrow icon={Users}>Și pentru familie</Eyebrow>
            <p className="gw-p">Informații, încurajare și sprijin în momentele grele.</p>
          </>
        ),
      },
      {
        id: "clip-acasa",
        size: "s",
        node: <Clip clip={tiktoks[2]} />,
      },
    ],
  },
  // 05 · Împreună
  {
    chapter: 4,
    widgets: [
      {
        id: "230",
        size: "w",
        node: (
          <>
            <Eyebrow icon={FileText}>Formularul 230</Eyebrow>
            <div className="gw-split">
              <p className="gw-num">
                3,5<small>%</small>
              </p>
              <p className="gw-p">
                din impozitul tău, <b>0 lei</b> din buzunar. Termen: {org.deadline230}.
              </p>
            </div>
            <details className="gw-faq">
              <summary>{faq230[0].q}</summary>
              <p>{faq230[0].a}</p>
            </details>
            <Link className="gw-btn" href="/formular-230">
              Completează formularul <ArrowUpRight size={16} />
            </Link>
          </>
        ),
      },
      {
        id: "iban",
        size: "w",
        node: (
          <>
            <Eyebrow icon={HandHeart}>Donează · {org.bank}</Eyebrow>
            <p className="gw-iban">{groupIban(org.ibanRon)}</p>
            <div className="gw-row gw-row-end">
              <span className="gw-meta">Cont RON · {org.name}</span>
              <CopyButton value={org.ibanRon} label="Copiază" className="gw-copy" />
            </div>
          </>
        ),
      },
      {
        id: "voluntar",
        size: "s",
        node: (
          <>
            <Eyebrow icon={Users}>Vino voluntar</Eyebrow>
            <ul className="gw-phones" role="list">
              {org.phones.map((p) => (
                <li key={p}>
                  <a href={tel(p)}>{p}</a>
                </li>
              ))}
            </ul>
          </>
        ),
      },
      {
        id: "faq",
        size: "s",
        node: (
          <>
            <Eyebrow icon={FileText}>{faq230[3].q}</Eyebrow>
            <p className="gw-p">{faq230[3].a}</p>
          </>
        ),
      },
    ],
  },
];
