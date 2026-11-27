import { useEffect, useMemo, useState } from 'react';
import { Crown, Medal, Search, ArrowUpDown, Trophy } from 'lucide-react';
import { fetchLeaderboard } from '../services/api';

export default function LeaderboardPage() {
  const [period, setPeriod] = useState('weekly');
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('rank');

  useEffect(() => {
    setLoading(true);
    fetchLeaderboard(period)
      .then((res) => setPlayers(res.data))
      .finally(() => setLoading(false));
  }, [period]);

  const sortedAndFiltered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = players.filter(
      (p) =>
        !q ||
        p.username.toLowerCase().includes(q) ||
        (p.team || '').toLowerCase().includes(q) ||
        (p.game || '').toLowerCase().includes(q)
    );
    return [...filtered].sort((a, b) => {
      if (sortBy === 'points') return b.points - a.points;
      if (sortBy === 'wins') return b.wins - a.wins;
      return a.rank - b.rank;
    });
  }, [players, search, sortBy]);

  const topThree = players.slice(0, 3);
  const podiumOrder =
    topThree.length === 3 ? [topThree[1], topThree[0], topThree[2]] : topThree;

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#38D9FF]">
              <Crown className="w-4 h-4" />
              Verified Arena Rankings
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-black uppercase text-white mt-2">
              Global <span className="neon-text-gradient">Leaderboard</span>
            </h1>
            <p className="text-[#A4ACC4] mt-2 max-w-2xl">
              Dynamic standings computed directly from stored match scores, tournament wins, and
              seasonal records.
            </p>
          </div>

          <div className="inline-flex p-1.5 rounded-2xl bg-[#11111F] border border-[#9B5CFF]/30 self-start">
            {[
              { id: 'weekly', label: 'Weekly' },
              { id: 'monthly', label: 'Monthly' },
              { id: 'all-time', label: 'All-Time' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPeriod(tab.id)}
                className={`px-5 py-2.5 rounded-xl font-display text-xs uppercase tracking-wider transition-all ${
                  period === tab.id
                    ? 'bg-gradient-to-r from-[#9B5CFF] to-[#38D9FF] text-white shadow-neon-purple'
                    : 'text-[#A4ACC4] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {!loading && podiumOrder.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end pt-4">
            {podiumOrder.map((player) => {
              const isFirst = player.rank === 1;
              const isSecond = player.rank === 2;
              return (
                <div
                  key={`${period}-podium-${player.username}`}
                  className={`glass-card rounded-3xl p-6 text-center relative transition-transform duration-300 hover:-translate-y-1 ${
                    isFirst
                      ? 'md:-translate-y-4 border-[#38D9FF]/65 shadow-[0_0_38px_rgba(56,217,255,0.28)]'
                      : isSecond
                      ? 'border-[#9B5CFF]/50 shadow-[0_0_24px_rgba(155,92,255,0.2)]'
                      : 'border-amber-400/40'
                  }`}
                >
                  <div
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-display text-xs font-bold mb-4 ${
                      isFirst
                        ? 'bg-[#38D9FF] text-[#080812]'
                        : isSecond
                        ? 'bg-[#9B5CFF] text-white'
                        : 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                    }`}
                  >
                    {isFirst ? <Crown className="w-3.5 h-3.5" /> : <Medal className="w-3.5 h-3.5" />}
                    RANK #{player.rank}
                  </div>

                  <div className="relative w-20 h-20 mx-auto mb-3">
                    <img
                      src={player.avatar || '/images/hero-arena.jpg'}
                      alt={player.username}
                      className={`w-full h-full rounded-2xl bg-[#080812] object-cover p-1 border-2 ${
                        isFirst ? 'border-[#38D9FF]' : 'border-[#9B5CFF]/70'
                      }`}
                    />
                  </div>

                  <h3 className="font-display text-xl font-extrabold text-white">
                    {player.username}
                  </h3>
                  <p className="text-xs font-mono text-[#38D9FF] mt-0.5">{player.team}</p>
                  <p className="text-xs text-[#A4ACC4] mt-1">{player.game}</p>

                  <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-white/10">
                    <div>
                      <div className="font-display text-xl font-bold text-white">
                        {player.points.toLocaleString()}
                      </div>
                      <div className="text-[10px] font-mono uppercase text-[#A4ACC4]">
                        Total Score
                      </div>
                    </div>
                    <div>
                      <div className="font-display text-xl font-bold text-[#38D9FF]">
                        {player.wins}
                      </div>
                      <div className="text-[10px] font-mono uppercase text-[#A4ACC4]">Wins</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        )}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#38D9FF] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter player, squad, or game..."
              aria-label="Filter leaderboard"
              className="w-full rounded-xl bg-[#11111F] border border-white/15 pl-11 pr-4 py-2.5 text-sm text-white placeholder-[#A4ACC4]/60 focus:outline-none focus:border-[#38D9FF]"
            />
          </div>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-[#9B5CFF]" />
            <span className="text-xs font-mono uppercase text-[#A4ACC4]">Sort By:</span>
            {[
              { id: 'rank', label: 'Rank' },
              { id: 'points', label: 'Points' },
              { id: 'wins', label: 'Wins' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSortBy(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-colors ${
                  sortBy === opt.id
                    ? 'bg-[#38D9FF]/20 text-[#38D9FF] border border-[#38D9FF]/40'
                    : 'bg-[#11111F] text-[#A4ACC4] border border-white/10 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl overflow-hidden border-[#9B5CFF]/25">
          {loading ? (
            <div className="p-10 space-y-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-14 rounded-xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : sortedAndFiltered.length === 0 ? (
            <div className="p-12 text-center text-[#A4ACC4]">
              No leaderboard entries match your search.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0B0B17] border-b border-white/10 text-[11px] font-mono uppercase tracking-wider text-[#A4ACC4]">
                    <th className="py-4 px-5">Rank</th>
                    <th className="py-4 px-5">Player</th>
                    <th className="py-4 px-5 hidden md:table-cell">Primary Game</th>
                    <th className="py-4 px-5 text-right">Wins</th>
                    <th className="py-4 px-5 text-right hidden sm:table-cell">Win Rate</th>
                    <th className="py-4 px-5 text-right">Total Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {sortedAndFiltered.map((player) => {
                    const topThreeBadge = player.rank <= 3;
                    return (
                      <tr
                        key={`${period}-row-${player.username}`}
                        className="hover:bg-[#38D9FF]/5 transition-colors"
                      >
                        <td className="py-4 px-5">
                          <span
                            className={`inline-flex items-center justify-center w-9 h-9 rounded-xl font-display text-sm font-bold ${
                              player.rank === 1
                                ? 'bg-[#38D9FF] text-[#080812]'
                                : player.rank === 2
                                ? 'bg-[#9B5CFF] text-white'
                                : player.rank === 3
                                ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                                : 'bg-[#080812] text-[#A4ACC4] border border-white/10'
                            }`}
                          >
                            #{player.rank}
                          </span>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3.5">
                            <img
                              src={player.avatar || '/images/hero-arena.jpg'}
                              alt={player.username}
                              className={`w-10 h-10 rounded-xl bg-[#080812] object-cover p-0.5 border ${
                                topThreeBadge ? 'border-[#38D9FF]/60' : 'border-white/15'
                              }`}
                            />
                            <div>
                              <div className="font-display text-sm font-bold text-white flex items-center gap-2">
                                {player.username}
                                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#9B5CFF]/20 text-[#9B5CFF]">
                                  [{player.tag}]
                                </span>
                              </div>
                              <div className="text-xs text-[#A4ACC4]">{player.team}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-5 hidden md:table-cell text-sm text-[#A4ACC4]">
                          {player.game}
                        </td>
                        <td className="py-4 px-5 text-right font-mono text-sm font-semibold text-[#38D9FF]">
                          {player.wins}
                        </td>
                        <td className="py-4 px-5 text-right font-mono text-sm text-[#A4ACC4] hidden sm:table-cell">
                          {player.winRate}
                        </td>
                        <td className="py-4 px-5 text-right">
                          <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-white">
                            {topThreeBadge && <Trophy className="w-3.5 h-3.5 text-[#38D9FF]" />}
                            {player.points.toLocaleString()}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
