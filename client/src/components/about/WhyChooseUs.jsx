import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { agencyComparison } from "../../data/aboutData";

const WhyChooseUs = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1868db] block mb-3">
            The Difference
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-slate-900 leading-tight mb-4">
            Why brands stay with{" "}
            <span className="italic text-[#1868db]">Creative on Coffee.</span>
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            See how our integrated engineering-and-growth studio compares to the
            traditional agency experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* Typical Agency */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] bg-slate-50 border border-slate-200 p-8 sm:p-10"
          >
            <div className="pb-6 mb-6 border-b border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                The Old Way
              </span>
              <h3 className="font-serif text-3xl text-slate-800 mt-1">
                Typical Digital Agencies
              </h3>
            </div>

            <ul className="space-y-4">
              {agencyComparison.typical.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 text-sm sm:text-base text-slate-600"
                >
                  <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Creative on Coffee */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-[2rem] bg-[#f4f8ff] border-2 border-[#1868db]/40 p-8 sm:p-10 shadow-[0_20px_50px_rgba(24,104,219,0.1)] relative overflow-hidden"
          >
            <div className="pb-6 mb-6 border-b border-blue-200/80 flex items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1868db]">
                  <Sparkles className="w-3.5 h-3.5" />
                  The CoC Standard
                </span>
                <h3 className="font-serif text-3xl text-[#0b2559] mt-1">
                  Creative on Coffee
                </h3>
              </div>
            </div>

            <ul className="space-y-4">
              {agencyComparison.coc.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 text-sm sm:text-base font-medium text-slate-900"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#1868db] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;