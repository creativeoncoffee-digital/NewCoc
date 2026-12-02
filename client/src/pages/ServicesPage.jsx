import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Share2,
  Search,
  Palette,
  FileText,
  TrendingUp,
  Sparkles,
  Layers,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ServiceFAQ from "../components/common/ServiceFAQ";
import CollaborateSection from "../components/common/CollaborateSection";
import {
  servicesData,
  generalServiceFaqs,
  approachSteps,
} from "../data/servicesData";

const iconMap = {
  Code2,
  Share2,
  Search,
  Palette,
  FileText,
  TrendingUp,
};

const ServicesPage = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedTopic, setSelectedTopic] = useState("");

  const visibleServices =
    activeFilter === "all"
      ? servicesData
      : servicesData.filter((s) => s.slug === activeFilter);

  const scrollToForm = (topic = "") => {
    if (topic) setSelectedTopic(topic);
    const el = document.getElementById("collaborate-form");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      {/* Editorial Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-gradient-to-b from-[#f3f8ff] via-white to-white">
        <div className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-[#1868db]/10 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-100 text-[#1868db] text-xs font-bold uppercase tracking-wider mb-6 shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              Full-Stack Digital Capabilities
            </span>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-slate-900 leading-[1.04] mb-6">
              Six disciplines. One connected{" "}
              <span className="italic text-[#1868db]">growth system.</span>
            </h1>

            <p className="text-slate-500 text-base sm:text-lg leading-relaxed max-w-2xl">
              Explore our specialized services across engineering, organic
              search, paid media, brand identity, content, and social—each built
              to work independently or compound together.
            </p>
          </motion.div>

          {/* Interactive Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`cursor-pointer px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeFilter === "all"
                  ? "bg-[#0b2559] text-white shadow-md shadow-blue-900/15"
                  : "bg-white border border-blue-100 text-slate-600 hover:border-[#1868db] hover:text-[#1868db]"
              }`}
            >
              All Services (6)
            </button>

            {servicesData.map((s) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => setActiveFilter(s.slug)}
                className={`cursor-pointer px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeFilter === s.slug
                    ? "bg-[#1868db] text-white shadow-md shadow-blue-500/20"
                    : "bg-white border border-blue-100 text-slate-600 hover:border-[#1868db] hover:text-[#1868db]"
                }`}
              >
                {s.shortTitle}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stylized Services Showcase with Sub-Services Preview */}
      <section className="pb-20 md:pb-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleServices.map((service, idx) => {
            const Icon = iconMap[service.iconName] || Layers;

            return (
              <motion.article
                key={service.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group relative rounded-[2rem] bg-[#f8fbff] border border-blue-100/90 p-7 sm:p-9 hover:bg-white hover:border-[#1868db]/45 hover:shadow-[0_24px_60px_rgba(24,104,219,0.1)] transition-all duration-300 flex flex-col justify-between gap-7"
              >
                <div>
                  {/* Top Meta Row */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-blue-100 text-[#1868db] flex items-center justify-center shadow-xs group-hover:bg-[#1868db] group-hover:text-white transition-colors duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1868db] block">
                          0{idx + 1} · {service.eyebrow}
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 leading-tight">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <button
                      onClick={() => navigate(`/services/${service.slug}`)}
                      className="cursor-pointer w-10 h-10 rounded-full bg-white border border-blue-100 text-[#1868db] flex items-center justify-center shrink-0 group-hover:bg-[#1868db] group-hover:text-white group-hover:rotate-12 transition-all duration-300"
                      aria-label={`Explore ${service.title}`}
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Sub-Services Pill Matrix */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 block mb-3">
                      Included Sub-Services
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {service.subServices.map((sub) => (
                        <button
                          key={sub.title}
                          type="button"
                          onClick={() => navigate(`/services/${service.slug}`)}
                          className="cursor-pointer px-3.5 py-1.5 rounded-full bg-white border border-blue-100/90 text-xs font-medium text-slate-700 hover:border-[#1868db] hover:text-[#1868db] transition-colors"
                        >
                          {sub.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-5 border-t border-blue-100/80 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => navigate(`/services/${service.slug}`)}
                    className="group/btn cursor-pointer inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#1868db] text-white text-xs sm:text-sm font-semibold hover:bg-[#0b2559] transition-colors"
                  >
                    <span>Explore {service.shortTitle}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToForm(service.title)}
                    className="cursor-pointer text-xs font-semibold text-slate-500 hover:text-[#1868db] transition-colors"
                  >
                    Quick Quote →
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Our Approach — 4-Step Editorial Band */}
      <section className="py-20 bg-[#081b42] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-sky-300 mb-3">
                <span className="w-2 h-2 rounded-full bg-sky-300" />
                Our Approach
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl leading-tight max-w-xl">
                We focus on how customers discover you, pause, and{" "}
                <span className="italic text-sky-300">decide.</span>
              </h2>
            </div>
            <p className="text-blue-100/70 text-sm sm:text-base max-w-sm">
              Every website, campaign, and creative follows one repeatable
              four-stage execution rhythm.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {approachSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl bg-white/5 border border-white/10 p-6 hover:bg-white/10 hover:border-sky-300/30 transition-all duration-300"
              >
                <span className="font-serif text-3xl text-sky-300 block mb-4">
                  {item.step}
                </span>
                <h3 className="font-semibold text-lg text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-blue-100/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceFAQ
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about partnering with Creative on Coffee."
        faqs={generalServiceFaqs}
        onAskClick={() => scrollToForm("General Agency Inquiry")}
      />

      <CollaborateSection selectedTopic={selectedTopic} />
      <Footer />
    </div>
  );
};

export default ServicesPage;