export default function AnjavashLogo({ size = 'md', showWordmark = true, className = '' }) {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl sm:text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl',
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className={`relative flex items-center justify-center ${iconSizes[size] || iconSizes.md}`}>
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#9B5CFF]/40 to-[#38D9FF]/40 blur-md" />
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full drop-shadow-[0_0_12px_rgba(56,217,255,0.65)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="anjGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38D9FF" />
              <stop offset="55%" stopColor="#9B5CFF" />
              <stop offset="100%" stopColor="#38D9FF" />
            </linearGradient>
          </defs>
          <path
            d="M32 4L56 16V40L32 60L8 40V16L32 4Z"
            fill="#0D0D1B"
            stroke="url(#anjGrad)"
            strokeWidth="2.5"
          />
          <path
            d="M32 14L46 44H39.5L32 27.5L24.5 44H18L32 14Z"
            fill="url(#anjGrad)"
          />
          <path
            d="M25 38H39L36.5 43H27.5L25 38Z"
            fill="#38D9FF"
          />
          <circle cx="32" cy="10" r="2" fill="#38D9FF" />
        </svg>
      </div>
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display font-extrabold tracking-[0.16em] uppercase neon-text-gradient ${
              textSizes[size] || textSizes.md
            }`}
          >
            ANJAVASH
          </span>
          <span className="font-mono text-[9px] tracking-[0.28em] text-[#38D9FF]/80 uppercase mt-0.5">
            CYBER ESPORTS
          </span>
        </div>
      )}
    </div>
  );
}
