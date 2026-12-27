import { ArrowUp, Github } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-[#050608]">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#93A3BC]">
          <span className="inline-flex items-center gap-2 font-display font-semibold text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-[#0D111A] text-[12px]">
              B<span className="text-[#60A5FA]">.</span>
            </span>
            <span>{PROFILE.name}</span>
          </span>
          <span aria-hidden="true" className="text-white/20">
            /
          </span>
          <span>{PROFILE.profession}</span>
          <span aria-hidden="true" className="text-white/20">
            /
          </span>
          <span className="font-mono text-[12px] text-[#6B768C]">&copy; {year}</span>
        </div>

        <div className="flex items-center gap-5 text-[13px] text-[#93A3BC]">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Github className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>GitHub</span>
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1 font-medium text-[#F4F6FB] transition-colors hover:text-[#60A5FA]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.85} />
          </a>
        </div>
      </div>
    </footer>
  );
}
