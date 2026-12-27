import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Calendar, Compass, Github, Users } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { Magnetic } from './Magnetic';

interface ProjectCardProps {
  project: ProjectItem;
}

/**
 * Abstract visual mockup depicting CampusConnect's core areas
 * (event discovery, registration, communities, and collaboration).
 * Clearly stylized as a UI preview mockup rather than a live screenshot.
 */
function CampusConnectMockup() {
  return (
    <div className="relative h-full min-h-[300px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070A12] p-4 sm:p-6">
      {/* Subtle internal glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full blur-[70px]"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.28) 0%, rgba(139,92,246,0.14) 55%, transparent 100%)',
        }}
      />

      {/* Browser chrome */}
      <div className="relative flex items-center justify-between border-b border-white/8 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>
        <div className="rounded-md border border-white/8 bg-white/[0.03] px-3 py-1 font-mono text-[10.5px] text-[#93A3BC]">
          campusconnect-one-rouge.vercel.app
        </div>
        <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden="true" />
      </div>

      {/* Preview body */}
      <div className="relative mt-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#60A5FA]/25 bg-[#3B82F6]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#93C5FD]">
              <Compass className="h-3 w-3" strokeWidth={1.8} />
              <span>College Event Hub</span>
            </span>
            <p className="mt-2.5 font-display text-[22px] font-semibold tracking-[-0.025em] text-white sm:text-[25px]">
              Discover. Register. Connect.
            </p>
            <p className="mt-1 text-[12px] text-[#93A3BC]">
              Interface preview concept · Student communities &amp; events
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-3 py-1.5 text-[11px] font-medium text-white">
            <span>Explore Events</span>
            <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
          </div>
        </div>

        {/* Modular feature preview tiles */}
        <div className="grid gap-3 pt-2 sm:grid-cols-3">
          <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3.5 transition-colors group-hover:border-[#60A5FA]/25">
            <Calendar className="h-4 w-4 text-[#60A5FA]" strokeWidth={1.7} />
            <p className="mt-3 font-display text-[13px] font-semibold text-[#F4F6FB]">
              Event Discovery
            </p>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/10" />
              <div className="h-1.5 w-4/5 rounded-full bg-white/6" />
            </div>
          </div>

          <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3.5 transition-colors group-hover:border-[#8B5CF6]/25">
            <Users className="h-4 w-4 text-[#A78BFA]" strokeWidth={1.7} />
            <p className="mt-3 font-display text-[13px] font-semibold text-[#F4F6FB]">
              Communities
            </p>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/10" />
              <div className="h-1.5 w-3/4 rounded-full bg-white/6" />
            </div>
          </div>

          <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3.5 transition-colors group-hover:border-[#22D3EE]/25">
            <ArrowUpRight className="h-4 w-4 text-[#22D3EE]" strokeWidth={1.7} />
            <p className="mt-3 font-display text-[13px] font-semibold text-[#F4F6FB]">
              Registration
            </p>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/10" />
              <div className="h-1.5 w-2/3 rounded-full bg-white/6" />
            </div>
          </div>
        </div>

        {/* Bottom collaboration bar */}
        <div className="flex items-center justify-between rounded-xl border border-white/8 bg-[#0C111E] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#3B82F6]/20 font-mono text-[10px] font-semibold text-[#93C5FD]">
              CC
            </span>
            <span className="font-mono text-[11px] text-[#CBD5E1]">
              Student Event Collaboration
            </span>
          </div>
          <span className="rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#67E8F9]">
            Live
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const hoverGlow = useMotionTemplate`radial-gradient(480px circle at ${mouseX}% ${mouseY}%, rgba(59, 130, 246, 0.11), transparent 65%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(((event.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-5 sm:p-8"
    >
      {/* Pointer-responsive subtle surface sheen */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={prefersReduced ? undefined : { background: hoverGlow }}
      />

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Visual Preview */}
        <div className="lg:col-span-7">
          <CampusConnectMockup />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11.5px] font-medium text-[#60A5FA]">
                PROJECT {project.index}
              </span>
              <span className="h-1 w-1 rounded-full bg-white/25" aria-hidden="true" />
              <span className="rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#67E8F9]">
                {project.type}
              </span>
            </div>

            <h3 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              {project.title}
            </h3>
            <p className="mt-1.5 text-[14.5px] font-medium text-[#93A3BC]">
              {project.tagline}
            </p>

            <p className="mt-5 text-[15px] leading-[1.72] text-[#A5B0C5]">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#CBD5E1]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/8 pt-6">
            <Magnetic>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#6366F1] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_26px_-10px_rgba(59,130,246,0.55)] transition-all hover:shadow-[0_12px_32px_-8px_rgba(99,102,241,0.7)]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-5 py-2.5 text-[13.5px] font-medium text-[#F4F6FB] transition-colors hover:border-[#60A5FA]/45 hover:bg-white/[0.08]"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} />
                <span>GitHub</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
