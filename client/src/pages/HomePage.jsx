import React from "react";
import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/home/HeroSection";
import BrandManifesto from "../components/home/BrandManifesto";
import GrowthEcosystem from "../components/home/GrowthEcosystem";
import FeaturedProjects from "../components/home/FeaturedProjects";
import ServicesShowcase from "../components/home/ServicesShowcase";
import CollaborateSection from "../components/common/CollaborateSection";
import Footer from "../components/layout/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <BrandManifesto />
        <GrowthEcosystem />
        <FeaturedProjects />
        <ServicesShowcase />
        <CollaborateSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;