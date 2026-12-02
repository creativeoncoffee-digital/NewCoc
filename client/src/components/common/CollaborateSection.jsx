import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, Clock, ShieldCheck } from "lucide-react";

const CollaborateSection = ({ selectedTopic = "" }) => {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  useEffect(() => {
    if (selectedTopic) {
      setFormData((prev) => ({
        ...prev,
        message: `Hi Creative on Coffee team, I'd like to discuss ${selectedTopic} for our brand.`,
      }));
    }
  }, [selectedTopic]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const apiBase =
        import.meta.env.VITE_API_URL || "http://localhost:5000/api";
      await axios.post(`${apiBase}/query`, formData);
      setStatus("success");
      setFormData({
        name: "",
        organization: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (err) {
      console.error("Query submit error:", err);
      setStatus("error");
    }
  };

  return (
    <section
      id="collaborate-form"
      className="py-20 md:py-28 bg-[#f6f9ff] border-t border-blue-100/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-100 text-[#1868db] text-xs font-bold uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              Start a Conversation
            </span>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-slate-900 leading-[1.06]">
              Let&apos;s{" "}
              <span className="relative inline-block italic text-[#1868db] px-1.5">
                <span className="relative z-10">collaborate</span>
                <span className="absolute bottom-1.5 left-0 right-0 h-3 bg-blue-100 -z-0 rounded-sm" />
              </span>
              <br />
              and scale together.
            </h2>

            <p className="text-slate-500 text-base leading-relaxed max-w-md">
              Tell us what you are building or trying to grow. No pushy sales
              scripts—just an honest strategy call and a practical plan.
            </p>

            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <span className="w-8 h-8 rounded-lg bg-white border border-blue-100 text-[#1868db] flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </span>
                <span>Guaranteed response within 24 business hours</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <span className="w-8 h-8 rounded-lg bg-white border border-blue-100 text-[#1868db] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span>Tailored scope &amp; transparent pricing breakdown</span>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white rounded-[2rem] border border-blue-100 p-7 sm:p-10 shadow-[0_24px_60px_rgba(24,104,219,0.08)]"
          >
            {selectedTopic && (
              <div className="mb-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef5ff] text-[#1868db] text-xs font-semibold">
                <span>Selected focus:</span>
                <span className="font-bold">{selectedTopic}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-xl bg-[#f8fbff] border border-blue-100 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1868db] focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    name="organization"
                    required
                    value={formData.organization}
                    onChange={handleChange}
                    placeholder="Enter company or brand"
                    className="w-full px-4 py-3 rounded-xl bg-[#f8fbff] border border-blue-100 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1868db] focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#f8fbff] border border-blue-100 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1868db] focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl bg-[#f8fbff] border border-blue-100 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1868db] focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                  Project Details *
                </label>
                <textarea
                  name="message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your goals, timeline, or current website..."
                  className="w-full px-4 py-3 rounded-xl bg-[#f8fbff] border border-blue-100 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1868db] focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all resize-none"
                />
              </div>

              {status === "success" && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Request received! Our team will reach out within 24 hours.
                  </span>
                </div>
              )}

              {status === "error" && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
                  Something went wrong sending your request. Please try again.
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-400">
                  We respect your privacy. Zero spam, ever.
                </p>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group cursor-pointer inline-flex items-center justify-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#0b2559] text-white text-sm font-semibold shadow-lg shadow-blue-900/15 hover:bg-[#1868db] transition-all duration-300 disabled:opacity-60"
                >
                  <span>
                    {status === "loading" ? "Sending..." : "Submit Request"}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white text-[#1868db] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CollaborateSection;