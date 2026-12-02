import React from "react";
import { motion } from "framer-motion";
import { Compass, Layers, Zap, ShieldCheck } from "lucide-react";
import { coreValues } from "../../data/aboutData";

const iconMap = {
  Compass,
  Layers,
  Zap,
  ShieldCheck,
};

const CoreValues = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1868db] block mb-3">
              How We Think
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-slate-900 leading-tight">
              The principles behind our{" "}
              <span className="italic text-[#1868db]">work.</span>
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-md leading-relaxed">
            Four non-negotiable standards that shape how we design, engineer,
            communicate, and measure success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((val, idx) => {
            const Icon = iconMap[val.iconName] || Compass;

            return (
              <motion.div
                key={val.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-[1.75rem] bg-[#f8fbff] border border-blue-100 p-7 hover:bg-white hover:border-[#1868db]/45 hover:shadow-[0_20px_48px_rgba(24,104,219,0.1)] transition-all duration-300 flex flex-col justify-between gap-6 overflow-hidden"
              >
                {/* Hover Top Accent */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#1868db] to-sky-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-blue-100 text-[#1868db] flex items-center justify-center shadow-xs group-hover:bg-[#1868db] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-serif text-3xl text-blue-200 group-hover:text-[#1868db] transition-colors">
                      {val.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[1.7rem] text-slate-900 leading-snug">
                    {val.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;