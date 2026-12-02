import React from "react";
import { motion } from "framer-motion";
import { growthStats, capabilityRows } from "../../data/homeData";

const GrowthEcosystem = () => {
  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Row: Headline + 2x2 Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16 md:mb-20">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-slate-900 leading-[1.08] mb-5">
              Build your brand&apos;s
              <br />
              digital{" "}
              <span className="relative inline-block italic text-[#1868db] px-2">
                <span className="relative z-10">growth engine</span>
                <span className="absolute bottom-1.5 left-0 right-0 h-3 bg-blue-100/90 -z-0 rounded-sm" />
              </span>
            </h2>
            <p className="text-slate-500 text-base md:text-lg leading-relaxed max-w-md">
              Web platforms, organic search, performance campaigns, and content
              strategy—engineered together to engage and convert.
            </p>
          </motion.div>

          {/* Right Metrics Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-x-8 gap-y-10">
            {growthStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="border-l-2 border-blue-100 pl-5 hover:border-[#1868db] transition-colors"
              >
                <div className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#0b2559] leading-none mb-2">
                  {stat.value}
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-500">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* 3-Row Alternating Blue & White Capability Marquee */}
      <div className="space-y-3.5 py-6 mask-fade-x marquee-wrapper max-w-[100rem] mx-auto">
        {capabilityRows.map((row, rowIndex) => {
          const isReverse = rowIndex === 1;
          return (
            <div key={rowIndex} className="overflow-hidden">
              <div
                className={`${
                  isReverse ? "animate-marquee-right" : "animate-marquee-left"
                } gap-3`}
              >
                {[...row, ...row].map((label, idx) => (
                  <span
                    key={`${rowIndex}-${idx}`}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 border ${
                      rowIndex === 1
                        ? "bg-[#1868db] text-white border-[#1868db] shadow-sm shadow-blue-500/20"
                        : "bg-[#f4f8ff] text-[#0b2559] border-blue-100 hover:border-[#1868db] hover:bg-white"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        rowIndex === 1 ? "bg-sky-200" : "bg-[#1868db]"
                      }`}
                    />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Who Are We Editorial Block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-5 sm:px-8 mt-16 md:mt-20 pt-12 border-t border-blue-100/70"
      >
        <div className="flex items-center gap-2.5 mb-5">
          <span className="w-2 h-2 rounded-full bg-[#1868db] animate-pulse" />
          <span className="text-xs font-bold tracking-[0.22em] uppercase text-slate-400">
            Who Are We?
          </span>
        </div>
        <p className="text-xl sm:text-2xl md:text-[1.7rem] text-slate-700 leading-relaxed font-normal max-w-5xl">
          Creative on Coffee helps ambitious brands turn scattered marketing into
          connected digital pipelines. We start by mapping how customers discover
          you, what earns their trust, and where friction slows them down—then
          we design high-speed websites, search visibility, and campaigns that
          compound into long-term growth.
        </p>
      </motion.div>
    </section>
  );
};

export default GrowthEcosystem;