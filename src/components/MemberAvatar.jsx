const TONE_MAP = {
  gold: {
    bg: 'from-[#FFE55C] via-[#FFD600] to-[#F5B800]',
    ring: 'border-[#181818]/15',
    text: 'text-[#181818]',
    groove: 'bg-[#181818]/10',
  },
  ink: {
    bg: 'from-[#2A2A2A] via-[#1C1C1C] to-[#121212]',
    ring: 'border-[#FFD600]/25',
    text: 'text-[#FFD600]',
    groove: 'bg-[#FFD600]/15',
  },
  ochre: {
    bg: 'from-[#FFF4B8] via-[#FFE270] to-[#FFC107]',
    ring: 'border-[#181818]/15',
    text: 'text-[#181818]',
    groove: 'bg-[#181818]/10',
  },
  sand: {
    bg: 'from-[#F7F0DA] via-[#EFE3BF] to-[#E3CF96]',
    ring: 'border-[#181818]/15',
    text: 'text-[#181818]',
    groove: 'bg-[#181818]/10',
  },
};

export function MemberAvatar({
  member,
  isPlaying = false,
  size = 'lg',
}) {
  const palette = TONE_MAP[member.accentTone] || TONE_MAP.gold;

  if (size === 'sm') {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${palette.bg} flex items-center justify-center select-none`}
        aria-hidden="true"
      >
        <span className={`font-display text-sm font-extrabold tracking-tight ${palette.text}`}>
          {member.monogram}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${palette.bg} flex items-center justify-center overflow-hidden select-none`}
      aria-hidden="true"
    >
      <div
        className={`absolute w-[82%] h-[82%] rounded-full border ${palette.ring} transition-transform duration-500 ${
          isPlaying ? 'scale-105' : 'scale-100'
        }`}
      />
      <div className={`absolute w-[58%] h-[58%] rounded-full border ${palette.ring}`} />
      <div className={`absolute w-24 h-24 rounded-full blur-xl ${palette.groove}`} />

      <div className="relative flex flex-col items-center justify-center text-center px-3">
        <span
          className={`font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none ${palette.text}`}
        >
          {member.monogram}
        </span>
      </div>
    </div>
  );
}
