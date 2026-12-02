import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Code2,
  Share2,
  Search,
  Palette,
  FileText,
  TrendingUp,
  Layers,
  CheckCircle2,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ServiceFAQ from "../components/common/ServiceFAQ";
import CollaborateSection from "../components/common/CollaborateSection";
import { servicesData, approachSteps } from "../data/servicesData";

const iconMap = {
  Code2,
  Share2,
  Search,
  Palette,
  FileText,
  TrendingUp,
};

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [selectedTopic, setSelectedTopic] = useState("");

  const service =
    servicesData.find((item) => item.slug === slug) || servicesData[0];

  const otherServices = servicesData.filter(
    (item) => item.slug !== service.slug
  );

  const ServiceIcon = iconMap[service.iconName] || Layers;

  useEffect(() => {
    setSelectedTopic(service.title);
  }, [service.title]);

  const handleDiscuss = (topic) => {
    setSelectedTopic(topic);
    const el = document.getElementById("collaborate-form");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      {/* Split Editorial Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-gradient-to-br from-[#eef5ff] via-white to-[#f6faff]">
        {/* Ambient Glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-[32rem] h-[32rem] rounded-full bg-[#1868db]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-sky-300/15 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium mb-8">
            <Link to="/" className="hover:text-[#1868db] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              to="/services"
              className="hover:text-[#1868db] transition-colors"
            >
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#1868db] font-semibold">
              {service.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-blue-100 text-[#1868db] text-xs font-bold uppercase tracking-wider mb-6 shadow-xs">
                <ServiceIcon className="w-4 h-4" />
                <span>{service.eyebrow}</span>
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] text-slate-900 leading-[1.04] mb-6">
                {service.heroHeadline}
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                {service.description}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handleDiscuss(service.title)}
                  className="group cursor-pointer inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#1868db] text-white text-sm font-semibold shadow-lg shadow-blue-500/25 hover:bg-[#0b2559] transition-all duration-300"
                >
                  <span>{service.navCta}</span>
                  <span className="w-8 h-8 rounded-full bg-white text-[#1868db] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/projects")}
                  className="cursor-pointer px-6 py-3 rounded-full bg-white border border-blue-200 text-slate-700 text-sm font-semibold hover:border-[#1868db] hover:text-[#1868db] transition-colors"
                >
                  See Client Results
                </button>
              </div>
            </motion.div>

            {/* Right Outcome Summary Card */}
            <motion.div
              key={`${service.slug}-card`}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-[2rem] bg-gradient-to-br from-[#081b42] via-[#0e2e6d] to-[#1868db] text-white p-7 sm:p-9 shadow-[0_24px_60px_rgba(11,37,89,0.2)] relative overflow-hidden">
                <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-sky-300/20 blur-2xl" />

                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky-300 block mb-2">
                  Service Snapshot
                </span>
                <h2 className="font-serif text-3xl mb-6">{service.title}</h2>

                {/* 3 Key Stats */}
                <div className="grid grid-cols-3 gap-3 mb-7">
                  {service.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md p-3.5"
                    >
                      <div className="font-serif text-2xl sm:text-3xl text-white">
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-blue-100/80 leading-tight mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Jump Sub-service checklist */}
                <div className="space-y-2 pt-4 border-t border-white/15">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-200/80 block mb-2">
                    Core Focus Areas
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {service.subServices.map((sub) => (
                      <div
                        key={sub.title}
                        className="flex items-center gap-2 text-xs text-blue-50/90"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                        <span className="truncate">{sub.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specialized Sub-Services Grid — Redesigned Editorial Cards */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#1868db] block mb-3">
                Specialized Capabilities
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-slate-900 leading-tight">
                {service.title}{" "}
                <span className="italic text-[#1868db]">Solutions</span>
              </h2>
            </div>
            <p className="text-slate-500 text-sm sm:text-base max-w-md">
              Select any specialized capability below to discuss scope,
              timelines, and custom deliverables with our team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.subServices.map((sub, idx) => (
              <motion.div
                key={sub.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-[1.75rem] bg-[#f8fbff] border border-blue-100/90 p-7 hover:bg-white hover:border-[#1868db]/45 hover:shadow-[0_22px_50px_rgba(24,104,219,0.1)] transition-all duration-300 flex flex-col justify-between gap-6 overflow-hidden"
              >
                {/* Animated Top Accent Bar on Hover */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#1868db] to-sky-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="px-3 py-1 rounded-full bg-white border border-blue-100 text-[#1868db] text-[11px] font-bold uppercase tracking-wider">
                      {sub.tag}
                    </span>
                    <span className="font-serif text-2xl text-blue-200 group-hover:text-[#1868db] transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[1.7rem] text-slate-900 leading-snug mb-3 group-hover:text-[#0b2559] transition-colors">
                    {sub.title}
                  </h3>

                  <p className="text-slate-500 text-sm leading-relaxed">
                    {sub.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDiscuss(`${service.title} — ${sub.title}`)}
                  className="group/cta cursor-pointer w-full py-3 px-4 rounded-xl bg-white border border-blue-100 text-slate-800 text-xs sm:text-sm font-semibold flex items-center justify-between group-hover:bg-[#1868db] group-hover:text-white group-hover:border-[#1868db] transition-all duration-300"
                >
                  <span>Discuss Project</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Execution Ribbon */}
      <section className="py-16 bg-[#f6f9ff] border-y border-blue-100/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {approachSteps.map((step) => (
              <div key={step.step} className="space-y-2">
                <span className="text-xs font-bold tracking-widest text-[#1868db]">
                  STEP {step.step}
                </span>
                <h4 className="font-semibold text-slate-900 text-base">
                  {step.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service-Specific FAQ */}
      <ServiceFAQ
        title="Frequently Asked Questions"
        subtitle={`Everything you need to know about our ${service.title.toLowerCase()} services.`}
        faqs={service.faqs}
        onAskClick={() => handleDiscuss(service.title)}
      />

      {/* Quick Switcher to Other Services */}
      <section className="py-16 bg-white border-t border-blue-100/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
              Explore Other Services
            </span>
            <Link
              to="/services"
              className="text-xs font-semibold text-[#1868db] hover:text-[#0b2559]"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                to={`/services/${other.slug}`}
                className="group p-4 rounded-2xl bg-[#f8fbff] border border-blue-100 hover:bg-white hover:border-[#1868db]/50 hover:shadow-md transition-all flex items-center justify-between gap-2"
              >
                <span className="text-sm font-semibold text-slate-800 group-hover:text-[#1868db] transition-colors">
                  {other.shortTitle}
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#1868db] shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CollaborateSection selectedTopic={selectedTopic} />
      <Footer />
    </div>
  );
};

export default ServiceDetailPage;