import { ArrowUp, Github } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-[#FFFFFF]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#5C534C]">
          <span className="font-serif-display text-[17px] font-semibold tracking-[0.14em] text-[#141110]">
            {PROFILE.name.toUpperCase()}
          </span>
          <span className="text-stone-300">/</span>
          <span>{PROFILE.profession}</span>
          <span className="text-stone-300">/</span>
          <span className="font-mono text-[11.5px]">&copy; {year}</span>
        </div>

        <div className="flex items-center gap-5 text-[13px] text-[#5C534C]">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#9B1C31]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1 font-semibold text-[#9B1C31] transition-colors hover:text-[#141110]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
