import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredProjects } from "../../data/homeData";

const FeaturedProjects = () => {
  const navigate = useNavigate();
  const [heroProject, ...secondaryProjects] = featuredProjects;

  return (
    <section className="py-20 md:py-28 bg-[#f6f1eb] border-y border-[#e7dcd0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#86736a] block mb-3">
              Selected Work
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#251e1b] leading-[1.1]">
              Real brands, measurable impact.
            </h2>
          </motion.div>

          <button
            onClick={() => navigate("/projects")}
            className="group self-start md:self-auto cursor-pointer inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#fdfbf9] border border-[#dfd2c5] text-[#251e1b] text-sm font-semibold hover:border-[#493f3b] transition-all shadow-[0_8px_20px_rgba(73,63,59,0.06)]"
          >
            <span>More Projects</span>
            <span className="w-8 h-8 rounded-full bg-[#f3ede6] text-[#493f3b] flex items-center justify-center group-hover:bg-[#493f3b] group-hover:text-white transition-colors">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>

        <div className="space-y-6">
          {/* Featured Wide Spotlight Card */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            onClick={() => navigate(heroProject.slug)}
            className="group cursor-pointer relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#231c19] via-[#3a312d] to-[#493f3b] text-white shadow-[0_25px_65px_rgba(37,30,27,0.18)] border border-[#e6dcd2]/20 grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[420px] overflow-hidden">
              <img
                src={heroProject.image}
                alt={heroProject.client}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#231c19]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#231c19]/45" />

              <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-[#fdfbf9]/95 backdrop-blur-md text-[#251e1b] text-xs font-bold tracking-wide shadow-sm">
                {heroProject.category}
              </span>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-[#e6ccb2] text-xs font-bold uppercase tracking-[0.18em]">
                    {heroProject.client}
                  </span>
                  <span className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center transition-all duration-300 group-hover:bg-[#fdfbf9] group-hover:text-[#251e1b] group-hover:rotate-12">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>

                <h3 className="font-serif text-2xl md:text-3xl leading-snug mb-3 text-white">
                  {heroProject.title}
                </h3>
                <p className="text-[#f3ede6]/80 text-sm sm:text-base leading-relaxed">
                  {heroProject.summary}
                </p>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-3 gap-3">
                  {heroProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-white/10 border border-white/12 backdrop-blur-md p-3.5"
                    >
                      <div className="font-serif text-2xl sm:text-3xl text-white">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-[#e6ccb2] leading-tight mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {heroProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-[#f7f2ec] border border-white/12"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* Secondary 2-Column Cards */}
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
                className="group cursor-pointer rounded-[2rem] bg-[#fdfbf9] border border-[#e5d9cc] p-5 sm:p-6 shadow-[0_14px_38px_rgba(73,63,59,0.08)] hover:shadow-[0_24px_54px_rgba(73,63,59,0.16)] hover:border-[#86736a] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-60 sm:h-64 rounded-2xl overflow-hidden mb-6 bg-[#f3ede6]">
                    <img
                      src={project.image}
                      alt={project.client}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#fdfbf9]/95 backdrop-blur-md text-[#251e1b] text-xs font-semibold shadow-2xs">
                      {project.category}
                    </div>
                    <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#fdfbf9]/95 backdrop-blur-md text-[#493f3b] flex items-center justify-center transition-all duration-300 group-hover:bg-[#493f3b] group-hover:text-white group-hover:rotate-12 shadow-2xs">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#86736a]">
                    {project.client}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#251e1b] leading-snug mt-1.5 mb-2.5 group-hover:text-[#493f3b] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#5a4e48] text-sm leading-relaxed mb-6">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#ebe1d6] space-y-4">
                  <div className="flex items-center gap-6">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-serif text-2xl text-[#251e1b] leading-none">
                          {m.value}
                        </div>
                        <div className="text-xs text-[#6e6059] mt-1">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-[#f3ede6] text-[#493f3b]"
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