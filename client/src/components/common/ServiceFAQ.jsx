import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageSquare, ArrowRight } from "lucide-react";

const ServiceFAQ = ({
  title = "Frequently Asked Questions",
  subtitle = "Clear answers about our process, timelines, and deliverables.",
  faqs = [],
  onAskClick,
}) => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-[#1868db] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#1868db]" />
                Clarity First
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-slate-900 leading-[1.08]">
                {title.split(" ").slice(0, -1).join(" ")}{" "}
                <span className="italic text-[#1868db]">
                  {title.split(" ").slice(-1)}
                </span>
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed mt-4">
                {subtitle}
              </p>
            </div>

            {/* Mini Direct Help Card */}
            <div className="rounded-3xl bg-[#f4f8ff] border border-blue-100 p-6">
              <div className="w-10 h-10 rounded-xl bg-white border border-blue-100 text-[#1868db] flex items-center justify-center mb-4 shadow-xs">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-slate-900 text-base mb-1.5">
                Have a specific requirement?
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4">
                Share your goals and our team will map out a clear roadmap
                within 24 hours.
              </p>
              <button
                type="button"
                onClick={onAskClick}
                className="group cursor-pointer inline-flex items-center gap-2 text-xs font-bold text-[#1868db] hover:text-[#0b2559] transition-colors"
              >
                <span>Talk to our team</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Column Accordion */}
          <div className="lg:col-span-8 space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "bg-[#f8fbff] border-[#1868db]/40 shadow-[0_14px_34px_rgba(24,104,219,0.08)]"
                      : "bg-white border-slate-200/80 hover:border-blue-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full cursor-pointer text-left px-6 py-5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-start sm:items-center gap-4">
                      <span
                        className={`text-xs font-bold tracking-wider pt-0.5 sm:pt-0 ${
                          isOpen ? "text-[#1868db]" : "text-slate-400"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-semibold text-base sm:text-[17px] leading-snug transition-colors ${
                          isOpen ? "text-[#0b2559]" : "text-slate-800"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "bg-[#1868db] text-white rotate-180"
                          : "bg-[#eef5ff] text-[#1868db]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pl-14 text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceFAQ;