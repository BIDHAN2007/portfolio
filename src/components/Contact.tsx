import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Magnetic } from './Magnetic';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.emailPlaceholder);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_30px_70px_-34px_rgba(124,58,237,0.22),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:p-12 lg:p-16">
          {/* Top colorful accent bar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[4px] bg-gradient-to-r from-[#2563EB] via-[#7C3AED] via-55% via-[#EC4899] to-[#F59E0B]"
          />

          {/* Soft pastel corner glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full opacity-45 blur-[95px]"
            style={{
              background:
                'radial-gradient(circle, rgba(236,72,153,0.45) 0%, rgba(124,58,237,0.35) 50%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full opacity-45 blur-[90px]"
            style={{
              background:
                'radial-gradient(circle, rgba(59,130,246,0.4) 0%, rgba(34,211,238,0.25) 55%, transparent 100%)',
            }}
          />

          <div className="relative z-10 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                index="06"
                eyebrow="Garden Courtyard · Contact"
                title="Let's connect and"
                accentWord="build together."
                description="Whether you want to talk about web development, student collaborations, learning opportunities, or an idea worth building—I'm always glad to connect."
              />

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Magnetic>
                  <button
                    type="button"
                    onClick={() => setFormOpen((prev) => !prev)}
                    className="btn-colorful inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold"
                  >
                    <Mail className="h-4 w-4" strokeWidth={2} />
                    <span>{formOpen ? 'Hide Message Form' : 'Send a Message'}</span>
                  </button>
                </Magnetic>

                <Magnetic>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white px-6 py-3 text-[14px] font-semibold text-[#0F172A] shadow-sm transition-colors hover:border-[#2563EB]/45 hover:bg-[#EFF6FF]"
                  >
                    <Github className="h-4 w-4" strokeWidth={1.85} />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" strokeWidth={2} />
                  </a>
                </Magnetic>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {/* Email placeholder row */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#FBCFE8] bg-[#FDF2F8]/65 px-4 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#BE185D]">
                    Email (placeholder)
                  </p>
                  <p className="truncate text-[14px] font-semibold text-[#0F172A]">
                    {PROFILE.links.emailPlaceholder}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy placeholder email"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#F9A8D4] bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-[#BE185D] shadow-sm transition-colors hover:bg-[#FCE7F3]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#059669]" strokeWidth={2.2} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.9} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub real link */}
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/65 px-4 py-3.5 transition-colors hover:border-[#60A5FA] hover:bg-[#EFF6FF]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-sm">
                    <Github className="h-4.5 w-4.5" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1D4ED8]">
                      GitHub
                    </p>
                    <p className="truncate text-[14px] font-semibold text-[#0F172A]">
                      {PROFILE.links.githubLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#2563EB]" strokeWidth={2} />
              </a>

              {/* LinkedIn placeholder */}
              <a
                href={PROFILE.links.linkedinPlaceholder}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF]/65 px-4 py-3.5 transition-colors hover:border-[#A78BFA] hover:bg-[#F5F3FF]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#7C3AED] shadow-sm">
                    <Linkedin className="h-4.5 w-4.5" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6D28D9]">
                      LinkedIn (placeholder)
                    </p>
                    <p className="truncate text-[14px] font-semibold text-[#0F172A]">
                      {PROFILE.links.linkedinLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7C3AED]" strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Expandable message form */}
          {formOpen && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mt-10 border-t border-slate-200 pt-8"
            >
              {submitted ? (
                <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#059669] text-white">
                    <Check className="h-5 w-5" strokeWidth={2.2} />
                  </div>
                  <h3 className="mt-4 font-display text-[18px] font-bold text-[#064E3B]">
                    Draft captured (demo form)
                  </h3>
                  <p className="mt-1.5 max-w-xl text-[14px] leading-[1.65] text-[#065F46]">
                    Thanks, {name}. Connect this form to a backend service (such as Formspree,
                    Resend, or a serverless API route) and update your real email in{' '}
                    <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-[12px] text-[#064E3B]">
                      src/data/portfolio.ts
                    </code>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-5 rounded-full border border-[#6EE7B7] bg-white px-4 py-2 text-[13px] font-semibold text-[#047857] transition-colors hover:bg-[#D1FAE5]"
                  >
                    Write another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[14px] text-[#0F172A] placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[14px] text-[#0F172A] placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/15"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message..."
                      className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-[14px] leading-[1.6] text-[#0F172A] placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/15"
                    />
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[12px] text-[#64748B]">
                      Demo form — connect to Formspree, Resend, or an API route before launch.
                    </p>
                    <button
                      type="submit"
                      className="btn-colorful inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold"
                    >
                      <span>Send Message</span>
                      <Send className="h-3.5 w-3.5" strokeWidth={2.1} />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
