import React, { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { trustedBrands } from "../../data/homeData";
import heroVideo from "../../assets/home/HeroVid.mp4";

const HeroSection = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.6;
    }
  }, []);

  const handleVideoLoad = () => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.6;
    }
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#fdfbf9] pt-28">
      {/* Background Video + Warm Cream & Espresso Veil */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
          onLoadedMetadata={handleVideoLoad}
          className="w-full h-full object-cover object-center scale-[1.02]"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#fdfbf9]/60 via-[#fdfbf9]/75 to-[#fdfbf9]/92" />

        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-24 w-[42rem] h-[42rem] rounded-full bg-gradient-to-br from-[#86736a]/18 via-[#c4a484]/12 to-transparent blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -35, 0], y: [0, 25, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-12 -right-32 w-[38rem] h-[38rem] rounded-full bg-gradient-to-bl from-[#493f3b]/14 via-[#86736a]/10 to-transparent blur-3xl"
        />
        <div
          className="absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(73, 63, 59, 0.16) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 flex-1 flex flex-col justify-end pb-14 md:pb-20 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#f7f2ec]/90 backdrop-blur-sm border border-[#e2d6c8] text-[#493f3b] text-xs font-semibold tracking-wide uppercase mb-7 shadow-[0_6px_18px_rgba(73,63,59,0.06)]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#86736a]" />
          Full-Service Digital Growth Agency
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <h1 className="font-serif text-4xl md:text-6xl text-[#251e1b] leading-[1.06] tracking-tight mb-6">
              Websites earn visits,
              <br />
              <span className="italic text-[#86736a]">systems</span> drive growth.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col lg:items-end lg:text-right gap-5"
          >
            <p className="text-[#5a4e48] text-base md:text-lg leading-relaxed max-w-sm">
              We connect web engineering, SEO, branding, and performance
              marketing so attention converts into measurable revenue.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => navigate("/contact")}
                className="group cursor-pointer inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#493f3b] text-[#fdfbf9] text-sm font-semibold shadow-[0_14px_28px_rgba(73,63,59,0.24)] hover:bg-[#251e1b] transition-all duration-300"
              >
                <span>Connect With Us</span>
                <span className="w-8 h-8 rounded-full bg-[#fdfbf9] text-[#493f3b] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                onClick={() => navigate("/projects")}
                className="cursor-pointer px-5 py-3 rounded-full border border-[#d8cabd] bg-white/85 backdrop-blur-sm text-[#251e1b] text-sm font-semibold shadow-[0_6px_18px_rgba(73,63,59,0.06)] hover:border-[#493f3b] hover:bg-[#f7f2ec] transition-all"
              >
                View Work
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Trusted By Bar */}
      <div className="relative z-10 border-t border-[#e8dfd5] bg-[#fdfbf9]/75 backdrop-blur-md py-6">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center gap-5">
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#86736a] whitespace-nowrap shrink-0">
            Trusted By:
          </span>

          <div className="w-full overflow-hidden mask-fade-x marquee-wrapper">
            <div className="animate-marquee-left items-center gap-12">
              {[...trustedBrands, ...trustedBrands].map((brand, idx) => (
                <span
                  key={idx}
                  className="text-sm md:text-base font-semibold tracking-tight text-[#6e6059] hover:text-[#493f3b] transition-colors whitespace-nowrap select-none"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;