import { ArrowDown } from 'lucide-react';
import { Equalizer } from './Equalizer';

export function HeroSection({
  totalMembers,
  activeMemberName,
  isPlaying,
}) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#181818]/10"
      style={{
        background:
          'linear-gradient(135deg, #FFFDF5 0%, #FFF7CC 46%, #FFE359 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-float-slow absolute -top-10 right-[8%] w-36 h-36 sm:w-52 sm:h-52 rounded-full border border-[#181818]/10" />
        <div className="animate-float-reverse absolute bottom-8 left-[6%] w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-[#FFD600]/35" />
        <div className="animate-float-slow hidden md:block absolute bottom-12 right-[16%] w-16 h-16 rounded-full border border-[#181818]/10" />
        <svg
          className="animate-float-slow hidden sm:block absolute top-14 right-[24%] w-10 h-10 text-[#181818]/15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24 text-center flex flex-col items-center">
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#524A2E] mb-4">
          <span>Bingsho Panel</span>
          <span aria-hidden="true">·</span>
          <span>{totalMembers} Panel Members</span>
          <span aria-hidden="true">·</span>
          <span>30s YouTube Soundtracks</span>
        </div>

        <h1 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-extrabold leading-[1.03] tracking-tight text-[#181818] [text-wrap:balance] max-w-3xl mb-5">
          Bingsho Panel BGM
        </h1>

        <p className="text-base sm:text-xl text-[#3E3928] leading-relaxed max-w-xl mb-9">
          Every face has a story. Every Bingsho panel member has a soundtrack.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a
            href="#crew"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-xl bg-[#181818] text-[#FFFDF5] font-semibold text-sm sm:text-base shadow-[0_10px_28px_-8px_rgba(24,24,24,0.4)] hover:bg-[#2C2C2C] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181818] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFE359]"
          >
            <span>Explore The Crew</span>
            <ArrowDown
              className="w-4 h-4 text-[#FFD600] transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <div className="text-xs sm:text-sm text-[#4A432C] font-medium">
            {activeMemberName ? (
              <span className="inline-flex items-center gap-2">
                <Equalizer isPlaying={isPlaying} barCount={4} variant="dark" heightClass="h-3.5" />
                <span>
                  {isPlaying ? 'Now spinning' : 'Paused'}: {activeMemberName}
                </span>
              </span>
            ) : (
              <span>Ready to spin · Click a member below to play</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
