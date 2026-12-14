import type { Metadata } from "next";
import { StoryPopPage } from "@/components/storypop/StoryPopPage";

export const metadata: Metadata = {
  title: "Grijă pentru Viață Timiș — sănătatea începe cu prevenția",
  description:
    "Asociația Grijă pentru Viață Timiș aduce prevenția, analizele și consultul medical mai aproape de satele din Timiș, inclusiv pentru cei fără asigurare.",
};

/** The scroll story, with each chapter's details as liquid-glass widgets and a glass dock (chosen 2026-12-14). */
export default function Home() {
  return <StoryPopPage />;
}
