import { useEffect, useState } from 'react';
import { crewAudioEngine } from '../audio/crewAudioEngine';

export function Equalizer({
  isPlaying,
  barCount = 5,
  variant = 'yellow',
  heightClass = 'h-4',
}) {
  const [bands, setBands] = useState(() =>
    Array.from({ length: barCount }, (_, i) => 0.22 + (i % 3) * 0.14)
  );

  useEffect(() => {
    if (!isPlaying) {
      setBands(Array.from({ length: barCount }, () => 0.18));
      return;
    }

    let frameId = 0;
    let lastUpdate = 0;

    const tick = (now) => {
      if (now - lastUpdate > 42) {
        lastUpdate = now;
        const live = crewAudioEngine.getFrequencyBands(barCount);
        setBands(live);
      }
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isPlaying, barCount]);

  const barColor = variant === 'yellow' ? 'bg-[#FFD600]' : 'bg-[#181818]';

  return (
    <span
      className={`inline-flex items-end gap-[3px] ${heightClass}`}
      aria-hidden="true"
    >
      {bands.map((level, idx) => (
        <span
          key={idx}
          className={`eq-bar w-[3px] h-full rounded-full ${barColor}`}
          style={{
            transform: `scaleY(${isPlaying ? level.toFixed(2) : 0.2})`,
            opacity: isPlaying ? 1 : 0.4,
          }}
        />
      ))}
    </span>
  );
}
