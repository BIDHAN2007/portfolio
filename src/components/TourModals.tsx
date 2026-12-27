import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Calendar,
  Check,
  Code2,
  Compass,
  Github,
  Send,
  Users,
  X,
} from 'lucide-react';
import type { JourneyItem, ProjectItem, SkillItem } from '../data/portfolio';

export type ModalPayload =
  | { kind: 'project'; item: ProjectItem }
  | { kind: 'upcoming' }
  | { kind: 'skill'; item: SkillItem }
  | { kind: 'journey'; item: JourneyItem }
  | { kind: 'message' }
  | null;

interface TourModalsProps {
  modal: ModalPayload;
  onClose: () => void;
}

export function TourModals({ modal, onClose }: TourModalsProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [modal, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <AnimatePresence>
      {modal && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-[0_36px_90px_-24px_rgba(15,23,42,0.35)]"
          >
            <div className="h-2 w-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] via-55% via-[#EC4899] to-[#F59E0B]" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail dialog"
              className="absolute right-4 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm hover:text-slate-900"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>

            <div className="p-6 sm:p-8">
              {modal.kind === 'project' && (
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#1D4ED8]">
                    <Compass className="h-3 w-3" />
                    <span>Project {modal.item.index} · {modal.item.type}</span>
                  </span>
                  <h3 className="mt-3 pr-8 font-display text-[28px] font-bold tracking-[-0.025em] text-[#0F172A]">
                    {modal.item.title}
                  </h3>
                  <p className="text-[14px] font-medium text-[#64748B]">{modal.item.tagline}</p>

                  {/* Interactive preview mini-mockup */}
                  <div className="mt-5 rounded-2xl border border-slate-200 bg-gradient-to-br from-[#F8FAFF] via-white to-[#FDF2F8] p-4">
                    <div className="mb-3 flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FB7185]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
                      <span className="ml-2 rounded bg-white px-2 py-0.5 font-mono text-[10px] text-slate-500 border border-slate-200">
                        campusconnect-one-rouge.vercel.app
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-xl bg-[#EFF6FF] p-3 text-[#1D4ED8]">
                        <Calendar className="h-4 w-4" />
                        <p className="mt-1.5 text-[11.5px] font-bold">Events</p>
                      </div>
                      <div className="rounded-xl bg-[#F5F3FF] p-3 text-[#6D28D9]">
                        <Users className="h-4 w-4" />
                        <p className="mt-1.5 text-[11.5px] font-bold">Communities</p>
                      </div>
                      <div className="rounded-xl bg-[#FDF2F8] p-3 text-[#BE185D]">
                        <ArrowUpRight className="h-4 w-4" />
                        <p className="mt-1.5 text-[11.5px] font-bold">Register</p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-[14.5px] leading-[1.7] text-[#475569]">
                    {modal.item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {modal.item.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-medium text-[#334155]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={modal.item.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-colorful inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13.5px] font-semibold"
                    >
                      <span>Open Live Site</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={modal.item.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0F172A] hover:border-[#2563EB]"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              )}

              {modal.kind === 'upcoming' && (
                <div>
                  <span className="inline-flex rounded-full border border-[#FBCFE8] bg-[#FDF2F8] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase text-[#BE185D]">
                    Upcoming Slot
                  </span>
                  <h3 className="mt-3 pr-8 font-display text-[26px] font-bold text-[#0F172A]">
                    Next Build in Progress
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.7] text-[#475569]">
                    This showcase slot is ready for Bidhan&apos;s next web, Python, AI/ML,
                    automation, or cybersecurity project. Follow on GitHub to see new builds as
                    they launch.
                  </p>
                  <a
                    href="https://github.com/BIDHAN2007"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-colorful mt-6 inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13.5px] font-semibold"
                  >
                    <Github className="h-4 w-4" />
                    <span>Follow BIDHAN2007</span>
                  </a>
                </div>
              )}

              {modal.kind === 'skill' && (
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6FE] bg-[#F5F3FF] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase text-[#6D28D9]">
                    <Code2 className="h-3 w-3" />
                    <span>{modal.item.categoryLabel} · {modal.item.stage}</span>
                  </span>
                  <h3 className="mt-3 pr-8 font-display text-[28px] font-bold text-[#0F172A]">
                    {modal.item.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-[#475569]">
                    {modal.item.description}
                  </p>
                </div>
              )}

              {modal.kind === 'journey' && (
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase text-[#047857]">
                    <Award className="h-3 w-3" />
                    <span>{modal.item.category} · CH {modal.item.index}</span>
                  </span>
                  <h3 className="mt-3 pr-8 font-display text-[24px] font-bold leading-snug text-[#0F172A]">
                    {modal.item.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] font-medium text-[#64748B]">
                    {modal.item.subtitle}
                  </p>
                  <p className="mt-4 text-[14.5px] leading-[1.72] text-[#475569]">
                    {modal.item.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {modal.item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#047857]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {modal.kind === 'message' && (
                <div>
                  <h3 className="pr-8 font-display text-[24px] font-bold text-[#0F172A]">
                    Send a Message
                  </h3>
                  {sent ? (
                    <div className="mt-4 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#059669] text-white">
                        <Check className="h-5 w-5" />
                      </span>
                      <p className="mt-3 font-display text-[17px] font-bold text-[#064E3B]">
                        Draft captured (demo form)
                      </p>
                      <p className="mt-1 text-[13.5px] text-[#065F46]">
                        Thanks, {name}. Connect Formspree, Resend, or an API route and replace the
                        placeholder email in <code className="font-mono">src/data/portfolio.ts</code>.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(false);
                          setName('');
                          setEmail('');
                          setMessage('');
                        }}
                        className="mt-4 rounded-full border border-[#6EE7B7] bg-white px-4 py-1.5 text-[12.5px] font-semibold text-[#047857]"
                      >
                        Write another
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-[14px] text-[#0F172A] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/15"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your email"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-[14px] text-[#0F172A] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/15"
                      />
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your message..."
                        className="w-full resize-none rounded-xl border border-slate-300 px-4 py-2.5 text-[14px] text-[#0F172A] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/15"
                      />
                      <button
                        type="submit"
                        className="btn-colorful inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold"
                      >
                        <span>Send Message</span>
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
