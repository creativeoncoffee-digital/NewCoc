import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import logoWhite from "../../assets/logowhite.png";
import { servicesData } from "../../data/servicesData";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="relative bg-gradient-to-br from-[#071738] via-[#0b2559] to-[#113a86] text-white overflow-hidden">
      {/* Soft Ambient Glow */}
      <div className="pointer-events-none absolute -top-32 right-1/4 w-96 h-96 rounded-full bg-sky-400/15 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <img
              src={logoWhite}
              alt="Creative on Coffee"
              className="h-10 w-auto object-contain"
            />
            <h3 className="font-serif text-3xl sm:text-4xl leading-tight max-w-sm">
              Brewing digital systems built for{" "}
              <span className="italic text-sky-300">lasting growth.</span>
            </h3>
            <p className="text-blue-100/70 text-sm leading-relaxed max-w-sm">
              Website engineering, SEO, brand design, content strategy, and
              performance marketing—crafted under one roof.
            </p>
            <button
              onClick={() => navigate("/contact")}
              className="group cursor-pointer inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white text-[#0b2559] text-sm font-semibold hover:bg-sky-100 transition-colors"
            >
              <span>Schedule a Call</span>
              <span className="w-7 h-7 rounded-full bg-[#1868db] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

          {/* Services Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-blue-100/80">
              {servicesData.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Contact */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-blue-100/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-white transition-colors"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="hover:text-white transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>

            <div className="pt-3 space-y-2 text-xs text-blue-200/80">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-300" />
                <span>coc.webdevelopment@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-300" />
                <span>Noida, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200/60">
          <p>
            © {new Date().getFullYear()} Creative on Coffee. All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;