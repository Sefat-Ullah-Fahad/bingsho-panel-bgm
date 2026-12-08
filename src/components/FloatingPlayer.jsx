import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Equalizer } from './Equalizer';
import { MemberAvatar } from './MemberAvatar';

function formatTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function FloatingPlayer({
  activeMember,
  isPlaying,
  clipFinished,
  playbackError,
  currentTime,
  duration,
  volume,
  isMinimized,
  isDismissed,
  onTogglePlayPause,
  onPrev,
  onNext,
  onSeek,
  onVolumeChange,
  onToggleMinimize,
  onClose,
  onReopenIdle,
  onQuickStart,
}) {
  const [previousVolume, setPreviousVolume] = useState(0.75);
  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const handleToggleMute = () => {
    if (volume > 0) {
      setPreviousVolume(volume);
      onVolumeChange(0);
    } else {
      onVolumeChange(previousVolume > 0 ? previousVolume : 0.75);
    }
  };

  if (isDismissed && !activeMember) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          type="button"
          onClick={onReopenIdle}
          aria-label="Show music player"
          className="inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-full bg-[#181818] text-[#FFD600] text-xs font-semibold shadow-lg hover:bg-[#2B2B2B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600]"
        >
          <Music className="w-4 h-4" aria-hidden="true" />
          <span>Crew Radio</span>
        </button>
      </div>
    );
  }

  if (!activeMember) {
    return (
      <aside
        aria-label="Music player"
        className="fixed bottom-3 left-3 right-3 sm:bottom-5 sm:left-1/2 sm:-translate-x-1/2 sm:w-[min(92vw,680px)] z-50"
      >
        <div className="bg-[#181818] text-[#FFFDF5] rounded-2xl px-3.5 py-2 sm:px-5 sm:py-3 shadow-[0_18px_42px_-12px_rgba(24,24,24,0.45)] border border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#FFD600]/15 text-[#FFD600] flex items-center justify-center shrink-0">
              <Music className="w-4 h-4" aria-hidden="true" />
            </span>
            <p className="text-xs sm:text-sm text-[#EAE4D3] truncate">
              No music playing — click any crew portrait to play a 30s clip.
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onQuickStart}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-[#FFD600] text-[#181818] text-xs font-semibold hover:bg-[#FFC107] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Play className="w-3 h-3 fill-current" aria-hidden="true" />
              <span>Play Track 1</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss player bar"
              className="w-8 h-8 rounded-lg text-white/60 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>
    );
  }

  if (isMinimized) {
    return (
      <aside
        aria-label="Minimized music player"
        className="fixed bottom-3 right-3 left-3 sm:left-auto sm:right-5 sm:bottom-5 sm:w-auto z-50"
      >
        <div className="bg-[#181818] text-[#FFFDF5] rounded-2xl px-3 py-2 shadow-[0_18px_42px_-12px_rgba(24,24,24,0.5)] border border-[#FFD600]/40 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onToggleMinimize}
            aria-label="Expand music player"
            className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600] rounded-lg"
          >
            <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
              <MemberAvatar member={activeMember} size="sm" />
            </div>
            <div className="min-w-0 max-w-[160px]">
              <p className="text-xs font-semibold text-white truncate">{activeMember.trackTitle}</p>
              <p className="text-[11px] text-white/65 truncate">
                {clipFinished ? '30s finished · Click play' : activeMember.name}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onTogglePlayPause}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="w-8 h-8 rounded-full bg-[#FFD600] text-[#181818] flex items-center justify-center hover:bg-[#FFC107] transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleMinimize}
              aria-label="Expand player"
              className="w-8 h-8 rounded-lg text-white/75 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Stop and close player"
              className="w-8 h-8 rounded-lg text-white/60 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Floating music player"
      className="fixed bottom-3 left-3 right-3 sm:bottom-5 sm:left-1/2 sm:-translate-x-1/2 sm:w-[min(94vw,820px)] z-50"
    >
      <div className="relative overflow-hidden bg-[#181818] text-[#FFFDF5] rounded-2xl shadow-[0_22px_54px_-12px_rgba(24,24,24,0.58)] border border-[#FFD600]/35">
        <div className="sm:hidden h-1 w-full bg-white/15">
          <div
            className="h-full bg-[#FFD600] transition-[width] duration-150 ease-linear"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="px-3 py-2 sm:px-5 sm:py-3.5 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-[#2C2C2C] shrink-0 ring-1 ring-[#FFD600]/50">
                <MemberAvatar member={activeMember} size="sm" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-display text-xs sm:text-sm font-bold text-white truncate">
                    {activeMember.trackTitle}
                  </p>
                  <Equalizer isPlaying={isPlaying} barCount={4} variant="yellow" heightClass="h-3" />
                </div>
                <p className="text-[11px] sm:text-xs text-white/70 truncate flex items-center gap-1.5">
                  <span className="truncate">
                    {clipFinished
                      ? `${activeMember.name} · 30s clip finished — click Play to replay`
                      : playbackError
                        ? `${activeMember.name} · ${playbackError}`
                        : `${activeMember.name} · ${activeMember.artist}`}
                  </span>
                  {playbackError && activeMember.youtubeUrl && (
                    <a
                      href={activeMember.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#FFD600] hover:underline shrink-0"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous member track"
                className="w-9 h-9 rounded-full text-white/80 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600]"
              >
                <SkipBack className="w-4 h-4 fill-current" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onTogglePlayPause}
                aria-label={isPlaying ? 'Pause track' : 'Play track'}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FFD600] text-[#181818] hover:bg-[#FFC107] active:scale-95 flex items-center justify-center transition-all duration-150 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next member track"
                className="w-9 h-9 rounded-full text-white/80 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600]"
              >
                <SkipForward className="w-4 h-4 fill-current" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div className="hidden md:flex items-center gap-2 pr-2 border-r border-white/15">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={volume === 0 ? 'Unmute audio' : 'Mute audio'}
                  className="w-8 h-8 rounded-lg text-white/75 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600]"
                >
                  {volume === 0 ? (
                    <VolumeX className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  aria-label="Volume"
                  className="crew-range w-20"
                  style={{
                    background: `linear-gradient(to right, #FFD600 0%, #FFD600 ${
                      volume * 100
                    }%, rgba(255,255,255,0.22) ${volume * 100}%, rgba(255,255,255,0.22) 100%)`,
                    borderRadius: '9999px',
                    height: '5px',
                  }}
                />
              </div>

              <button
                type="button"
                onClick={onToggleMinimize}
                aria-label="Minimize player"
                className="w-8 h-8 rounded-lg text-white/70 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600]"
              >
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Stop and close player"
                className="w-8 h-8 rounded-lg text-white/60 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <span className="font-mono text-[11px] tabular-nums text-white/70 w-9 text-right shrink-0">
              {formatTime(currentTime)}
            </span>

            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.25}
              value={currentTime}
              onChange={(e) => onSeek(parseFloat(e.target.value))}
              aria-label="Seek track progress"
              className="crew-range flex-1"
              style={{
                background: `linear-gradient(to right, #FFD600 0%, #FFD600 ${progressPercent}%, rgba(255,255,255,0.2) ${progressPercent}%, rgba(255,255,255,0.2) 100%)`,
                borderRadius: '9999px',
                height: '5px',
              }}
            />

            <span className="font-mono text-[11px] tabular-nums text-white/55 w-9 shrink-0">
              {formatTime(duration)}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
