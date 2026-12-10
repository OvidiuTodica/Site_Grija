import { Schibsted_Grotesk } from "next/font/google";
import "@/components/modern/modern.css";
import { Nav } from "@/components/modern/Nav";
import { Hero } from "@/components/modern/Hero";
import { HeartVisual } from "@/components/modern/heart/HeartVisual";
import { Services } from "@/components/modern/Services";
import { Places } from "@/components/modern/Places";
import { VideoRail } from "@/components/modern/VideoRail";
import { Numbers } from "@/components/modern/Numbers";
import { Steps } from "@/components/modern/Steps";
import { Closing } from "@/components/modern/Closing";
import { Footer } from "@/components/modern/Footer";

const font = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-modern" });

export default function ModernPage() {
  return (
    <div className={`modern ${font.variable}`}>
      <Nav />
      <main>
        <Hero visual={<HeartVisual />} />
        <Services />
        <Places />
        <VideoRail />
        <Numbers />
        <Steps />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
