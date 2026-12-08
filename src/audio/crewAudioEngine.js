import { CLIP_DURATION_SECONDS } from '../data/crewMembers';

export const YT_HOST_ELEMENT_ID = 'yt-crew-stage-player';

class CrewAudioEngine {
  constructor() {
    this.ytPlayer = null;
    this.ytReady = false;
    this.ytApiRequested = false;
    this.pendingPlay = null;

    this.currentMember = null;
    this.isPlaying = false;
    this.volume = 0.75;
    this.elapsedSeconds = 0;
    this.tickerTimer = null;
    this.callbacks = {};
  }

  setCallbacks(callbacks) {
    this.callbacks = callbacks || {};
  }

  init() {
    if (typeof window === 'undefined') return;
    if (!document.getElementById(YT_HOST_ELEMENT_ID)) return;

    if (window.YT && window.YT.Player) {
      this.createYouTubePlayer();
      return;
    }

    if (this.ytApiRequested) return;
    this.ytApiRequested = true;

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevCallback) prevCallback();
      this.createYouTubePlayer();
    };

    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    document.head.appendChild(script);
  }

  createYouTubePlayer() {
    if (this.ytPlayer || !window.YT || !window.YT.Player) return;
    if (!document.getElementById(YT_HOST_ELEMENT_ID)) return;

    this.ytPlayer = new window.YT.Player(YT_HOST_ELEMENT_ID, {
      height: '100%',
      width: '100%',
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        origin: window.location.origin,
        playsinline: 1,
        rel: 0,
      },
      events: {
        onReady: () => {
          this.ytReady = true;
          if (this.ytPlayer) {
            this.ytPlayer.setVolume(Math.round(this.volume * 100));
          }
          if (this.pendingPlay) {
            const { member, startAt } = this.pendingPlay;
            this.pendingPlay = null;
            this.playMember(member, startAt);
          }
        },
        onStateChange: (event) => {
          if (!this.currentMember) return;
          if (event.data === 1) {
            this.isPlaying = true;
            this.startTicker();
            if (this.callbacks.onPlaybackStarted) {
              this.callbacks.onPlaybackStarted(this.currentMember);
            }
          }
          if (event.data === 0 && this.isPlaying) {
            this.finishClip();
          }
        },
        onAutoplayBlocked: () => {
          if (!this.currentMember) return;
          this.isPlaying = false;
          this.stopTickerOnly();
          if (this.callbacks.onAutoplayBlocked) {
            this.callbacks.onAutoplayBlocked(this.currentMember);
          }
        },
        onError: (event) => {
          if (!this.currentMember) return;
          this.isPlaying = false;
          this.stopTickerOnly();
          const code = event.data;
          const reason =
            code === 101 || code === 150
              ? 'YouTube owner disabled embedding for this track'
              : code === 100
                ? 'This YouTube video is private or unavailable'
                : 'Could not embed this YouTube track';
          if (this.callbacks.onPlaybackError) {
            this.callbacks.onPlaybackError(this.currentMember, reason);
          }
        },
      },
    });
  }

  async playMember(member, startAt = 0) {
    if (!member || !member.youtubeId) return;
    this.init();
    this.stopTickerOnly();

    this.currentMember = member;
    this.elapsedSeconds = Math.max(0, Math.min(startAt, CLIP_DURATION_SECONDS));
    this.isPlaying = true;

    if (this.ytReady && this.ytPlayer) {
      this.ytPlayer.setVolume(Math.round(this.volume * 100));
      this.ytPlayer.loadVideoById({
        videoId: member.youtubeId,
        startSeconds: this.elapsedSeconds,
      });
      this.ytPlayer.playVideo();
    } else {
      this.pendingPlay = { member, startAt: this.elapsedSeconds };
    }

    this.startTicker();
    if (this.callbacks.onTimeUpdate) {
      this.callbacks.onTimeUpdate(this.elapsedSeconds, CLIP_DURATION_SECONDS);
    }
  }

  async resume() {
    if (!this.currentMember || !this.currentMember.youtubeId) return;
    if (this.elapsedSeconds >= CLIP_DURATION_SECONDS) {
      await this.playMember(this.currentMember, 0);
      return;
    }

    this.isPlaying = true;
    if (this.ytReady && this.ytPlayer) {
      this.ytPlayer.playVideo();
    }
    this.startTicker();
  }

  pause() {
    this.isPlaying = false;
    this.pendingPlay = null;
    this.stopTickerOnly();
    if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // ignore if player not ready
      }
    }
  }

  stop() {
    this.isPlaying = false;
    this.pendingPlay = null;
    this.stopTickerOnly();
    this.elapsedSeconds = 0;
    this.currentMember = null;
    if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.stopVideo();
      } catch {
        // ignore
      }
    }
  }

  seek(seconds) {
    if (!this.currentMember) return;
    const clamped = Math.max(0, Math.min(seconds, CLIP_DURATION_SECONDS));
    this.elapsedSeconds = clamped;
    if (this.ytReady && this.ytPlayer) {
      this.ytPlayer.seekTo(clamped, true);
    }
    if (this.callbacks.onTimeUpdate) {
      this.callbacks.onTimeUpdate(this.elapsedSeconds, CLIP_DURATION_SECONDS);
    }
  }

  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.setVolume(Math.round(this.volume * 100));
      } catch {
        // ignore
      }
    }
  }

  getFrequencyBands(bandCount = 12) {
    if (!this.isPlaying) {
      return Array.from({ length: bandCount }, () => 0.16);
    }
    const bpm = (this.currentMember && this.currentMember.bpm) || 110;
    const t = performance.now() / 1000;
    const beatPhase = (t * bpm) / 60;
    return Array.from({ length: bandCount }, (_, i) => {
      const waveA = Math.sin(beatPhase * Math.PI * 2 + i * 0.85) * 0.34;
      const waveB = Math.cos(beatPhase * Math.PI + i * 1.4) * 0.24;
      return Math.max(0.18, Math.min(1, 0.48 + waveA + waveB));
    });
  }

  finishClip() {
    this.isPlaying = false;
    this.pendingPlay = null;
    this.stopTickerOnly();
    this.elapsedSeconds = 0;

    if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.stopVideo();
      } catch {
        // ignore
      }
    }

    if (this.callbacks.onTimeUpdate) {
      this.callbacks.onTimeUpdate(0, CLIP_DURATION_SECONDS);
    }
    if (this.callbacks.onClipFinished) {
      this.callbacks.onClipFinished();
    }
  }

  stopTickerOnly() {
    if (this.tickerTimer !== null) {
      window.clearInterval(this.tickerTimer);
      this.tickerTimer = null;
    }
  }

  startTicker() {
    this.stopTickerOnly();
    this.tickerTimer = window.setInterval(() => {
      if (!this.isPlaying || !this.currentMember) return;

      if (this.ytReady && this.ytPlayer && this.ytPlayer.getPlayerState) {
        const state = this.ytPlayer.getPlayerState();
        if (state === 1) {
          const ytTime = this.ytPlayer.getCurrentTime
            ? this.ytPlayer.getCurrentTime()
            : this.elapsedSeconds;
          this.elapsedSeconds = Math.max(this.elapsedSeconds, ytTime);

          if (this.elapsedSeconds >= CLIP_DURATION_SECONDS) {
            this.finishClip();
            return;
          }
          if (this.callbacks.onTimeUpdate) {
            this.callbacks.onTimeUpdate(this.elapsedSeconds, CLIP_DURATION_SECONDS);
          }
        }
      }
    }, 80);
  }
}

export const crewAudioEngine = new CrewAudioEngine();
