import { Music, Pause, Play } from 'lucide-react';
import { Equalizer } from './Equalizer';
import { MemberAvatar } from './MemberAvatar';

export function CrewCard({
  member,
  isActive,
  isPlaying,
  onSelect,
}) {
  const hasTrack = Boolean(member.youtubeId);

  const cardSurface = isActive
    ? 'bg-[#FFFBEF] border-[#FFD600] ring-2 ring-[#FFD600] shadow-[0_14px_38px_-10px_rgba(255,214,0,0.62)]'
    : 'bg-[#FFFFFF] border-[#181818]/10 hover:border-[#FFC107] shadow-[0_6px_24px_-12px_rgba(24,24,24,0.12)] hover:shadow-[0_16px_36px_-14px_rgba(24,24,24,0.18)]';

  return (
    <article
      className={`group rounded-2xl border p-4 sm:p-5 transition-all duration-200 ease-out hover:-translate-y-1 ${cardSurface}`}
    >
      <button
        type="button"
        disabled={!hasTrack}
        onClick={() => hasTrack && onSelect(member)}
        aria-pressed={hasTrack ? isActive && isPlaying : undefined}
        aria-label={
          !hasTrack
            ? `${member.name} has no BGM assigned yet`
            : isActive && isPlaying
              ? `Pause ${member.name}'s soundtrack: ${member.trackTitle}`
              : `Play ${member.name}'s soundtrack: ${member.trackTitle}`
        }
        className={`relative block w-full aspect-square rounded-xl overflow-hidden bg-[#F7F1DF] mb-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181818] focus-visible:ring-offset-2 ${
          hasTrack ? 'cursor-pointer' : 'cursor-default opacity-85'
        }`}
      >
        <div
          className={`w-full h-full transition-transform duration-300 ease-out ${
            hasTrack ? 'group-hover:scale-105' : ''
          }`}
        >
          <MemberAvatar member={member} isPlaying={isActive && isPlaying} />
        </div>

        <div
          className={`absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/20 to-transparent transition-opacity duration-200 ${
            isActive
              ? 'opacity-100'
              : hasTrack
                ? 'opacity-80 sm:opacity-0 sm:group-hover:opacity-100'
                : 'opacity-80'
          }`}
        />

        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {!hasTrack ? (
              <span className="text-xs font-medium text-white/90 truncate">
                No BGM added yet
              </span>
            ) : isActive ? (
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                <Equalizer isPlaying={isPlaying} barCount={4} variant="yellow" heightClass="h-3.5" />
                <span className="truncate">{isPlaying ? 'Now Playing' : 'Paused'}</span>
              </span>
            ) : (
              <span className="text-xs font-medium text-white/95 truncate sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                Click to play · 30s
              </span>
            )}
          </div>

          {hasTrack && (
            <span
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md transition-transform duration-150 group-hover:scale-105 ${
                isActive && isPlaying
                  ? 'bg-[#181818] text-[#FFD600]'
                  : 'bg-[#FFD600] text-[#181818]'
              }`}
            >
              {isActive && isPlaying ? (
                <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
              )}
            </span>
          )}
        </div>
      </button>

      <div className="space-y-1">
        <h3 className="font-display text-2xl sm:text-[26px] font-extrabold text-[#181818] tracking-tight leading-tight truncate">
          {member.name}
        </h3>
        <p className="text-xs sm:text-sm font-medium text-[#777777] truncate">
          {member.handle} · {member.roleCategory}
        </p>
      </div>

      <div className="mt-4 pt-3.5 border-t border-[#181818]/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Music
            className={`w-4 h-4 shrink-0 ${
              isActive ? 'text-[#FFB300]' : 'text-[#777777]'
            }`}
            aria-hidden="true"
          />
          <p className="text-xs font-semibold text-[#181818] truncate">
            {member.trackTitle}
          </p>
        </div>

        {hasTrack ? (
          <button
            type="button"
            onClick={() => onSelect(member)}
            aria-label={
              isActive && isPlaying ? `Pause ${member.trackTitle}` : `Play ${member.trackTitle}`
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181818] ${
              isActive && isPlaying
                ? 'bg-[#181818] text-[#FFD600]'
                : 'bg-[#FFF6CC] text-[#181818] hover:bg-[#FFD600]'
            }`}
          >
            {isActive && isPlaying ? (
              <>
                <Pause className="w-3 h-3 fill-current" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                <span>{isActive ? 'Resume' : 'Play'}</span>
              </>
            )}
          </button>
        ) : (
          <span className="text-[11px] font-medium text-[#777777] whitespace-nowrap shrink-0">
            Pending
          </span>
        )}
      </div>
    </article>
  );
}
