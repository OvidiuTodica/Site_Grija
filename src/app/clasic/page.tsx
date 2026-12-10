import { Montserrat, Open_Sans } from "next/font/google";
import "@/components/clasic/clasic.css";
import { Header } from "@/components/clasic/Header";
import { Hero } from "@/components/clasic/Hero";
import { Services } from "@/components/clasic/Services";
import { Stats } from "@/components/clasic/Stats";
import { News } from "@/components/clasic/News";
import { Partners } from "@/components/clasic/Partners";
import { HelpBand } from "@/components/clasic/HelpBand";
import { Footer } from "@/components/clasic/Footer";

const head = Montserrat({ subsets: ["latin", "latin-ext"], variable: "--font-clasic-head" });
const body = Open_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-clasic-body" });

export default function ClasicPage() {
  return (
    <div className={`clasic ${head.variable} ${body.variable}`}>
      <Header />
      <main>
        <Hero />
        <Services />
        <Stats />
        <News />
        <Partners />
        <HelpBand />
      </main>
      <Footer />
    </div>
  );
}
