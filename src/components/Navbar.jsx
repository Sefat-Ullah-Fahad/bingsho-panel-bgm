import { Menu, Pause, Play, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Panel', href: '#crew' },
  { label: 'About', href: '#about' },
  { label: 'Stats', href: '#stats' },
];

export function Navbar({ isPlaying, activeMemberName, onToggleMix }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF5]/95 backdrop-blur-md border-b border-[#181818]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[52px] sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#181818] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600] rounded"
        >
          Bingsho Panel BGM
        </a>

        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#777777]"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#181818] hover:underline underline-offset-4 decoration-[#FFD600] decoration-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600] rounded px-1 py-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMix}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#181818] bg-[#FFD600] hover:bg-[#FFC107] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181818]"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>{activeMemberName ? `Pause ${activeMemberName.split(' ')[0]}` : 'Pause Mix'}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Play Crew Mix</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#181818] hover:bg-[#181818]/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="md:hidden border-t border-[#181818]/10 bg-[#FFFDF5] px-4 py-3 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded-lg text-sm font-medium text-[#181818] hover:bg-[#FFD600]/25 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
