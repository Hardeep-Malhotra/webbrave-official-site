import React from "react";
import TopUtilityBar from "../components/layout/TopUtilityBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import FloatingActions from "../components/layout/FloatingActions";
import ContactHero from "../components/sections/contact/ContactHero";
import ContactInfoCards from "../components/sections/contact/ContactInfoCards";
import InquiryForm from "../components/sections/contact/InquiryForm";
import DiscoveryCallBanner from "../components/sections/contact/DiscoveryCallBanner";

export default function Contact() {
  return <>
    <TopUtilityBar />
    <Navbar />
    <main className="min-h-screen overflow-hidden bg-[#FCF8FF] text-[#171542]">
      <ContactHero />
      <ContactInfoCards />
      <InquiryForm />
      <DiscoveryCallBanner />
    </main>
    <Footer />
    <FloatingActions />
  </>;
}
