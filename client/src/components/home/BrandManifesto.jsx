import React from "react";
import { motion } from "framer-motion";
import logoWhite from "../../assets/logowhite.png";

const BrandManifesto = () => {
  return (
    <section className="py-10 md:py-16 px-5 sm:px-8 bg-[#fdfbf9]">
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-7xl mx-auto rounded-[2.25rem] overflow-hidden bg-gradient-to-br from-[#231c19] via-[#493f3b] to-[#6d5c54] px-6 py-20 md:py-28 text-center shadow-[0_28px_70px_rgba(37,30,27,0.25)] border border-white/10"
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-[#d4a373]/25 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.22, 0.42, 0.22] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#b08968]/25 blur-3xl"
        />

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fdfbf9 1px, transparent 1px), linear-gradient(to bottom, #fdfbf9 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative z-10 flex flex-col items-center justify-center gap-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="px-6 py-3 rounded-2xl bg-white/12 backdrop-blur-md border border-white/15 shadow-lg shadow-black/20"
          >
            <img
              src={logoWhite}
              alt="Creative on Coffee"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </motion.div>

          <h2 className="font-serif text-3xl md:text-5xl text-white font-semibold tracking-tight max-w-4xl leading-tight">
            Growth is the natural consequence of{" "}
            <span className="italic text-[#e6ccb2]">thoughtful design</span>{" "}
            &amp; smart engineering.
          </h2>

          <p className="text-[#f3ede6]/85 text-sm md:text-base max-w-lg leading-relaxed">
            Crafted with precision, speed, and measurable strategy for ambitious
            brands ready to scale online.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default BrandManifesto;