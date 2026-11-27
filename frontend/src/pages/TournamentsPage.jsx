import { useEffect, useState } from 'react';
import { Trophy, Calendar, Clock, Users, CheckCircle2, ArrowRight, Radio, Award } from 'lucide-react';
import CountdownTimer from '../components/CountdownTimer';
import TournamentRegisterModal from '../components/TournamentRegisterModal';
import { fetchMyRegistrationsApi, fetchTournaments } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function TournamentsPage() {
  const { user } = useAuth();
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [registerTarget, setRegisterTarget] = useState(null);
  const [registeredIds, setRegisteredIds] = useState([]);

  const loadData = () => {
    setLoading(true);
    fetchTournaments()
      .then((res) => setTournaments(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (!user) {
      setRegisteredIds([]);
      return;
    }
    fetchMyRegistrationsApi()
      .then((res) => {
        const activeIds = (res.registrations || [])
          .filter((r) => r.status !== 'Cancelled' && r.tournament)
          .map((r) => r.tournament._id || r.tournament);
        setRegisteredIds(activeIds);
      })
      .catch(() => {});
  }, [user]);

  const featured = tournaments.find((t) => t.featured) || tournaments[0];
  const filtered = tournaments.filter((t) => {
    if (statusFilter === 'All') return true;
    if (statusFilter === 'Ongoing') return t.status === 'Ongoing' || t.status === 'Live';
    return t.status.toLowerCase() === statusFilter.toLowerCase();
  });

  const handleSuccess = (id) => {
    setRegisteredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    loadData();
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#9B5CFF]">
              <Trophy className="w-4 h-4" />
              Competitive Esports Circuit
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-black uppercase text-white mt-2">
              ANJAVASH <span className="neon-text-gradient">Tournaments</span>
            </h1>
            <p className="text-[#A4ACC4] mt-2 max-w-2xl">
              Compete in official prize-pool championships, track live countdowns, review match
              schedules, and lock in your squad slot.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Upcoming', 'Ongoing', 'Completed'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-4 py-2 rounded-xl font-display text-xs uppercase tracking-wider transition-all ${
                  statusFilter === tab
                    ? 'bg-gradient-to-r from-[#9B5CFF] to-[#38D9FF] text-white shadow-neon-purple'
                    : 'bg-[#11111F] border border-white/10 text-[#A4ACC4] hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {featured && (
          <section className="glass-card rounded-3xl overflow-hidden border-[#38D9FF]/40 shadow-neon-dual relative">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[260px]">
                <img
                  src={featured.banner}
                  alt={featured.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11111F] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#11111F]" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-[#9B5CFF] text-white font-display text-xs uppercase tracking-wider font-bold">
                  Featured Major
                </span>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 bg-[#11111F]/90 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#38D9FF] uppercase tracking-wider">
                      {featured.game} • {featured.format}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
                      {featured.name}
                    </h2>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-[#080812] border border-[#38D9FF]/35 text-right">
                    <span className="text-[10px] font-mono uppercase text-[#A4ACC4] block">
                      Prize Pool
                    </span>
                    <span className="font-display text-xl font-extrabold text-[#38D9FF]">
                      {featured.prizePool}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#080812]/70 border border-white/10">
                    <span className="text-[#A4ACC4] block">Start Date</span>
                    <span className="text-white font-semibold mt-0.5 block">
                      {featured.displayDate}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#080812]/70 border border-white/10">
                    <span className="text-[#A4ACC4] block">Registration Deadline</span>
                    <span className="text-white font-semibold mt-0.5 block">
                      {featured.registrationDeadlineFormatted || featured.registrationDeadline}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#080812]/70 border border-white/10">
                    <span className="text-[#A4ACC4] block">Region</span>
                    <span className="text-white font-semibold mt-0.5 block">{featured.region}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-[#A4ACC4] block mb-2">
                      Kickoff Countdown
                    </span>
                    <CountdownTimer targetDate={featured.startDate} />
                  </div>

                  {registeredIds.includes(featured.id) ? (
                    <span className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-display text-xs uppercase">
                      <CheckCircle2 className="w-4 h-4" />
                      Registered
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRegisterTarget(featured)}
                      className="btn-cyber-primary"
                    >
                      Register Now
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="glass-card rounded-2xl h-72 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filtered.map((tournament) => {
              const isRegistered = registeredIds.includes(tournament.id);
              const isOngoing = tournament.status === 'Ongoing' || tournament.status === 'Live';
              const isCompleted = tournament.status === 'Completed';

              return (
                <article
                  key={tournament.id}
                  className="glass-card-hover rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="relative h-48">
                    <img
                      src={tournament.banner}
                      alt={tournament.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#11111F] via-[#11111F]/35 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold uppercase ${
                          isOngoing
                            ? 'bg-rose-500/90 text-white'
                            : isCompleted
                            ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300'
                            : 'bg-[#080812]/85 border border-[#38D9FF]/40 text-[#38D9FF]'
                        }`}
                      >
                        {isOngoing && <Radio className="w-3.5 h-3.5 animate-pulse" />}
                        {tournament.status}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#9B5CFF]/35 border border-[#9B5CFF]/50 text-[11px] font-mono text-white">
                        {tournament.game}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        {tournament.name}
                      </h3>
                      <span className="font-display text-lg font-extrabold text-[#38D9FF] shrink-0">
                        {tournament.prizePool}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                    <div className="grid grid-cols-2 gap-3 text-xs text-[#A4ACC4]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#38D9FF] shrink-0" />
                        <span>{tournament.displayDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#9B5CFF] shrink-0" />
                        <span>
                          Deadline:{' '}
                          {tournament.registrationDeadlineFormatted ||
                            tournament.registrationDeadline}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#38D9FF] shrink-0" />
                        <span>
                          {tournament.slotsFilled}/{tournament.slotsTotal || tournament.maxPlayers}{' '}
                          Teams
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-[#9B5CFF] shrink-0" />
                        <span>{tournament.format}</span>
                      </div>
                    </div>

                    {isCompleted && tournament.winners?.length > 0 ? (
                      <div className="rounded-xl bg-[#080812]/75 border border-emerald-400/25 p-3.5 space-y-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                          <Award className="w-3.5 h-3.5" /> Official Winners
                        </span>
                        {tournament.winners.map((w) => (
                          <div
                            key={`${tournament.id}-w-${w.rank}`}
                            className="flex items-center justify-between text-xs"
                          >
                            <span className="text-white font-display">
                              #{w.rank} {w.username}
                            </span>
                            <span className="font-mono text-[#38D9FF]">{w.prize}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      tournament.schedule?.length > 0 && (
                        <div className="rounded-xl bg-[#080812]/75 border border-white/10 p-3.5 space-y-2">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#38D9FF]">
                            Tournament Schedule
                          </span>
                          <div className="space-y-1.5">
                            {tournament.schedule.map((item) => (
                              <div
                                key={item.stage}
                                className="flex items-center justify-between text-xs"
                              >
                                <span className="text-white font-medium">{item.stage}</span>
                                <span className="font-mono text-[#A4ACC4]">{item.time}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
                      <CountdownTimer targetDate={tournament.startDate} compact />

                      {isRegistered ? (
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-display text-xs uppercase">
                          <CheckCircle2 className="w-4 h-4" />
                          Registered
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={isOngoing || isCompleted}
                          onClick={() => setRegisterTarget(tournament)}
                          className="btn-cyber-primary !px-5 !py-2.5 !text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isCompleted
                            ? 'Completed'
                            : isOngoing
                            ? 'In Progress'
                            : 'Register Now'}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <TournamentRegisterModal
        tournament={registerTarget}
        onClose={() => setRegisterTarget(null)}
        onSuccess={handleSuccess}
      />
    </div>
  );
}
