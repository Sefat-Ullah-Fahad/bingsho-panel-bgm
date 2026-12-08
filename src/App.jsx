import { useCallback, useEffect, useState } from 'react';
import { crewAudioEngine, YT_HOST_ELEMENT_ID } from './audio/crewAudioEngine';
import { AboutStatsSection } from './components/AboutStatsSection';
import { FloatingPlayer } from './components/FloatingPlayer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { TeamSection } from './components/TeamSection';
import { CLIP_DURATION_SECONDS, CREW_MEMBERS } from './data/crewMembers';

export default function App() {
  const [activeMember, setActiveMember] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(CLIP_DURATION_SECONDS);
  const [volume, setVolume] = useState(0.75);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isIdleDismissed, setIsIdleDismissed] = useState(false);
  const [clipFinished, setClipFinished] = useState(false);
  const [playbackError, setPlaybackError] = useState(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const playableMembers = CREW_MEMBERS.filter((m) => Boolean(m.youtubeId));

  const playMemberTrack = useCallback((member) => {
    if (!member || !member.youtubeId) return;
    setActiveMember(member);
    setDuration(member.duration);
    setCurrentTime(0);
    setIsPlaying(true);
    setIsIdleDismissed(false);
    setClipFinished(false);
    setPlaybackError(null);
    setAutoplayBlocked(false);
    crewAudioEngine.playMember(member, 0);
  }, []);

  const handleSelectMember = useCallback(
    (member) => {
      if (!member || !member.youtubeId) return;
      if (activeMember && activeMember.id === member.id) {
        if (isPlaying) {
          crewAudioEngine.pause();
          setIsPlaying(false);
        } else if (clipFinished || playbackError) {
          playMemberTrack(member);
        } else {
          setIsPlaying(true);
          setClipFinished(false);
          crewAudioEngine.resume();
        }
      } else {
        playMemberTrack(member);
      }
    },
    [activeMember, isPlaying, clipFinished, playbackError, playMemberTrack]
  );

  const handleTogglePlayPause = useCallback(() => {
    if (!activeMember) {
      if (playableMembers.length > 0) {
        playMemberTrack(playableMembers[0]);
      }
      return;
    }
    if (isPlaying) {
      crewAudioEngine.pause();
      setIsPlaying(false);
    } else if (clipFinished || playbackError) {
      playMemberTrack(activeMember);
    } else {
      setIsPlaying(true);
      setClipFinished(false);
      crewAudioEngine.resume();
    }
  }, [activeMember, isPlaying, clipFinished, playbackError, playMemberTrack, playableMembers]);

  const handlePrev = useCallback(() => {
    if (playableMembers.length === 0) return;
    if (!activeMember) {
      playMemberTrack(playableMembers[playableMembers.length - 1]);
      return;
    }
    const idx = playableMembers.findIndex((m) => m.id === activeMember.id);
    const prevIdx =
      idx === -1
        ? playableMembers.length - 1
        : (idx - 1 + playableMembers.length) % playableMembers.length;
    playMemberTrack(playableMembers[prevIdx]);
  }, [activeMember, playMemberTrack, playableMembers]);

  const handleNext = useCallback(() => {
    if (playableMembers.length === 0) return;
    if (!activeMember) {
      playMemberTrack(playableMembers[0]);
      return;
    }
    const idx = playableMembers.findIndex((m) => m.id === activeMember.id);
    const nextIdx = idx === -1 ? 0 : (idx + 1) % playableMembers.length;
    playMemberTrack(playableMembers[nextIdx]);
  }, [activeMember, playMemberTrack, playableMembers]);

  const handleSeek = useCallback((time) => {
    setCurrentTime(time);
    setClipFinished(false);
    crewAudioEngine.seek(time);
  }, []);

  const handleVolumeChange = useCallback((nextVolume) => {
    setVolume(nextVolume);
    crewAudioEngine.setVolume(nextVolume);
  }, []);

  const handleClosePlayer = useCallback(() => {
    if (activeMember) {
      crewAudioEngine.stop();
      setActiveMember(null);
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(CLIP_DURATION_SECONDS);
      setIsMinimized(false);
      setClipFinished(false);
      setPlaybackError(null);
      setAutoplayBlocked(false);
    } else {
      setIsIdleDismissed(true);
    }
  }, [activeMember]);

  useEffect(() => {
    crewAudioEngine.init();
    crewAudioEngine.setCallbacks({
      onTimeUpdate: (time, dur) => {
        setCurrentTime(time);
        setDuration(dur);
      },
      onClipFinished: () => {
        setIsPlaying(false);
        setCurrentTime(0);
        setClipFinished(true);
      },
      onPlaybackStarted: () => {
        setIsPlaying(true);
        setAutoplayBlocked(false);
      },
      onAutoplayBlocked: () => {
        setIsPlaying(false);
        setAutoplayBlocked(true);
      },
      onPlaybackError: (_member, reason) => {
        setIsPlaying(false);
        setPlaybackError(reason);
      },
    });

    return () => {
      crewAudioEngine.stop();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5] text-[#181818] overflow-x-clip">
      <Navbar
        isPlaying={isPlaying}
        activeMemberName={activeMember ? activeMember.name : null}
        onToggleMix={handleTogglePlayPause}
      />

      <main className="flex-1">
        <HeroSection
          totalMembers={CREW_MEMBERS.length}
          activeMemberName={activeMember ? activeMember.name : null}
          isPlaying={isPlaying}
        />

        <TeamSection
          members={CREW_MEMBERS}
          activeMember={activeMember}
          isPlaying={isPlaying}
          clipFinished={clipFinished}
          playbackError={playbackError}
          onSelectMember={handleSelectMember}
        />

        <AboutStatsSection />
      </main>

      <div
        className={`fixed overflow-hidden ${
          autoplayBlocked
            ? 'bottom-28 right-3 z-[60] w-[280px] h-[236px] max-w-[calc(100vw-24px)] rounded-xl border border-[#FFD600]/50 bg-[#181818] text-white shadow-xl'
            : 'bottom-0 right-0 w-[220px] h-[200px] opacity-0 pointer-events-none -z-10'
        }`}
        aria-hidden={!autoplayBlocked}
      >
        {autoplayBlocked && (
          <p className="px-3 py-2 text-xs font-medium text-[#FFD600]">
            Playback was blocked. Press Play in the YouTube player.
          </p>
        )}
        <div
          id={YT_HOST_ELEMENT_ID}
          className={`w-full ${autoplayBlocked ? 'h-[200px]' : 'h-full'}`}
        />
      </div>

      <FloatingPlayer
        activeMember={activeMember}
        isPlaying={isPlaying}
        clipFinished={clipFinished}
        playbackError={playbackError}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        isMinimized={isMinimized}
        isDismissed={isIdleDismissed}
        onTogglePlayPause={handleTogglePlayPause}
        onPrev={handlePrev}
        onNext={handleNext}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onToggleMinimize={() => setIsMinimized((prev) => !prev)}
        onClose={handleClosePlayer}
        onReopenIdle={() => setIsIdleDismissed(false)}
        onQuickStart={() => playableMembers[0] && playMemberTrack(playableMembers[0])}
      />
    </div>
  );
}
