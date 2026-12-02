import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { servicePillars } from "../../data/homeData";

const ServicesShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-[#231c19] to-[#362d29] text-white relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 right-0 w-[34rem] h-[34rem] rounded-full bg-[#86736a]/20 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between border-b border-white/15 pb-5 mb-8">
          <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#e6ccb2]">
            Services
          </span>
          <span className="text-xs text-[#f3ede6]/75 hidden sm:inline">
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
                  className={`rounded-3xl transition-all duration-300 cursor-pointer ${
                    isOpen
                      ? "bg-[#fdfbf9] text-[#251e1b] shadow-[0_26px_65px_rgba(0,0,0,0.32)] p-6 sm:p-9"
                      : "bg-transparent text-white hover:bg-white/5 px-4 py-6"
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-5 flex items-baseline gap-4">
                      <span
                        className={`text-sm font-bold tracking-wider ${
                          isOpen ? "text-[#86736a]" : "text-[#e6ccb2]/80"
                        }`}
                      >
                        {service.number}.
                      </span>
                      <div>
                        <h3 className="font-serif text-2xl md:text-4xl leading-tight">
                          {service.title}
                        </h3>
                        {isOpen && (
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-[#5a4e48] text-sm sm:text-base mt-3 max-w-sm leading-relaxed"
                          >
                            {service.tagline}
                          </motion.p>
                        )}
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <>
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
                                className="flex items-center gap-2.5 text-sm sm:text-[15px] font-medium text-[#3b322e]"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#493f3b] shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </motion.ul>

                          <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="lg:col-span-3 flex flex-col justify-between gap-5 rounded-2xl bg-[#f7f2ec] border border-[#e5d9cc] p-5"
                          >
                            <div>
                              <span className="text-[11px] font-bold uppercase tracking-wider text-[#86736a] block mb-3">
                                Core Stack
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {service.badges.map((badge) => (
                                  <span
                                    key={badge}
                                    className="px-3 py-1 rounded-full bg-white border border-[#e5d9cc] text-[#251e1b] text-xs font-semibold shadow-2xs"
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
                              className="group cursor-pointer inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#493f3b] text-white text-xs font-semibold hover:bg-[#251e1b] transition-colors shadow-[0_8px_18px_rgba(73,63,59,0.2)]"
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