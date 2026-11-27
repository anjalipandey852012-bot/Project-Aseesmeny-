import { useState } from 'react';
import { X, Server, Zap, ShieldCheck, Play } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const REGIONS = ['Asia Pacific (Tokyo • 18ms)', 'Europe Central (Frankfurt • 24ms)', 'North America (Virginia • 29ms)'];

export default function PlayModal({ game, onClose }) {
  const [region, setRegion] = useState(REGIONS[0]);
  const [queueMode, setQueueMode] = useState('Ranked Competitive');
  const [launching, setLaunching] = useState(false);
  const { addToast } = useToast();

  if (!game) return null;

  const handleLaunch = () => {
    setLaunching(true);
    setTimeout(() => {
      setLaunching(false);
      addToast({
        type: 'success',
        title: `Matchmaking Initialized: ${game.title}`,
        message: `${queueMode} queued on ${region}.`,
      });
      onClose();
    }, 850);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="play-modal-title"
    >
      <div className="glass-card border-[#38D9FF]/40 rounded-2xl max-w-lg w-full overflow-hidden shadow-[0_0_50px_rgba(56,217,255,0.2)]">
        <div className="relative h-44">
          <img src={game.image} alt={game.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11111F] via-[#11111F]/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-[#080812]/80 border border-white/15 text-white flex items-center justify-center hover:border-[#38D9FF] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-3 left-5">
            <span className="px-2.5 py-0.5 rounded bg-[#9B5CFF]/30 border border-[#9B5CFF]/60 text-[10px] font-mono uppercase text-white">
              {game.category}
            </span>
            <h3 id="play-modal-title" className="font-display text-xl font-bold text-white mt-1">
              {game.title}
            </h3>
          </div>
        </div>

        <div className="p-6 space-y-5 bg-[#11111F]">
          <p className="text-sm text-[#A4ACC4] leading-relaxed">{game.description}</p>

          <div className="space-y-3">
            <label className="block text-xs font-mono uppercase tracking-wider text-[#38D9FF]">
              <Server className="w-3.5 h-3.5 inline mr-1.5" />
              Select Arena Server
            </label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full rounded-xl bg-[#080812] border border-[#9B5CFF]/30 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#38D9FF]"
            >
              {REGIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-mono uppercase tracking-wider text-[#38D9FF]">
              <Zap className="w-3.5 h-3.5 inline mr-1.5" />
              Queue Protocol
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {['Ranked Competitive', 'Quick Arena Skirmish'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setQueueMode(mode)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-medium border transition-all ${
                    queueMode === mode
                      ? 'bg-[#38D9FF]/15 border-[#38D9FF] text-white'
                      : 'bg-[#080812] border-white/10 text-[#A4ACC4] hover:border-white/30'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#A4ACC4] bg-[#080812]/80 rounded-xl px-3.5 py-2.5 border border-white/5">
            <ShieldCheck className="w-4 h-4 text-[#38D9FF] shrink-0" />
            <span>ANJAVASH Vanguard Anti-Cheat active • Demo Launcher Preview</span>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-white/15 text-sm text-[#A4ACC4] hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={launching}
              onClick={handleLaunch}
              className="btn-cyber-primary !py-2.5 disabled:opacity-60"
            >
              <Play className="w-4 h-4 fill-current" />
              {launching ? 'Connecting Lobby...' : 'Enter Arena'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
