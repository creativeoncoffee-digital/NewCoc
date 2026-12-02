import React from "react";
import { motion } from "framer-motion";
import { growthStats, capabilityRows } from "../../data/homeData";

const GrowthEcosystem = () => {
  return (
    <section className="py-16 md:py-24 bg-[#fdfbf9] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <h2 className="font-serif text-3xl md:text-5xl text-[#251e1b] leading-[1.1] mb-5">
              Build your brand&apos;s
              <br />
              digital{" "}
              <span className="relative inline-block italic text-[#493f3b] px-2">
                <span className="relative z-10">growth engine</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-[#efe3d6] -z-0 rounded-sm" />
              </span>
            </h2>
            <p className="text-[#5a4e48] text-base md:text-lg leading-relaxed max-w-md">
              Web platforms, organic search, performance campaigns, and content
              strategy—engineered together to engage and convert.
            </p>
          </motion.div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
            {growthStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-[#f7f2ec] border border-[#e7dcd0] p-5 sm:p-6 shadow-[0_12px_28px_rgba(73,63,59,0.06)] hover:shadow-[0_18px_36px_rgba(73,63,59,0.12)] hover:border-[#86736a] transition-all duration-300"
              >
                <div className="font-serif text-3xl md:text-5xl text-[#251e1b] leading-none mb-2">
                  {stat.value}
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#6e6059]">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* 3-Row Alternating Coffee Capability Marquee */}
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
                        ? "bg-[#493f3b] text-[#fdfbf9] border-[#493f3b] shadow-[0_6px_18px_rgba(73,63,59,0.18)]"
                        : "bg-[#f7f2ec] text-[#251e1b] border-[#e5d9cc] hover:border-[#86736a] hover:bg-white"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        rowIndex === 1 ? "bg-[#e6ccb2]" : "bg-[#86736a]"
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
        className="max-w-7xl mx-auto px-5 sm:px-8 mt-16 md:mt-20 pt-12 border-t border-[#e8dfd5]"
      >
        <div className="flex items-center gap-2.5 mb-5">
          <span className="w-2 h-2 rounded-full bg-[#493f3b] animate-pulse" />
          <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#86736a]">
            Who Are We?
          </span>
        </div>
        <p className="text-xl sm:text-2xl md:text-[1.7rem] text-[#3b322e] leading-relaxed font-normal max-w-5xl">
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