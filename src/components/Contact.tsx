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
        <div className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-12 lg:p-16">
          {/* Subtle atmospheric glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full opacity-25 blur-[110px]"
            style={{
              background:
                'radial-gradient(circle, rgba(59,130,246,0.65) 0%, rgba(139,92,246,0.45) 55%, transparent 100%)',
            }}
          />

          <div className="relative z-10 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                index="05"
                eyebrow="Contact"
                title="Let's connect and"
                accentWord="build together."
                description="Whether you want to talk about web development, student collaborations, learning opportunities, or an idea worth building—I'm always glad to connect."
              />

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Magnetic>
                  <button
                    type="button"
                    onClick={() => setFormOpen((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#6366F1] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_10px_30px_-10px_rgba(59,130,246,0.55)] transition-all hover:shadow-[0_14px_34px_-8px_rgba(99,102,241,0.7)]"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.85} />
                    <span>{formOpen ? 'Hide Message Form' : 'Send a Message'}</span>
                  </button>
                </Magnetic>

                <Magnetic>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-6 py-3 text-[14px] font-medium text-[#F4F6FB] transition-colors hover:border-[#60A5FA]/45 hover:bg-white/[0.08]"
                  >
                    <Github className="h-4 w-4" strokeWidth={1.8} />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#93A3BC]" strokeWidth={1.8} />
                  </a>
                </Magnetic>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {/* Email placeholder row */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B768C]">
                    Email (placeholder)
                  </p>
                  <p className="truncate text-[14px] font-medium text-[#F4F6FB]">
                    {PROFILE.links.emailPlaceholder}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy placeholder email"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/45 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#22D3EE]" strokeWidth={2} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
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
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3.5 transition-colors hover:border-[#60A5FA]/40"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Github className="h-4.5 w-4.5 shrink-0 text-[#60A5FA]" strokeWidth={1.75} />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B768C]">
                      GitHub
                    </p>
                    <p className="truncate text-[14px] font-medium text-[#F4F6FB]">
                      {PROFILE.links.githubLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#93A3BC]" strokeWidth={1.8} />
              </a>

              {/* LinkedIn placeholder */}
              <a
                href={PROFILE.links.linkedinPlaceholder}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3.5 transition-colors hover:border-[#8B5CF6]/40"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Linkedin className="h-4.5 w-4.5 shrink-0 text-[#A78BFA]" strokeWidth={1.75} />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B768C]">
                      LinkedIn (placeholder)
                    </p>
                    <p className="truncate text-[14px] font-medium text-[#F4F6FB]">
                      {PROFILE.links.linkedinLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#93A3BC]" strokeWidth={1.8} />
              </a>
            </div>
          </div>

          {/* Expandable message form */}
          {formOpen && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mt-10 border-t border-white/10 pt-8"
            >
              {submitted ? (
                <div className="rounded-2xl border border-[#22D3EE]/25 bg-[#0A101D] p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#22D3EE]/15 text-[#67E8F9]">
                    <Check className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className="mt-4 font-display text-[18px] font-semibold text-white">
                    Draft captured (demo form)
                  </h3>
                  <p className="mt-1.5 max-w-xl text-[14px] leading-[1.65] text-[#A5B0C5]">
                    Thanks, {name}. Connect this form to a backend service (such as Formspree,
                    Resend, or a serverless API route) and update your real email in{' '}
                    <code className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[12px] text-[#E2E8F0]">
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
                    className="mt-5 rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:border-[#60A5FA]/45"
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
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#93A3BC]"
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
                        className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-[14px] text-white placeholder:text-[#6B768C] focus:border-[#60A5FA] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#93A3BC]"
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
                        className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-[14px] text-white placeholder:text-[#6B768C] focus:border-[#60A5FA] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#93A3BC]"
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
                      className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-[14px] leading-[1.6] text-white placeholder:text-[#6B768C] focus:border-[#60A5FA] focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[12px] text-[#6B768C]">
                      Demo form — connect to Formspree, Resend, or an API route before launch.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#050608] transition-opacity hover:opacity-90"
                    >
                      <span>Send Message</span>
                      <Send className="h-3.5 w-3.5" strokeWidth={2} />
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
