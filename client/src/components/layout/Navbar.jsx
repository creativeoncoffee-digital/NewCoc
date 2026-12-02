import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Code2,
  Share2,
  Search,
  Palette,
  FileText,
  TrendingUp,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoBrown from "../../assets/Logo3.png";
import { servicesData } from "../../data/servicesData";

const iconMap = {
  Code2,
  Share2,
  Search,
  Palette,
  FileText,
  TrendingUp,
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navRef = useRef(null);
  const closeTimeout = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const openMenu = () => {
    clearTimeout(closeTimeout.current);
    setServicesOpen(true);
  };

  const closeMenuDelayed = () => {
    closeTimeout.current = setTimeout(() => setServicesOpen(false), 220);
  };

  const isServiceActive = location.pathname.startsWith("/services");

  return (
    <header
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        servicesOpen
          ? "bg-[#fdfbf9]/95 backdrop-blur-xl border-b border-[#e6dcd2] shadow-[0_10px_35px_rgba(73,63,59,0.08)] py-3"
          : scrolled
          ? "bg-[#fdfbf9]/70 backdrop-blur-xl border-b border-[#e6dcd2]/70 shadow-[0_8px_28px_rgba(73,63,59,0.07)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src={logoBrown}
            alt="Creative on Coffee"
            className="h-10 md:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${
              location.pathname === "/"
                ? "text-[#493f3b] font-semibold"
                : "text-[#5a4e48] hover:text-[#493f3b]"
            }`}
          >
            Home
          </Link>

          <div
            className="relative py-2"
            onMouseEnter={openMenu}
            onMouseLeave={closeMenuDelayed}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                servicesOpen || isServiceActive
                  ? "bg-[#f3ede6] text-[#493f3b] font-semibold"
                  : "text-[#5a4e48] hover:text-[#493f3b] hover:bg-[#f7f2ec]/80"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  servicesOpen ? "rotate-180 text-[#493f3b]" : ""
                }`}
              />
            </button>
          </div>

          <Link
            to="/projects"
            className={`text-sm font-medium transition-colors ${
              location.pathname.startsWith("/projects")
                ? "text-[#493f3b] font-semibold"
                : "text-[#5a4e48] hover:text-[#493f3b]"
            }`}
          >
            Projects
          </Link>

          <Link
            to="/about"
            className={`text-sm font-medium transition-colors ${
              location.pathname === "/about"
                ? "text-[#493f3b] font-semibold"
                : "text-[#5a4e48] hover:text-[#493f3b]"
            }`}
          >
            About Us
          </Link>

          <Link
            to="/contact"
            className={`text-sm font-medium transition-colors ${
              location.pathname === "/contact"
                ? "text-[#493f3b] font-semibold"
                : "text-[#5a4e48] hover:text-[#493f3b]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Primary CTA */}
        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={() => navigate("/contact")}
            className="group cursor-pointer inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#493f3b] text-[#fdfbf9] text-sm font-semibold shadow-[0_10px_24px_rgba(73,63,59,0.22)] hover:bg-[#251e1b] transition-all duration-300"
          >
            <span>Start a Project</span>
            <span className="w-7 h-7 rounded-full bg-[#fdfbf9] text-[#493f3b] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-xl text-[#251e1b] hover:bg-[#f3ede6] transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Desktop Services Mega-Menu */}
      <AnimatePresence>
        {servicesOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={openMenu}
            onMouseLeave={closeMenuDelayed}
            className="hidden md:block absolute top-full inset-x-0 px-5 sm:px-8 pt-2"
          >
            <div className="max-w-7xl mx-auto rounded-[2rem] bg-[#fdfbf9] border border-[#e6dcd2] shadow-[0_28px_70px_rgba(37,30,27,0.14)] p-6 lg:p-7">
              <div className="grid grid-cols-3 gap-4">
                {servicesData.map((service) => {
                  const Icon = iconMap[service.iconName] || Layers;
                  const activeCard =
                    location.pathname === `/services/${service.slug}`;

                  return (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      onClick={() => setServicesOpen(false)}
                      className={`group relative rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between gap-4 ${
                        activeCard
                          ? "bg-[#f3ede6] border-[#86736a]"
                          : "bg-white border-[#ede5dc] hover:bg-[#fcfaf7] hover:border-[#86736a] hover:shadow-[0_14px_30px_rgba(73,63,59,0.09)] hover:-translate-y-0.5"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-2.5">
                          <div className="w-10 h-10 rounded-xl bg-[#f7f2ec] border border-[#e6dcd2] text-[#493f3b] flex items-center justify-center shadow-2xs group-hover:bg-[#493f3b] group-hover:text-white transition-colors duration-300">
                            <Icon className="w-5 h-5" />
                          </div>
                          <h4 className="font-semibold text-[#251e1b] text-[15px] group-hover:text-[#493f3b] transition-colors">
                            {service.title}
                          </h4>
                        </div>
                        <p className="text-xs text-[#6e6059] leading-relaxed line-clamp-2">
                          {service.tagline}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#493f3b]">
                        <span>{service.navCta}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-[#e6dcd2] flex items-center justify-between">
                <p className="text-xs text-[#6e6059]">
                  Compare all{" "}
                  <span className="font-semibold text-[#251e1b]">
                    6 core services &amp; 36 specialized solutions
                  </span>{" "}
                  in one view.
                </p>
                <Link
                  to="/services"
                  onClick={() => setServicesOpen(false)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#251e1b] text-white text-xs font-semibold hover:bg-[#493f3b] transition-colors"
                >
                  <span>View All Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-4 mt-3 p-5 rounded-3xl bg-[#fdfbf9] border border-[#e6dcd2] shadow-2xl flex flex-col gap-3 max-h-[82vh] overflow-y-auto"
          >
            <Link
              to="/"
              className="text-base font-medium text-[#251e1b] hover:text-[#493f3b] py-1"
            >
              Home
            </Link>

            <div className="border-y border-[#efe8e0] py-2">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="w-full flex items-center justify-between text-base font-medium text-[#251e1b] py-1"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#493f3b] transition-transform ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {mobileServicesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden pl-2 pt-2 space-y-1.5"
                  >
                    <Link
                      to="/services"
                      className="block px-3 py-2 rounded-xl bg-[#f3ede6] text-[#493f3b] text-sm font-semibold"
                    >
                      All Services Overview
                    </Link>
                    {servicesData.map((s) => (
                      <Link
                        key={s.slug}
                        to={`/services/${s.slug}`}
                        className="block px-3 py-2 rounded-xl text-sm text-[#5a4e48] hover:bg-[#f7f2ec] hover:text-[#493f3b]"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/projects"
              className="text-base font-medium text-[#251e1b] hover:text-[#493f3b] py-1"
            >
              Projects
            </Link>
            <Link
              to="/about"
              className="text-base font-medium text-[#251e1b] hover:text-[#493f3b] py-1"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="text-base font-medium text-[#251e1b] hover:text-[#493f3b] py-1"
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={() => navigate("/contact")}
              className="mt-2 w-full py-3 rounded-full bg-[#493f3b] text-white font-semibold text-sm flex items-center justify-center gap-2"
            >
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;