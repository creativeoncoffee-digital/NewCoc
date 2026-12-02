import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { servicePillars } from "../../data/homeData";

const ServicesShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-28 bg-[#081b42] text-white relative overflow-hidden">
      {/* Subtle Blue Radial Glow */}
      <div className="pointer-events-none absolute top-0 right-0 w-[34rem] h-[34rem] rounded-full bg-[#1868db]/20 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between border-b border-white/15 pb-5 mb-8">
          <span className="text-xs font-bold tracking-[0.24em] uppercase text-sky-300">
            Services
          </span>
          <span className="text-xs text-blue-200/70 hidden sm:inline">
            Hover or tap a pillar to explore deliverables
          </span>
        </div>

        <div className="divide-y divide-white/12">
          {servicePillars.map((service, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={service.number}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className="py-3"
              >
                <motion.div
                  layout
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`rounded-3xl transition-colors duration-300 cursor-pointer ${
                    isOpen
                      ? "bg-white text-slate-900 shadow-[0_24px_60px_rgba(0,0,0,0.22)] p-6 sm:p-9"
                      : "bg-transparent text-white hover:bg-white/5 px-4 py-6"
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Number & Title */}
                    <div className="lg:col-span-5 flex items-baseline gap-4">
                      <span
                        className={`text-sm font-bold tracking-wider ${
                          isOpen ? "text-[#1868db]" : "text-sky-300/75"
                        }`}
                      >
                        {service.number}.
                      </span>
                      <div>
                        <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight">
                          {service.title}
                        </h3>
                        {isOpen && (
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-slate-500 text-sm sm:text-base mt-3 max-w-sm leading-relaxed"
                          >
                            {service.tagline}
                          </motion.p>
                        )}
                      </div>
                    </div>

                    {/* Expanded Content */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <>
                          {/* Middle: Deliverables List */}
                          <motion.ul
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="lg:col-span-4 space-y-2.5 pt-1"
                          >
                            {service.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-2.5 text-sm sm:text-[15px] font-medium text-slate-700"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#1868db] shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </motion.ul>

                          {/* Right: Interactive Stack Card & CTA */}
                          <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="lg:col-span-3 flex flex-col justify-between gap-5 rounded-2xl bg-[#f4f8ff] border border-blue-100 p-5"
                          >
                            <div>
                              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-3">
                                Core Stack
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {service.badges.map((badge) => (
                                  <span
                                    key={badge}
                                    className="px-3 py-1 rounded-full bg-white border border-blue-100 text-[#0b2559] text-xs font-semibold shadow-xs"
                                  >
                                    {badge}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(service.slug);
                              }}
                              className="group cursor-pointer inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#1868db] text-white text-xs font-semibold hover:bg-[#0b2559] transition-colors"
                            >
                              <span>Explore Service</span>
                              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesShowcase;