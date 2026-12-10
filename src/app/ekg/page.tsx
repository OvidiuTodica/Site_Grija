import { Bricolage_Grotesque } from "next/font/google";
import "@/components/ekg/ekg.css";
import { Nav } from "@/components/ekg/Nav";
import { EkgMotion } from "@/components/ekg/motion/EkgMotion";
import { EkgBackground } from "@/components/ekg/EkgBackground";
import { About, Closing, Footer, Hero, Places, Services, Videos } from "@/components/ekg/Sections";

const font = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  variable: "--font-ekg",
});

export default function EkgPage() {
  return (
    <div className={`ekg ${font.variable}`} data-progress="0.000">
      <EkgBackground />
      <EkgMotion />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Places />
        <Videos />
        <About />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
