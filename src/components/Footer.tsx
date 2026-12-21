import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#100D17] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#241B2D] font-display text-xs font-bold tracking-wider text-[#F4E4DF]">
            {PROFILE.initials}
          </div>
          <div>
            <p className="text-sm font-medium text-[#FFF1EB]">
              Designed &amp; Developed by {PROFILE.name}
            </p>
            <p className="text-xs text-[#B2A0B8]">
              © 2026 {PROFILE.name}. All Rights Reserved.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#241B2D] text-[#B2A0B8] transition-colors hover:border-[#FF8066]/45 hover:text-[#FFF1EB]"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#241B2D] text-[#B2A0B8] transition-colors hover:border-[#FF8066]/45 hover:text-[#FFF1EB]"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#241B2D] text-[#B2A0B8] transition-colors hover:border-[#FF8066]/45 hover:text-[#FFF1EB]"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-obsidian ml-1 inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#FF8066]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
