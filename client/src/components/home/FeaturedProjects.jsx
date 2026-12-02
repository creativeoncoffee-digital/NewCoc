import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredProjects } from "../../data/homeData";

const FeaturedProjects = () => {
  const navigate = useNavigate();
  const [heroProject, ...secondaryProjects] = featuredProjects;

  return (
    <section className="py-20 md:py-28 bg-[#f6f9ff]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#1868db] block mb-3">
              Selected Work
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-slate-900 leading-[1.08]">
              Real brands,{" "}
              <span className="italic text-[#1868db]">measurable</span> impact.
            </h2>
          </motion.div>

          <button
            onClick={() => navigate("/projects")}
            className="group self-start md:self-auto cursor-pointer inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white border border-blue-200/80 text-slate-800 text-sm font-semibold hover:border-[#1868db] transition-all shadow-sm"
          >
            <span>More Projects</span>
            <span className="w-8 h-8 rounded-full bg-[#eef5ff] text-[#1868db] flex items-center justify-center group-hover:bg-[#1868db] group-hover:text-white transition-colors">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>

        {/* Asymmetric Bento Layout */}
        <div className="space-y-6">
          {/* 1. Featured Wide Spotlight Card */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            onClick={() => navigate(heroProject.slug)}
            className="group cursor-pointer relative rounded-[2rem] overflow-hidden bg-[#0b2559] text-white shadow-[0_20px_50px_rgba(11,37,89,0.12)] grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Visual Side */}
            <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[420px] overflow-hidden">
              <img
                src={heroProject.image}
                alt={heroProject.client}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b2559]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0b2559]/40" />

              <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#0b2559] text-xs font-bold tracking-wide">
                {heroProject.category}
              </span>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-sky-300 text-xs font-bold uppercase tracking-[0.18em]">
                    {heroProject.client}
                  </span>
                  <span className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-[#1868db] group-hover:rotate-12">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl leading-snug mb-3">
                  {heroProject.title}
                </h3>
                <p className="text-blue-100/80 text-sm sm:text-base leading-relaxed">
                  {heroProject.summary}
                </p>
              </div>

              {/* Glass Metric Pills */}
              <div className="space-y-5">
                <div className="grid grid-cols-3 gap-3">
                  {heroProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md p-3.5"
                    >
                      <div className="font-serif text-2xl sm:text-3xl text-white">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-blue-200 leading-tight mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {heroProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-blue-100 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* 2. Secondary Elevated 2-Column Editorial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => navigate(project.slug)}
                className="group cursor-pointer rounded-[2rem] bg-white border border-blue-100/90 p-5 sm:p-6 shadow-[0_12px_36px_rgba(24,104,219,0.06)] hover:shadow-[0_20px_48px_rgba(24,104,219,0.13)] hover:border-[#1868db]/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Framed Media Container */}
                  <div className="relative h-60 sm:h-64 rounded-2xl overflow-hidden mb-6 bg-blue-50">
                    <img
                      src={project.image}
                      alt={project.client}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0b2559] text-xs font-semibold">
                      {project.category}
                    </div>
                    <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-[#1868db] flex items-center justify-center transition-all duration-300 group-hover:bg-[#1868db] group-hover:text-white group-hover:rotate-12">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Text Details */}
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#1868db]">
                    {project.client}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-slate-900 leading-snug mt-1.5 mb-2.5 group-hover:text-[#1868db] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {project.summary}
                  </p>
                </div>

                {/* Bottom Metrics + Tags */}
                <div className="pt-5 border-t border-slate-100 space-y-4">
                  <div className="flex items-center gap-6">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-serif text-2xl text-[#0b2559] leading-none">
                          {m.value}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-[#eef5ff] text-[#1868db]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;