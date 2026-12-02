import React from "react";
import { motion } from "framer-motion";
import { approachSteps } from "../../data/aboutData";

const OurApproach = () => {
  return (
    <section className="py-20 md:py-28 bg-[#081b42] text-white relative overflow-hidden">
      {/* Soft Radial Glow */}
      <div className="pointer-events-none absolute top-0 left-1/3 w-[32rem] h-[32rem] rounded-full bg-[#1868db]/20 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-sky-300 mb-3">
              <span className="w-2 h-2 rounded-full bg-sky-300" />
              Our Process
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-white leading-tight max-w-xl">
              From first conversation to{" "}
              <span className="italic text-sky-300">compounding results.</span>
            </h2>
          </div>

          <p className="text-blue-100/80 text-sm sm:text-base max-w-sm leading-relaxed">
            A repeatable four-stage execution rhythm built to keep quality high
            and surprises at zero.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {approachSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-3xl bg-white/6 border border-white/12 p-7 hover:bg-white/10 hover:border-sky-300/40 transition-all duration-300 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif text-4xl text-sky-300 leading-none">
                    {item.step}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-sky-200 text-[11px] font-semibold uppercase tracking-wider">
                    {item.phase}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-blue-100/80 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="h-1 w-12 rounded-full bg-sky-400/50" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurApproach;