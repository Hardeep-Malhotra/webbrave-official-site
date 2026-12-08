import React from "react";
import TopUtilityBar from "../components/layout/TopUtilityBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import FloatingActions from "../components/layout/FloatingActions";
import CoursesHero from "../components/sections/courses/CoursesHero";
import ProgramTracks from "../components/sections/courses/ProgramTracks";
import LearningJourney from "../components/sections/courses/LearningJourney";
import WhyWebBrave from "../components/sections/courses/WhyWebBrave";
import WhoCanJoin from "../components/sections/courses/WhoCanJoin";
import CoursesFAQ from "../components/sections/courses/CoursesFAQ";
import AdmissionsForm from "../components/sections/courses/AdmissionsForm";

export default function Courses() {
  return (
    <>
      <TopUtilityBar />
      <Navbar />
      <main className="min-h-screen overflow-hidden bg-[#FCF8FF] text-[#171542]">
        <CoursesHero />
        <ProgramTracks />
        <LearningJourney />
        <WhyWebBrave />
        <WhoCanJoin />
        <CoursesFAQ />
        <AdmissionsForm />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
