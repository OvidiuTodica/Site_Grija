import type { Metadata } from "next";
import Image from "next/image";
import "@/components/designs/shared.css";
import "@/components/designs/a/a.css";
import "@/components/storypop/storypop.css";
import { MotionA } from "@/components/designs/a/MotionA";
import { Formular230 } from "@/components/designs/Formular230";
import { TopBar, fontClasses } from "@/components/storypop/StoryPopPage";
import { org } from "@/components/designs/data";

export const metadata: Metadata = {
  title: "Formularul 230 — Grijă pentru Viață",
  description: "Redirecționează 3,5% din impozit către Asociația Grijă pentru Viață Timiș. Nu te costă nimic.",
};

export default function Formular230Page() {
  return (
    <div className={`da sp ${fontClasses}`}>
      <a className="skip" href="#online">
        Sari la conținut
      </a>
      <TopBar />
      <div className="a-f230-bg" aria-hidden="true">
        <Image src="/story/test/05-furtuna-ekg-v2.png" alt="" fill sizes="100vw" priority />
      </div>
      <main className="a-f230">
        <Formular230 />
      </main>
      <footer className="sp-foot sp-foot-solo">
        <p>
          {org.name} · CIF {org.cif} · {org.address}
        </p>
      </footer>
      <MotionA />
    </div>
  );
}
