import React from "react";
import { motion } from "framer-motion";
import logoWhite from "../../assets/logowhite.png";

const BrandManifesto = () => {
  return (
    <section className="py-10 md:py-16 px-5 sm:px-8 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-7xl mx-auto rounded-[2.25rem] overflow-hidden bg-gradient-to-br from-[#081b42] via-[#0f3478] to-[#1868db] px-6 py-20 md:py-28 text-center shadow-[0_24px_60px_rgba(11,37,89,0.22)]"
      >
        {/* Subtle Animated Glow Orbs */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-sky-400/25 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-blue-300/20 blur-3xl"
        />

        {/* Fine Geometric Line Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Center Brand Statement */}
        <div className="relative z-10 flex flex-col items-center justify-center gap-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15"
          >
            <img
              src={logoWhite}
              alt="Creative on Coffee"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </motion.div>

          <h2 className="font-serif text-3xl  md:text-5xl text-white font-semibold tracking-tight max-w-4xl leading-tight">
            Growth is the natural consequence of{" "}
            <span className="italic text-sky-200">thoughtful design</span> &amp;
            smart engineering.
          </h2>

          <p className="text-blue-100/80 text-sm md:text-base max-w-lg">
            Crafted with precision, speed, and measurable strategy for ambitious
            brands ready to scale online.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default BrandManifesto;