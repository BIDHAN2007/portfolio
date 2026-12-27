import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface AtelierContactProps {
  onOpenMessage: () => void;
}

export function AtelierContact({ onOpenMessage }: AtelierContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.emailPlaceholder);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full border-t border-stone-200/80 bg-[#FDFAF5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#E7C160]/50 bg-white p-8 shadow-[0_30px_68px_-32px_rgba(155,28,49,0.22)] sm:p-12 lg:p-16">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#9B1C31] via-[#C6922B] to-[#9B1C31]" />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#9B1C31]">
                Get In Touch
              </p>
              <h2 className="mt-2 font-serif-display text-[clamp(2.2rem,4.6vw,3.4rem)] font-medium leading-[1.06] text-[#141110]">
                Let&apos;s build something{' '}
                <span className="italic text-[#9B1C31]">remarkable.</span>
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-[1.72] text-[#5C534C]">
                Open to collaborating on web projects, student teams, learning opportunities, and conversations around Python, AI/ML, and cybersecurity.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenMessage}
                  className="btn-crimson inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send a Message</span>
                </button>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-[13.5px] font-semibold text-[#141110] transition-colors hover:border-[#9B1C31] hover:text-[#9B1C31]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50/60 px-4 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9B1C31]">
                    Email (placeholder)
                  </p>
                  <p className="truncate text-[14px] font-semibold text-[#141110]">
                    {PROFILE.links.emailPlaceholder}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-300 bg-white px-3 py-1.5 font-mono text-[10.5px] font-semibold text-[#9B1C31]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-stone-200 bg-[#FDFAF5] px-4 py-3.5 transition-colors hover:border-[#9B1C31]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Github className="h-4.5 w-4.5 text-[#141110]" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5C534C]">
                      GitHub
                    </p>
                    <p className="truncate text-[14px] font-semibold text-[#141110]">
                      {PROFILE.links.githubLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#9B1C31]" />
              </a>

              <a
                href={PROFILE.links.linkedinPlaceholder}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-stone-200 bg-[#FDFAF5] px-4 py-3.5 transition-colors hover:border-[#C6922B]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Linkedin className="h-4.5 w-4.5 text-[#0284C7]" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5C534C]">
                      LinkedIn (placeholder)
                    </p>
                    <p className="truncate text-[14px] font-semibold text-[#141110]">
                      {PROFILE.links.linkedinLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#C6922B]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
