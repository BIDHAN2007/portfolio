import { motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Featured Projects"
            title="Selected work in"
            accentWord="progress."
            description="Built to solve practical problems and reflect steady growth. Components are structured cleanly so new projects drop straight into this showcase."
          />

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 font-mono text-[12px] font-medium text-[#334155] shadow-sm transition-colors hover:border-[#2563EB]/45 hover:text-[#2563EB]"
          >
            <span>Explore GitHub Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
          </a>
        </div>

        <div className="mt-12 space-y-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

          {/* Honest placeholder slot for upcoming projects */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-[#7C3AED]/30 bg-gradient-to-r from-[#EFF6FF]/60 via-[#F5F3FF]/60 to-[#FDF2F8]/60 p-6 sm:flex-row sm:items-center sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DDD6FE] bg-white text-[#7C3AED] shadow-sm">
                <Plus className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7C3AED]">
                  Project 02 · Open Slot
                </p>
                <h3 className="mt-1 font-display text-[18px] font-bold text-[#0F172A]">
                  More builds coming soon
                </h3>
                <p className="mt-1 text-[13.5px] text-[#475569]">
                  This showcase is architected with reusable project cards—ready as new web, Python,
                  AI/ML, or cybersecurity projects are shipped.
                </p>
              </div>
            </div>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#C4B5FD] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#5B21B6] shadow-sm transition-colors hover:bg-[#F5F3FF]"
            >
              <span>Follow on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
