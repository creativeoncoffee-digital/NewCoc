import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Coffee } from "lucide-react";
import logoWhite from "../../assets/logowhite.png";
import { storyHighlights } from "../../data/aboutData";

const OurStory = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#1868db]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1868db]">
                Our Story
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl text-slate-900 leading-[1.1]">
              Great ideas start over coffee.{" "}
              <span className="italic text-[#1868db]">
                Lasting growth starts with systems.
              </span>
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              Creative on Coffee was founded to solve a frustration we kept
              seeing across growing businesses: companies were hiring one
              freelancer for a website, another agency for social media, and
              someone else for ads—and none of those pieces talked to each
              other.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              Based in Delhi NCR and working with ambitious brands across
              industries, we bring full-stack web engineering, search
              optimization, brand identity, content, and paid acquisition into
              one tight-knit studio where every decision is guided by real user
              behavior and business outcomes.
            </p>

            <ul className="pt-2 space-y-3">
              {storyHighlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm sm:text-[15px] font-medium text-slate-800"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#1868db] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Brand Philosophy Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-[2.25rem] overflow-hidden bg-gradient-to-br from-[#081b42] via-[#0e2e6d] to-[#1868db] text-white p-8 sm:p-12 shadow-[0_24px_60px_rgba(11,37,89,0.2)]">
              {/* Ambient Glows */}
              <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-sky-300/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-blue-400/20 blur-3xl" />

              {/* Subtle Architectural Grid */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              <div className="relative z-10 space-y-8">
                <div className="flex items-center justify-between">
                  <img
                    src={logoWhite}
                    alt="Creative on Coffee"
                    className="h-9 sm:h-10 w-auto object-contain"
                  />
                  <span className="w-11 h-11 rounded-2xl bg-white/12 border border-white/15 flex items-center justify-center text-sky-200">
                    <Coffee className="w-5 h-5" />
                  </span>
                </div>

                <blockquote className="font-serif text-3xl sm:text-4xl leading-snug text-white">
                  &ldquo;We don&apos;t just ship deliverables—we architect
                  digital momentum that keeps compounding long after launch
                  day.&rdquo;
                </blockquote>

                <div className="grid grid-cols-3 gap-3 pt-6 border-t border-white/15">
                  <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
                    <div className="text-xs uppercase tracking-wider text-sky-200 font-semibold">
                      Focus
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white mt-1">
                      Full-Funnel
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
                    <div className="text-xs uppercase tracking-wider text-sky-200 font-semibold">
                      Mindset
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white mt-1">
                      ROI-First
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
                    <div className="text-xs uppercase tracking-wider text-sky-200 font-semibold">
                      Craft
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white mt-1">
                      Modern Stack
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;