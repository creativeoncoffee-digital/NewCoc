import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Sparkles } from "lucide-react";
import { aboutStats } from "../../data/aboutData";

const AboutHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-gradient-to-b from-[#eef5ff] via-white to-white">
      {/* Ambient Blue-White Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[34rem] h-[34rem] rounded-full bg-[#1868db]/10 blur-3xl" />
      <div className="pointer-events-none absolute top-16 -right-24 w-[28rem] h-[28rem] rounded-full bg-sky-300/15 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium mb-8">
          <Link to="/" className="hover:text-[#1868db] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#1868db] font-semibold">About Us</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16 md:mb-20">
          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-200/80 text-[#1868db] text-xs font-semibold tracking-wide mb-6 shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              About Creative on Coffee
            </span>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.75rem] text-slate-900 leading-[1.04]">
              Designers, engineers &amp; strategists building{" "}
              <span className="italic text-[#1868db]">brands that scale.</span>
            </h1>
          </motion.div>

          {/* Supporting Copy + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-4 space-y-6"
          >
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              We bridge the gap between clean software engineering and
              performance marketing—turning scattered digital touchpoints into
              cohesive revenue systems.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("collaborate-form");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="group cursor-pointer inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#1868db] text-white text-sm font-semibold shadow-lg shadow-blue-500/20 hover:bg-[#0b2559] transition-all duration-300"
              >
                <span>Work With Us</span>
                <span className="w-8 h-8 rounded-full bg-white text-[#1868db] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate("/services")}
                className="cursor-pointer px-5 py-3 rounded-full bg-white border border-slate-300 text-slate-700 text-sm font-semibold hover:border-[#1868db] hover:text-[#1868db] transition-colors"
              >
                Explore Services
              </button>
            </div>
          </motion.div>
        </div>

        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {aboutStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl bg-white border border-blue-100 p-6 sm:p-8 shadow-[0_14px_34px_rgba(24,104,219,0.06)] hover:border-[#1868db]/45 transition-colors"
            >
              <div className="font-serif text-4xl sm:text-5xl text-[#0b2559] leading-none mb-2">
                {stat.value}
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-600">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;