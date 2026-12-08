import TopUtilityBar from "../components/layout/TopUtilityBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import FloatingActions from "../components/layout/FloatingActions";

import ServicesHero from "../components/sections/services/ServicesHero";
import ServicesGrid from "../components/sections/services/ServicesGrid";
import FindYourFit from "../components/sections/services/FindYourFit";
import ProcessSteps from "../components/sections/services/ProcessSteps";
import ServicesCTA from "../components/sections/services/ServicesCTA";

export default function Services() {
  return (
    <>
      <TopUtilityBar />
      <Navbar />
      <main className="overflow-hidden bg-[#fcf8ff] text-[#171542]">
        <ServicesHero />
        <ServicesGrid />
        <FindYourFit />
        <ProcessSteps />
        <ServicesCTA />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
