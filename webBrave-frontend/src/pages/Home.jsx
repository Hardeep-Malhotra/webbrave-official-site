import TopUtilityBar from "../components/layout/TopUtilityBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import FloatingActions from "../components/layout/FloatingActions";

import HeroSection from "../components/sections/home/HeroSection";
import KeywordMarquee from "../components/sections/home/KeywordMarquee";
import SolveForYouTabs from "../components/sections/home/SolveForYouTabs";
import ServicesCarousel from "../components/sections/home/ServicesCarousel";
import HowWeWork from "../components/sections/home/HowWeWork";
import FeaturedProjects from "../components/sections/home/FeaturedProjects";
import AcademyHighlight from "../components/sections/home/AcademyHighlight";
import FAQAccordion from "../components/common/FAQAccordion";
import CTABanner from "../components/common/CTABanner";

export default function Home() {
  return (
    <>
      <TopUtilityBar />
      <Navbar />
      <main>
        <HeroSection />
        <KeywordMarquee />
        <SolveForYouTabs />
        <ServicesCarousel />
        <HowWeWork />
        <FeaturedProjects />
        <AcademyHighlight />
        <FAQAccordion />
        <CTABanner />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
