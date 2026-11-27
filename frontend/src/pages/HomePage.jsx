import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Gamepad2,
  Users,
  Trophy,
  Crown,
  Sparkles,
  Disc,
  Shield,
  Zap,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import AnjavashLogo from '../components/AnjavashLogo';
import AnimatedCounter from '../components/AnimatedCounter';
import CountdownTimer from '../components/CountdownTimer';
import GameCard from '../components/GameCard';
import PlayModal from '../components/PlayModal';
import TournamentRegisterModal from '../components/TournamentRegisterModal';
import { GAME_CATEGORIES } from '../data/sampleData';
import { fetchGames, fetchLeaderboard, fetchTournaments } from '../services/api';

export default function HomePage() {
  const [games, setGames] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [leaders, setLeaders] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedGame, setSelectedGame] = useState(null);
  const [registerTarget, setRegisterTarget] = useState(null);
  const [registeredIds, setRegisteredIds] = useState([]);

  useEffect(() => {
    fetchGames().then((res) => setGames(res.data));
    fetchTournaments().then((res) => setTournaments(res.data));
    fetchLeaderboard('weekly').then((res) => setLeaders(res.data));
  }, []);

  const filteredGames =
    activeCategory === 'All'
      ? games.slice(0, 6)
      : games.filter((g) => g.category === activeCategory).slice(0, 6);

  const primeTournament = tournaments.find((t) => t.featured) || tournaments[0];
  const topThree = leaders.slice(0, 3);

  const handleRegistered = (id) => {
    setRegisteredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="relative overflow-hidden">
      {/* 1. FULL-SCREEN HERO SECTION */}
      <section className="relative min-h-[calc(100vh-5rem)] flex items-center py-16 sm:py-20 overflow-hidden">
        <img
          src="/images/hero-arena.jpg"
          alt="ANJAVASH Cyber Esports Arena"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080812]/80 via-[#080812]/70 to-[#080812]" />
        <div className="absolute inset-0 cyber-grid-bg opacity-35 pointer-events-none" />

        {/* Ambient Neon Glows */}
        <div className="absolute -top-24 left-1/4 w-[420px] h-[420px] bg-[#9B5CFF]/25 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-[380px] h-[380px] bg-[#38D9FF]/20 rounded-full blur-[130px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
          <div className="mb-6 animate-float">
            <AnjavashLogo size="lg" showWordmark={false} />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#11111F]/90 border border-[#38D9FF]/40 shadow-[0_0_20px_rgba(56,217,255,0.2)] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#38D9FF] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#38D9FF]">
              ANJAVASH GLOBAL ESPORTS ARENA
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight uppercase max-w-5xl leading-[1.08] neon-text-gradient drop-shadow-[0_0_30px_rgba(155,92,255,0.45)]">
            ENTER THE WORLD OF GAMING
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[#D4DCF0] max-w-2xl font-medium tracking-wide">
            Play Beyond Limits. Compete Without Boundaries.
          </p>

          <p className="mt-3 text-sm sm:text-base text-[#A4ACC4] max-w-xl">
            Step into high-stakes cyber tournaments, climb verified seasonal leaderboards, and unite
            with elite players worldwide.
          </p>

          {/* Hero CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link to="/games" className="btn-cyber-primary w-full sm:w-auto !px-8 !py-4">
              <Gamepad2 className="w-5 h-5" />
              Explore Games
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/community" className="btn-cyber-outline w-full sm:w-auto !px-8 !py-4">
              <Users className="w-5 h-5 text-[#38D9FF]" />
              Join Community
            </Link>
          </div>

          {/* Animated Telemetry Stats */}
          <div className="mt-14 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-card rounded-2xl p-5 text-center border-[#38D9FF]/25">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#38D9FF]">
                <AnimatedCounter target={1420000} suffix="+" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mt-1.5">
                Active Players
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5 text-center border-[#9B5CFF]/25">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#9B5CFF]">
                <AnimatedCounter target={48} suffix="+" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mt-1.5">
                Available Games
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5 text-center border-[#38D9FF]/25">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                <AnimatedCounter target={120} suffix="+" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mt-1.5">
                Live Tournaments
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5 text-center border-[#9B5CFF]/25">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#38D9FF]">
                <AnimatedCounter target={2500000} prefix="$" suffix="+" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mt-1.5">
                Annual Prize Pools
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED GAMES SECTION */}
      <section className="py-20 bg-[#0B0B17]/80 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#38D9FF]">
                <Sparkles className="w-4 h-4" />
                Competitive Library
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white mt-2">
                Featured <span className="text-[#9B5CFF]">Games</span>
              </h2>
            </div>

            <Link
              to="/games"
              className="inline-flex items-center gap-1.5 text-sm font-display uppercase tracking-wider text-[#38D9FF] hover:text-white transition-colors"
            >
              View Full Catalogue
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Category Pills */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-8">
            {GAME_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 px-4 py-2 rounded-xl font-display text-xs uppercase tracking-wider transition-all ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-[#9B5CFF] to-[#38D9FF] text-white shadow-[0_0_18px_rgba(155,92,255,0.45)]'
                    : 'bg-[#11111F] border border-white/10 text-[#A4ACC4] hover:text-white hover:border-[#38D9FF]/40'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGames.map((game) => (
              <GameCard key={game.id} game={game} onPlay={setSelectedGame} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. UPCOMING TOURNAMENTS HIGHLIGHT */}
      {primeTournament && (
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#9B5CFF]">
                  <Trophy className="w-4 h-4" />
                  Esports Circuit
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white mt-2">
                  Upcoming <span className="text-[#38D9FF]">Tournaments</span>
                </h2>
              </div>
              <Link
                to="/tournaments"
                className="inline-flex items-center gap-1.5 text-sm font-display uppercase tracking-wider text-[#38D9FF] hover:text-white transition-colors"
              >
                All Tournaments &amp; Schedules
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="glass-card rounded-3xl overflow-hidden border-[#9B5CFF]/35 shadow-neon-dual grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 relative min-h-[280px]">
                <img
                  src={primeTournament.banner}
                  alt={primeTournament.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#080812]/30 to-[#11111F] hidden lg:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11111F] via-transparent to-transparent lg:hidden" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#080812]/85 border border-[#38D9FF]/40 text-xs font-mono text-[#38D9FF]">
                  <span className="w-2 h-2 rounded-full bg-[#38D9FF] animate-pulse" />
                  FLAGSHIP EVENT
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-10 bg-[#11111F]/95 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#9B5CFF] uppercase">
                    <span>{primeTournament.game}</span>
                    <span>•</span>
                    <span>{primeTournament.format}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2">
                    {primeTournament.name}
                  </h3>
                  <p className="text-sm text-[#A4ACC4] mt-2">
                    Deadline: <span className="text-white">{primeTournament.registrationDeadline}</span>
                  </p>

                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="p-4 rounded-2xl bg-[#080812]/80 border border-[#38D9FF]/25">
                      <span className="text-[11px] font-mono uppercase text-[#A4ACC4]">Prize Pool</span>
                      <div className="font-display text-2xl font-extrabold text-[#38D9FF] mt-1">
                        {primeTournament.prizePool}
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#080812]/80 border border-[#9B5CFF]/25">
                      <span className="text-[11px] font-mono uppercase text-[#A4ACC4]">Roster Slots</span>
                      <div className="font-display text-2xl font-extrabold text-white mt-1">
                        {primeTournament.slotsFilled} / {primeTournament.slotsTotal}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#A4ACC4] block mb-2">
                      Tournament Starts In
                    </span>
                    <CountdownTimer targetDate={primeTournament.startDate} />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {registeredIds.includes(primeTournament.id) ? (
                      <span className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-display text-xs uppercase tracking-wider">
                        <CheckCircle2 className="w-4 h-4" />
                        Squad Registered
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setRegisterTarget(primeTournament)}
                        className="btn-cyber-primary"
                      >
                        Register Now
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                    <Link to="/tournaments" className="btn-cyber-outline">
                      View Brackets &amp; More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. TOP PLAYERS LEADERBOARD PREVIEW */}
      <section className="py-20 bg-[#0B0B17]/80 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#38D9FF]">
                <Crown className="w-4 h-4" />
                Global Standings
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white mt-2">
                Top <span className="text-[#9B5CFF]">Players</span> Leaderboard
              </h2>
            </div>
            <Link
              to="/leaderboard"
              className="inline-flex items-center gap-1.5 text-sm font-display uppercase tracking-wider text-[#38D9FF] hover:text-white transition-colors"
            >
              Full Rankings
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topThree.map((player) => {
              const isFirst = player.rank === 1;
              return (
                <div
                  key={player.username}
                  className={`glass-card-hover rounded-2xl p-6 relative overflow-hidden ${
                    isFirst
                      ? 'border-[#38D9FF]/60 shadow-[0_0_32px_rgba(56,217,255,0.2)]'
                      : 'border-[#9B5CFF]/25'
                  }`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`px-3 py-1 rounded-lg font-display text-xs font-bold ${
                        isFirst
                          ? 'bg-[#38D9FF] text-[#080812]'
                          : 'bg-[#9B5CFF]/25 text-[#9B5CFF] border border-[#9B5CFF]/40'
                      }`}
                    >
                      RANK #{player.rank}
                    </span>
                    <span className="font-mono text-xs text-[#A4ACC4]">{player.team}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <img
                      src={player.avatar}
                      alt={player.username}
                      className="w-16 h-16 rounded-2xl bg-[#080812] border border-[#38D9FF]/40 p-1"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {player.username}
                      </h3>
                      <p className="text-xs text-[#38D9FF] font-mono">{player.game}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-white/10 text-center">
                    <div>
                      <div className="font-display text-lg font-bold text-white">
                        {player.points.toLocaleString()}
                      </div>
                      <div className="text-[10px] font-mono uppercase text-[#A4ACC4]">Points</div>
                    </div>
                    <div>
                      <div className="font-display text-lg font-bold text-[#38D9FF]">
                        {player.wins}
                      </div>
                      <div className="text-[10px] font-mono uppercase text-[#A4ACC4]">Wins</div>
                    </div>
                    <div>
                      <div className="font-display text-lg font-bold text-[#9B5CFF]">
                        {player.winRate}
                      </div>
                      <div className="text-[10px] font-mono uppercase text-[#A4ACC4]">Win Rate</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. COMMUNITY & ABOUT PREVIEW */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="glass-card rounded-3xl p-8 sm:p-12 border-[#9B5CFF]/40 relative overflow-hidden">
            <div className="absolute -right-16 -bottom-16 w-72 h-72 bg-[#9B5CFF]/25 rounded-full blur-[110px] pointer-events-none" />
            <div className="absolute -left-16 -top-16 w-72 h-72 bg-[#38D9FF]/15 rounded-full blur-[110px] pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#38D9FF]">
                  <Disc className="w-4 h-4" />
                  150,000+ Gladiators Connected
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
                  JOIN THE ANJAVASH GAMING COMMUNITY
                </h2>
                <p className="text-[#A4ACC4] text-base leading-relaxed">
                  Find ranked teammates in seconds, join nightly Pro-Am scrims, watch creator
                  showdowns, and claim exclusive tournament passes inside our verified Discord
                  headquarters.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link to="/community" className="btn-cyber-primary !px-7 !py-3.5">
                  <Users className="w-4 h-4" />
                  Join Community Hub
                </Link>
                <Link to="/about" className="btn-cyber-outline !px-7 !py-3.5">
                  Our Esports Vision
                </Link>
              </div>
            </div>
          </div>

          {/* Competitive Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card rounded-2xl p-6 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#38D9FF]/15 border border-[#38D9FF]/35 flex items-center justify-center text-[#38D9FF]">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">128-Tick Arena Mesh</h3>
              <p className="text-sm text-[#A4ACC4] leading-relaxed">
                Low-latency competitive servers deployed globally so every frame, flick, and ability
                lands cleanly.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#9B5CFF]/15 border border-[#9B5CFF]/35 flex items-center justify-center text-[#9B5CFF]">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">Fair Play Integrity</h3>
              <p className="text-sm text-[#A4ACC4] leading-relaxed">
                Automated replay auditing and hardware-level anti-cheat keep every tournament bracket
                100% competitive.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#38D9FF]/15 border border-[#38D9FF]/35 flex items-center justify-center text-[#38D9FF]">
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">Pro-Tier Pathways</h3>
              <p className="text-sm text-[#A4ACC4] leading-relaxed">
                Rise from open community qualifiers to international LAN invitationals with verified
                prize payouts.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PlayModal game={selectedGame} onClose={() => setSelectedGame(null)} />
      <TournamentRegisterModal
        tournament={registerTarget}
        onClose={() => setRegisterTarget(null)}
        onSuccess={handleRegistered}
      />
    </div>
  );
}
