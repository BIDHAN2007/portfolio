import { ArrowUp, Github } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#475569]">
          <span className="inline-flex items-center gap-2 font-display font-bold text-[#0F172A]">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#EC4899] p-[1.5px]">
              <span className="flex h-full w-full items-center justify-center rounded-[6.5px] bg-white text-[12px]">
                B<span className="text-[#7C3AED]">.</span>
              </span>
            </span>
            <span>{PROFILE.name}</span>
          </span>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <span>{PROFILE.profession}</span>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <span className="font-mono text-[12px] text-slate-500">&copy; {year}</span>
        </div>

        <div className="flex items-center gap-5 text-[13px] text-[#475569]">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#2563EB]"
          >
            <Github className="h-3.5 w-3.5" strokeWidth={1.9} />
            <span>GitHub</span>
          </a>
          <a
            href="#house-tour"
            className="inline-flex items-center gap-1 font-semibold text-[#7C3AED] transition-colors hover:text-[#EC4899]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={2.1} />
          </a>
        </div>
      </div>
    </footer>
  );
}
