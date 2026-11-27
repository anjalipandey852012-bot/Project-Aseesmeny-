import { Users, Star, Play, Flame } from 'lucide-react';

export default function GameCard({ game, onPlay }) {
  return (
    <article className="glass-card-hover rounded-2xl overflow-hidden flex flex-col group">
      <div className="relative h-52 overflow-hidden bg-[#0D0D1A]">
        <img
          src={game.image}
          alt={game.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#11111F] via-[#11111F]/30 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#080812]/80 backdrop-blur-md border border-[#38D9FF]/35 text-[11px] font-mono font-semibold text-[#38D9FF]">
            {game.trending && <Flame className="w-3.5 h-3.5 text-[#9B5CFF]" />}
            {game.badge || game.category}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#080812]/80 backdrop-blur-md border border-white/15 text-xs font-mono font-bold text-amber-300">
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            {game.rating}
          </span>
        </div>

        {/* Bottom Category Pill */}
        <div className="absolute bottom-3 left-3">
          <span className="px-2.5 py-1 rounded-md bg-[#9B5CFF]/25 border border-[#9B5CFF]/50 text-[11px] font-display uppercase tracking-wider text-white">
            {game.category}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold tracking-wide text-white group-hover:text-[#38D9FF] transition-colors">
            {game.title}
          </h3>
          <p className="text-xs font-mono text-[#9B5CFF] mt-1">{game.mode}</p>
          <p className="text-sm text-[#A4ACC4] mt-2.5 leading-relaxed line-clamp-3">
            {game.description}
          </p>
        </div>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#A4ACC4]">
            <Users className="w-4 h-4 text-[#38D9FF]" />
            <span>
              <strong className="text-white font-semibold">{game.players}</strong> active
            </span>
          </div>

          <button
            type="button"
            onClick={() => onPlay(game)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#9B5CFF] to-[#38D9FF] text-white font-display text-xs font-bold uppercase tracking-wider shadow-[0_0_16px_rgba(56,217,255,0.3)] hover:shadow-[0_0_24px_rgba(56,217,255,0.6)] transition-all active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Play Now
          </button>
        </div>
      </div>
    </article>
  );
}
