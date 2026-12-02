import React from "react";
import { motion } from "framer-motion";
import { Target, Eye, CheckCircle2 } from "lucide-react";
import { missionVisionData } from "../../data/aboutData";

const MissionAndVision = () => {
  const { mission, vision } = missionVisionData;

  return (
    <section className="py-20 md:py-28 bg-[#f6f9ff] border-y border-blue-100/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1868db] block mb-3">
            Purpose &amp; Direction
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-slate-900 leading-tight">
            What drives every project we{" "}
            <span className="italic text-[#1868db]">take on.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* Mission Card — Crisp White */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="rounded-[2rem] bg-white border border-blue-200/80 p-8 sm:p-11 shadow-[0_18px_45px_rgba(24,104,219,0.07)] flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <div className="inline-flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#eef5ff] border border-blue-100 text-[#1868db] flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1868db]">
                  {mission.label}
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl text-slate-900 leading-snug">
                {mission.title}
              </h3>

              <p className="text-slate-600 text-base leading-relaxed">
                {mission.description}
              </p>
            </div>

            <ul className="pt-6 border-t border-slate-100 space-y-3">
              {mission.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm font-medium text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1868db] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Vision Card — Deep Royal Navy */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#081b42] via-[#0d2d6c] to-[#1868db] text-white p-8 sm:p-11 shadow-[0_22px_55px_rgba(11,37,89,0.2)] flex flex-col justify-between gap-8"
          >
            <div className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-sky-300/20 blur-3xl" />

            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/12 border border-white/15 text-sky-200 flex items-center justify-center">
                  <Eye className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-sky-200">
                  {vision.label}
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl text-white leading-snug">
                {vision.title}
              </h3>

              <p className="text-blue-100/85 text-base leading-relaxed">
                {vision.description}
              </p>
            </div>

            <ul className="relative z-10 pt-6 border-t border-white/15 space-y-3">
              {vision.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm font-medium text-blue-50"
                >
                  <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionAndVision;