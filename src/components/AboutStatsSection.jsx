import { CREW_MEMBERS, CREW_STATS } from '../data/crewMembers';

export function AboutStatsSection() {
  return (
    <section id="about" className="py-14 sm:py-20 bg-[#FFFFFF] border-t border-[#181818]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14 sm:space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#777777] mb-2">
              About Bingsho Panel
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#181818] [text-wrap:balance] mb-4">
              Bingsho Panel Roster &amp; Soundtracks
            </h2>
            <div className="inline-flex items-baseline gap-3 pt-2">
              <span className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-[#181818] tabular-nums">
                {String(CREW_MEMBERS.length).padStart(2, '0')}
              </span>
              <span className="text-sm font-medium text-[#777777]">
                Active Panel Members in CREW-MOD
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 text-base text-[#4A4A4A] leading-relaxed">
            <p>
              <strong>Bingsho (Bingsho Shotabdi)</strong> is an art, writing, and non-profit organization community in Bangladesh—and this page celebrates the panel members who keep the server running.
            </p>
            <p>
              Use the role sorting tabs above to browse between Founder, Controller, Authority, Admin, Spectre, Moderator, and Crew-Mod. Currently all {CREW_MEMBERS.length} active panel members are listed under CREW-MOD with their 30-second YouTube soundtracks ready on click.
            </p>
          </div>
        </div>

        <div id="stats" className="pt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#777777] mb-1">
                Crew Numbers
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#181818]">
                Studio Snapshot
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {CREW_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`rounded-2xl p-5 sm:p-6 border transition-colors ${
                  idx === 0
                    ? 'bg-[#FFD600] border-[#FFB300] text-[#181818]'
                    : 'bg-[#FFFDF5] border-[#181818]/10 text-[#181818]'
                }`}
              >
                <p
                  className={`text-xs font-medium mb-3 ${
                    idx === 0 ? 'text-[#181818]/80' : 'text-[#777777]'
                  }`}
                >
                  {stat.label}
                </p>
                <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums mb-2">
                  {stat.value}
                </p>
                <p
                  className={`text-xs leading-relaxed ${
                    idx === 0 ? 'text-[#181818]/85' : 'text-[#666666]'
                  }`}
                >
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
