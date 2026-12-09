import { Disc3, Users } from 'lucide-react';
import { useState } from 'react';
import { CREW_ROLE_CATEGORIES } from '../data/crewMembers';
import { CrewCard } from './CrewCard';
import { Equalizer } from './Equalizer';

export function TeamSection({
  members,
  activeMember,
  isPlaying,
  clipFinished,
  playbackError,
  onSelectMember,
}) {
  const [selectedRole, setSelectedRole] = useState('CREW-MOD');

  const visibleMembers =
    selectedRole === 'ALL'
      ? members
      : members.filter((m) => m.roleCategory === selectedRole);

  const countForRole = (role) =>
    members.filter((m) => m.roleCategory === role).length;

  return (
    <section id="crew" className="py-14 sm:py-20 bg-[#FFFDF5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-5 mb-7 sm:mb-9">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#777777] mb-2">
              Bingsho Panel Roster · {members.length} Members (30s Each)
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#181818] [text-wrap:balance]">
              {selectedRole === 'ALL' ? 'All Panel Members' : selectedRole}
            </h2>
          </div>

          <div
            className="flex items-center gap-1.5 p-1.5 bg-[#F3EEDB] rounded-xl overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Filter crew by role"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedRole === 'ALL'}
              onClick={() => setSelectedRole('ALL')}
              className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181818] ${
                selectedRole === 'ALL'
                  ? 'bg-[#FFFFFF] text-[#181818] shadow-sm font-semibold'
                  : 'text-[#666666] hover:text-[#181818]'
              }`}
            >
              All ({members.length})
            </button>

            {CREW_ROLE_CATEGORIES.map((role) => {
              const selected = selectedRole === role;
              const count = countForRole(role);
              return (
                <button
                  key={role}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedRole(role)}
                  className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181818] ${
                    selected
                      ? 'bg-[#FFD600] text-[#181818] shadow-sm font-bold'
                      : 'text-[#666666] hover:text-[#181818]'
                  }`}
                >
                  {role} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-8 rounded-xl border border-[#181818]/10 bg-[#FFFFFF] px-4 py-3 sm:px-5 sm:py-3.5 flex flex-wrap items-center justify-between gap-3">
          {activeMember ? (
            <div className="flex items-center gap-3 min-w-0">
              <Equalizer isPlaying={isPlaying} barCount={5} variant="dark" heightClass="h-4" />
              <p className="text-sm text-[#181818] truncate">
                <span className="font-semibold">
                  {playbackError
                    ? 'YouTube Embed Blocked:'
                    : isPlaying
                      ? 'Currently Playing (30s clip):'
                      : clipFinished
                        ? '30s Clip Ended:'
                        : 'Paused:'}
                </span>{' '}
                {activeMember.name} — “{activeMember.trackTitle}”
                {playbackError
                  ? ` · ${playbackError}`
                  : clipFinished
                    ? ' · Click again to replay'
                    : ''}
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 text-sm text-[#666666]">
              <Disc3 className="w-4 h-4 text-[#FFB300] shrink-0" aria-hidden="true" />
              <span>
                No music is playing right now — click any member to play their 30s soundtrack.
              </span>
            </div>
          )}

          <span className="text-xs font-mono tabular-nums text-[#777777] whitespace-nowrap">
            {selectedRole === 'ALL'
              ? `Showing ${visibleMembers.length} members`
              : `${selectedRole} · ${visibleMembers.length} members`}
          </span>
        </div>

        {visibleMembers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {visibleMembers.map((member) => (
              <CrewCard
                key={member.id}
                member={member}
                isActive={activeMember && activeMember.id === member.id}
                isPlaying={Boolean(activeMember && activeMember.id === member.id && isPlaying)}
                onSelect={onSelectMember}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#181818]/10 bg-[#FFFFFF] px-6 py-14 text-center flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-[#FFF6CC] text-[#181818] flex items-center justify-center mb-4">
              <Users className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#181818] mb-1.5">
              {selectedRole} is empty for now
            </h3>
            <p className="text-sm text-[#777777] max-w-md mb-5">
              Members for {selectedRole} haven&apos;t been added yet. Switch to CREW-MOD to explore the active roster.
            </p>
            <button
              type="button"
              onClick={() => setSelectedRole('CREW-MOD')}
              className="px-4 py-2.5 min-h-[42px] rounded-xl bg-[#FFD600] hover:bg-[#FFC107] text-[#181818] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181818]"
            >
              View CREW-MOD ({countForRole('CREW-MOD')})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
