import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Wrench, Home } from "lucide-react";
import Navbar from "../components/layout/Navbar";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f6f9ff] text-slate-900 flex flex-col relative overflow-hidden">
      {/* Subtle Ambient Blue-White Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#1868db]/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-sky-300/15 blur-3xl" />
      </div>

      <Navbar />

      <main className="relative z-10 flex-1 flex items-center justify-center px-5 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white/90 backdrop-blur-xl border border-blue-100 rounded-[2rem] p-8 sm:p-12 md:p-14 max-w-lg w-full text-center shadow-[0_20px_50px_rgba(24,104,219,0.08)]"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 rounded-2xl bg-[#eef5ff] border border-blue-100 text-[#1868db] flex items-center justify-center mx-auto mb-6 shadow-xs"
          >
            <Wrench className="w-7 h-7" />
          </motion.div>

          <span className="inline-block px-3.5 py-1 rounded-full bg-[#eef5ff] text-[#1868db] text-xs font-bold uppercase tracking-widest mb-4">
            In Progress
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl text-slate-900 mb-3 leading-tight">
            Coming <span className="italic text-[#1868db]">Soon</span>
          </h1>

          <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-8">
            We&apos;re crafting this page right now. Head back to the homepage
            while we put the finishing touches on it.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="w-full sm:w-auto cursor-pointer inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#1868db] text-white text-sm font-semibold hover:bg-[#0b2559] transition-colors shadow-md shadow-blue-500/20"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </button>

            <button
              onClick={() => navigate(-1)}
              className="w-full sm:w-auto cursor-pointer inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-blue-200 bg-white text-slate-700 text-sm font-semibold hover:border-[#1868db] hover:text-[#1868db] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default NotFoundPage;