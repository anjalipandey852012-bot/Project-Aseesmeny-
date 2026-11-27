import { useEffect, useState } from 'react';

function getTimeLeft(targetDate) {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  };
}

const pad = (val) => String(val).padStart(2, '0');

export default function CountdownTimer({ targetDate, compact = false }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));

  useEffect(() => {
    setTimeLeft(getTimeLeft(targetDate));
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (timeLeft.expired) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#38D9FF]/15 border border-[#38D9FF]/40 font-mono text-xs uppercase text-[#38D9FF]">
        <span className="w-2 h-2 rounded-full bg-[#38D9FF] animate-ping" />
        LIVE IN PROGRESS
      </span>
    );
  }

  const blocks = [
    { label: 'D', full: 'Days', value: pad(timeLeft.days) },
    { label: 'H', full: 'Hrs', value: pad(timeLeft.hours) },
    { label: 'M', full: 'Min', value: pad(timeLeft.minutes) },
    { label: 'S', full: 'Sec', value: pad(timeLeft.seconds) },
  ];

  return (
    <div className={`flex items-center ${compact ? 'gap-1.5' : 'gap-2.5'}`}>
      {blocks.map((block) => (
        <div
          key={block.label}
          className={`${
            compact ? 'px-2 py-1 min-w-[40px]' : 'px-3 py-2 min-w-[54px]'
          } rounded-xl bg-[#080812]/90 border border-[#9B5CFF]/30 text-center`}
        >
          <div
            className={`font-mono font-bold text-[#38D9FF] leading-none ${
              compact ? 'text-sm' : 'text-lg sm:text-xl'
            }`}
          >
            {block.value}
          </div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-[#A4ACC4] mt-1">
            {compact ? block.label : block.full}
          </div>
        </div>
      ))}
    </div>
  );
}
