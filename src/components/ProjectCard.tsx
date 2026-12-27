import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Calendar, Compass, Github, Users } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { Magnetic } from './Magnetic';

interface ProjectCardProps {
  project: ProjectItem;
}

const FOCUS_TAG_COLORS = [
  'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]',
  'border-[#DDD6FE] bg-[#F5F3FF] text-[#6D28D9]',
  'border-[#FBCFE8] bg-[#FDF2F8] text-[#BE185D]',
  'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]',
  'border-[#FED7AA] bg-[#FFF7ED] text-[#C2410C]',
] as const;

/**
 * Bright, colorful UI mockup depicting CampusConnect's core areas
 * (event discovery, registration, communities, and collaboration).
 */
function CampusConnectMockup() {
  return (
    <div className="relative h-full min-h-[300px] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-[#F8FAFF] via-[#FFFFFF] to-[#FFF5FA] p-4 shadow-[inset_0_1px_0_#fff] sm:p-6">
      {/* Soft colorful corner washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full blur-[60px]"
        style={{
          background:
            'radial-gradient(circle, rgba(124,58,237,0.22) 0%, rgba(236,72,153,0.16) 55%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full blur-[60px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.2) 0%, rgba(8,145,178,0.14) 55%, transparent 100%)',
        }}
      />

      {/* Browser chrome */}
      <div className="relative flex items-center justify-between border-b border-slate-200/80 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FB7185]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
        </div>
        <div className="rounded-md border border-slate-200 bg-white/90 px-3 py-1 font-mono text-[10.5px] text-slate-600 shadow-sm">
          campusconnect-one-rouge.vercel.app
        </div>
        <span className="h-2.5 w-2.5 rounded-full bg-[#059669]" aria-hidden="true" />
      </div>

      {/* Preview body */}
      <div className="relative mt-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#1D4ED8]">
              <Compass className="h-3 w-3" strokeWidth={2} />
              <span>College Event Hub</span>
            </span>
            <p className="mt-2.5 font-display text-[22px] font-bold tracking-[-0.025em] text-[#0F172A] sm:text-[25px]">
              Discover. Register. Connect.
            </p>
            <p className="mt-1 text-[12px] text-slate-500">
              Interface preview concept · Student communities &amp; events
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899] px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm">
            <span>Explore Events</span>
            <ArrowUpRight className="h-3 w-3" strokeWidth={2.2} />
          </div>
        </div>

        {/* Modular colorful feature preview tiles */}
        <div className="grid gap-3 pt-2 sm:grid-cols-3">
          <div className="rounded-xl border border-[#BFDBFE]/80 bg-[#EFF6FF]/75 p-3.5 transition-transform duration-200 group-hover:-translate-y-0.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#2563EB] shadow-sm">
              <Calendar className="h-4 w-4" strokeWidth={1.9} />
            </span>
            <p className="mt-2.5 font-display text-[13px] font-bold text-[#1E3A8A]">
              Event Discovery
            </p>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-[#2563EB]/20" />
              <div className="h-1.5 w-4/5 rounded-full bg-[#2563EB]/12" />
            </div>
          </div>

          <div className="rounded-xl border border-[#DDD6FE]/80 bg-[#F5F3FF]/75 p-3.5 transition-transform duration-200 group-hover:-translate-y-0.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#7C3AED] shadow-sm">
              <Users className="h-4 w-4" strokeWidth={1.9} />
            </span>
            <p className="mt-2.5 font-display text-[13px] font-bold text-[#4C1D95]">
              Communities
            </p>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-[#7C3AED]/20" />
              <div className="h-1.5 w-3/4 rounded-full bg-[#7C3AED]/12" />
            </div>
          </div>

          <div className="rounded-xl border border-[#FBCFE8]/80 bg-[#FDF2F8]/75 p-3.5 transition-transform duration-200 group-hover:-translate-y-0.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#DB2777] shadow-sm">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
            </span>
            <p className="mt-2.5 font-display text-[13px] font-bold text-[#831843]">
              Registration
            </p>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-[#EC4899]/22" />
              <div className="h-1.5 w-2/3 rounded-full bg-[#EC4899]/14" />
            </div>
          </div>
        </div>

        {/* Bottom collaboration bar */}
        <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white/95 px-4 py-2.5 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-[#2563EB] to-[#7C3AED] font-mono text-[10px] font-bold text-white">
              CC
            </span>
            <span className="font-mono text-[11px] font-medium text-[#334155]">
              Student Event Collaboration
            </span>
          </div>
          <span className="rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#047857]">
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
  const hoverGlow = useMotionTemplate`radial-gradient(480px circle at ${mouseX}% ${mouseY}%, rgba(124, 58, 237, 0.08), transparent 65%)`;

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
              <span className="font-mono text-[11.5px] font-semibold text-[#2563EB]">
                PROJECT {project.index}
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true" />
              <span className="rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#047857]">
                {project.type}
              </span>
            </div>

            <h3 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F172A]">
              {project.title}
            </h3>
            <p className="mt-1.5 text-[14.5px] font-semibold text-[#64748B]">
              {project.tagline}
            </p>

            <p className="mt-5 text-[15px] leading-[1.72] text-[#475569]">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.focusAreas.map((area, index) => (
                <span
                  key={area}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${FOCUS_TAG_COLORS[index % FOCUS_TAG_COLORS.length]}`}
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-6">
            <Magnetic>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-colorful inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0F172A] shadow-sm transition-colors hover:border-[#2563EB]/45 hover:bg-[#EFF6FF]"
              >
                <Github className="h-4 w-4" strokeWidth={1.85} />
                <span>GitHub</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
