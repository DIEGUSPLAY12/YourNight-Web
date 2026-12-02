import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { StepsSection } from "@/components/sections/StepsSection";
import { ScoreboardSection } from "@/components/sections/ScoreboardSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { BottomCTA } from "@/components/sections/BottomCTA";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    // overflow-x-clip (not hidden) so position: sticky keeps working inside sections
    <main id="main" className="flex min-h-screen flex-col bg-background overflow-x-clip">
      <HeroSection />        {/* What it is + primary CTA */}
      <FeaturesSection />    {/* Journal, game, chat, offline */}
      <StepsSection />       {/* How a night runs, phase by phase */}
      <ScoreboardSection />  {/* How points and rankings work */}
      <TrustSection />       {/* Privacy and responsibility */}
      <Pricing />            {/* Free */}
      <FAQ />                {/* Remaining doubts */}
      <BottomCTA />          {/* Final push */}
      <ContactSection />     {/* Notify me / questions */}
      <Footer />
    </main>
  );
}
