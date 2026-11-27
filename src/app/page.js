import Hero from "@/components/sections/Hero";
import TrustSection from "@/components/sections/TrustSection";
import SelectedWork from "@/components/sections/SelectedWork";
import Services from "@/components/sections/Services";
import WhyWebLiss from "@/components/sections/WhyWebLiss";
import Process from "@/components/sections/Process";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustSection />
      <SelectedWork />
      <Services />
      <WhyWebLiss />
      <Process />
      <FAQ />
      {/* Espace temporaire pour tester le scroll, à supprimer ensuite */}
      <div className="h-screen" />
    </main>
  );
}