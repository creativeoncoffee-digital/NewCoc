import React from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import AboutHero from "../components/about/AboutHero";
import OurStory from "../components/about/OurStory";
import MissionAndVision from "../components/about/MissionAndVision";
import CoreValues from "../components/about/CoreValues";
import OurApproach from "../components/about/OurApproach";
import WhyChooseUs from "../components/about/WhyChooseUs";
import CollaborateSection from "../components/common/CollaborateSection";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <AboutHero />
        <OurStory />
        <MissionAndVision />
        <CoreValues />
        <OurApproach />
        <WhyChooseUs />

        {/* Drop your Team component here later whenever ready */}

        <CollaborateSection selectedTopic="Agency Partnership / General Inquiry" />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;