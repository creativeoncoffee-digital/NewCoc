import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import logoWhite from "../../assets/logowhite.png";
import { servicesData } from "../../data/servicesData";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="relative bg-gradient-to-br from-[#1e1714] via-[#382f2b] to-[#564841] text-white overflow-hidden">
      <div className="pointer-events-none absolute -top-32 right-1/4 w-96 h-96 rounded-full bg-[#d4a373]/15 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-5 space-y-5">
            <img
              src={logoWhite}
              alt="Creative on Coffee"
              className="h-10 w-auto object-contain"
            />
            <h3 className="font-serif text-3xl sm:text-4xl leading-tight max-w-sm">
              Brewing digital systems built for{" "}
              <span className="italic text-[#e6ccb2]">lasting growth.</span>
            </h3>
            <p className="text-[#f3ede6]/75 text-sm leading-relaxed max-w-sm">
              Website engineering, SEO, brand design, content strategy, and
              performance marketing—crafted under one roof.
            </p>
            <button
              onClick={() => navigate("/contact")}
              className="group cursor-pointer inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#fdfbf9] text-[#251e1b] text-sm font-semibold shadow-[0_10px_24px_rgba(0,0,0,0.2)] hover:bg-[#f3ede6] transition-colors"
            >
              <span>Schedule a Call</span>
              <span className="w-7 h-7 rounded-full bg-[#493f3b] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#e6ccb2]">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-[#f3ede6]/80">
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

          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#e6ccb2]">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-[#f3ede6]/80">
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

            <div className="pt-3 space-y-2 text-xs text-[#e6ccb2]/85">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#e6ccb2]" />
                <span>coc.webdevelopment@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#e6ccb2]" />
                <span>Noida, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#e6ccb2]/65">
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