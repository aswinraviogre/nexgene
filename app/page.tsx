import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HeroAndBentoSection } from "./components/sections/HeroAndBentoSection";
import { AwarenessAndWhySection } from "./components/sections/AwarenessAndWhySection";
import { SolutionsAndCapabilitiesSection } from "./components/sections/SolutionsAndCapabilitiesSection";
import { DomainsFaqCtaSection } from "./components/sections/DomainsFaqCtaSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f3f1ff] text-[#0f0f0f]">
      <Navbar darkHero />
      <main className="flex-1">
        <HeroAndBentoSection />
        <AwarenessAndWhySection />
        <SolutionsAndCapabilitiesSection />
        <DomainsFaqCtaSection />
      </main>
      <Footer />
    </div>
  );
}
