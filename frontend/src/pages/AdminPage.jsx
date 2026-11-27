import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  ShieldAlert,
  Users,
  Gamepad2,
  Trophy,
  MessageSquare,
  Plus,
  Trash2,
  Ban,
  CheckCircle2,
  Award,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { GAME_CATEGORIES } from '../data/sampleData';
import {
  clearPostFlagApi,
  createGameApi,
  createTournamentApi,
  deleteGameApi,
  deletePostAdminApi,
  deleteTournamentApi,
  fetchAdminPostsApi,
  fetchAdminRegistrationsApi,
  fetchAdminStatsApi,
  fetchAdminUsersApi,
  fetchGames,
  fetchTournaments,
  toggleBlockUserApi,
  updateTournamentResultsApi,
} from '../services/api';

const TABS = [
  { id: 'overview', label: 'Users & Overview' },
  { id: 'games', label: 'Games Manager' },
  { id: 'tournaments', label: 'Tournaments & Results' },
  { id: 'community', label: 'Community Moderation' },
];

export default function AdminPage() {
  const { user, authReady } = useAuth();
  const { addToast } = useToast();

  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [games, setGames] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [posts, setPosts] = useState([]);

  const [gameForm, setGameForm] = useState({
    title: '',
    category: 'Shooting Games',
    description: '',
    platform: 'PC / Cross-Play',
    playerCount: '25000',
  });

  const [tourneyForm, setTourneyForm] = useState({
    name: '',
    game: 'NEO-STRIKE: ZERO',
    prizePool: '$25,000',
    maxPlayers: '64',
    startDate: new Date(Date.now() + 72 * 3600 * 1000).toISOString().slice(0, 16),
    endDate: new Date(Date.now() + 120 * 3600 * 1000).toISOString().slice(0, 16),
    registrationDeadline: new Date(Date.now() + 48 * 3600 * 1000).toISOString().slice(0, 16),
  });

  const [winnerInput, setWinnerInput] = useState({ tournamentId: '', username: '', prize: '$15,000' });

  const loadAdminData = async () => {
    try {
      const [sRes, uRes, gRes, tRes, rRes, pRes] = await Promise.all([
        fetchAdminStatsApi(),
        fetchAdminUsersApi(),
        fetchGames(),
        fetchTournaments(),
        fetchAdminRegistrationsApi(),
        fetchAdminPostsApi(),
      ]);
      setStats(sRes.stats);
      setUsers(uRes.users || []);
      setGames(gRes.data || []);
      setTournaments(tRes.data || []);
      setRegistrations(rRes.registrations || []);
      setPosts(pRes.posts || []);
      if ((tRes.data || []).length > 0 && !winnerInput.tournamentId) {
        setWinnerInput((prev) => ({ ...prev, tournamentId: tRes.data[0].id }));
      }
    } catch (err) {
      addToast({ type: 'error', title: 'Admin Load Error', message: err.message });
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      loadAdminData();
    }
  }, [user?.role]);

  if (authReady && (!user || user.role !== 'admin')) {
    return <Navigate to="/" replace />;
  }

  const handleToggleBlock = async (id) => {
    try {
      const res = await toggleBlockUserApi(id);
      addToast({ type: 'info', title: 'User Status Updated', message: res.message });
      loadAdminData();
    } catch (err) {
      addToast({ type: 'error', title: 'Action Failed', message: err.message });
    }
  };

  const handleCreateGame = async (e) => {
    e.preventDefault();
    try {
      await createGameApi({
        ...gameForm,
        playerCount: Number(gameForm.playerCount) || 0,
        trending: true,
      });
      addToast({ type: 'success', title: 'Game Added', message: `${gameForm.title} added.` });
      setGameForm({
        title: '',
        category: 'Shooting Games',
        description: '',
        platform: 'PC / Cross-Play',
        playerCount: '25000',
      });
      loadAdminData();
    } catch (err) {
      addToast({ type: 'error', title: 'Create Game Failed', message: err.message });
    }
  };

  const handleDeleteGame = async (id) => {
    try {
      await deleteGameApi(id);
      addToast({ type: 'info', title: 'Game Deleted', message: 'Removed from catalog.' });
      loadAdminData();
    } catch (err) {
      addToast({ type: 'error', title: 'Delete Failed', message: err.message });
    }
  };

  const handleCreateTournament = async (e) => {
    e.preventDefault();
    try {
      await createTournamentApi({
        ...tourneyForm,
        maxPlayers: Number(tourneyForm.maxPlayers) || 64,
      });
      addToast({
        type: 'success',
        title: 'Tournament Created',
        message: `${tourneyForm.name} published.`,
      });
      setTourneyForm((prev) => ({ ...prev, name: '' }));
      loadAdminData();
    } catch (err) {
      addToast({ type: 'error', title: 'Create Tournament Failed', message: err.message });
    }
  };

  const handleDeleteTournament = async (id) => {
    try {
      await deleteTournamentApi(id);
      addToast({ type: 'info', title: 'Tournament Removed', message: 'Tournament deleted.' });
      loadAdminData();
    } catch (err) {
      addToast({ type: 'error', title: 'Delete Failed', message: err.message });
    }
  };

  const handleAwardWinner = async (e) => {
    e.preventDefault();
    if (!winnerInput.tournamentId || !winnerInput.username.trim()) return;
    try {
      await updateTournamentResultsApi(winnerInput.tournamentId, {
        status: 'Completed',
        winners: [
          {
            rank: 1,
            username: winnerInput.username.trim(),
            prize: winnerInput.prize.trim(),
          },
        ],
      });
      addToast({
        type: 'success',
        title: 'Results Published',
        message: `Awarded #1 to ${winnerInput.username.trim()} and updated leaderboard!`,
      });
      setWinnerInput((prev) => ({ ...prev, username: '' }));
      loadAdminData();
    } catch (err) {
      addToast({ type: 'error', title: 'Results Error', message: err.message });
    }
  };

  const handleClearFlag = async (id) => {
    try {
      await clearPostFlagApi(id);
      addToast({ type: 'success', title: 'Flag Cleared', message: 'Post approved.' });
      loadAdminData();
    } catch (err) {
      addToast({ type: 'error', title: 'Error', message: err.message });
    }
  };

  const handleDeletePost = async (id) => {
    try {
      await deletePostAdminApi(id);
      addToast({ type: 'info', title: 'Post Removed', message: 'Community post deleted.' });
      loadAdminData();
    } catch (err) {
      addToast({ type: 'error', title: 'Delete Error', message: err.message });
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#9B5CFF]">
            <ShieldAlert className="w-4 h-4" />
            Protected Administrator Console
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-black uppercase text-white mt-1">
            ANJAVASH <span className="neon-text-gradient">Admin HQ</span>
          </h1>
        </div>

        {/* Metrics */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#A4ACC4]">
                <Users className="w-4 h-4 text-[#38D9FF]" /> USERS
              </div>
              <div className="font-display text-2xl font-extrabold text-white mt-1">
                {stats.totalUsers}
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#A4ACC4]">
                <Gamepad2 className="w-4 h-4 text-[#9B5CFF]" /> GAMES
              </div>
              <div className="font-display text-2xl font-extrabold text-white mt-1">
                {stats.totalGames}
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#A4ACC4]">
                <Trophy className="w-4 h-4 text-[#38D9FF]" /> TOURNAMENTS
              </div>
              <div className="font-display text-2xl font-extrabold text-white mt-1">
                {stats.totalTournaments}{' '}
                <span className="text-xs font-mono text-[#38D9FF]">
                  ({stats.totalRegistrations} regs)
                </span>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#A4ACC4]">
                <MessageSquare className="w-4 h-4 text-rose-400" /> FLAGGED POSTS
              </div>
              <div className="font-display text-2xl font-extrabold text-white mt-1">
                {stats.flaggedPosts}
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-2.5 rounded-xl font-display text-xs uppercase tracking-wider transition-all ${
                tab === t.id
                  ? 'bg-gradient-to-r from-[#9B5CFF] to-[#38D9FF] text-white'
                  : 'bg-[#11111F] border border-white/10 text-[#A4ACC4] hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Users & Registrations */}
        {tab === 'overview' && (
          <div className="space-y-8">
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="p-5 border-b border-white/10">
                <h2 className="font-display text-lg font-bold text-white uppercase">
                  Registered Users
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#080812] text-[11px] font-mono uppercase text-[#A4ACC4]">
                    <tr>
                      <th className="py-3 px-4">Username</th>
                      <th className="py-3 px-4">Email</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td className="py-3 px-4 font-display text-white">{u.username}</td>
                        <td className="py-3 px-4 text-[#A4ACC4]">{u.email}</td>
                        <td className="py-3 px-4 font-mono text-xs text-[#38D9FF] uppercase">
                          {u.role}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-mono ${
                              u.isBlocked
                                ? 'bg-rose-500/20 text-rose-300'
                                : 'bg-emerald-500/20 text-emerald-300'
                            }`}
                          >
                            {u.isBlocked ? 'Blocked' : 'Active'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {u.role !== 'admin' && (
                            <button
                              type="button"
                              onClick={() => handleToggleBlock(u.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/15 text-xs hover:border-[#38D9FF]"
                            >
                              <Ban className="w-3.5 h-3.5" />
                              {u.isBlocked ? 'Unblock' : 'Block'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-white uppercase">
                Recent Tournament Registrations ({registrations.length})
              </h2>
              <div className="space-y-2">
                {registrations.slice(0, 10).map((r) => (
                  <div
                    key={r._id}
                    className="p-3 rounded-xl bg-[#080812]/80 border border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <span>
                      <strong className="text-white">{r.teamName}</strong> ({r.captainTag}) →{' '}
                      <span className="text-[#38D9FF]">{r.tournament?.name}</span>
                    </span>
                    <span className="font-mono text-[#A4ACC4]">
                      {r.registrationCode} • {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Games CRUD */}
        {tab === 'games' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleCreateGame}
              className="lg:col-span-5 glass-card rounded-2xl p-6 space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-bold text-white uppercase flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#38D9FF]" /> Add New Game
              </h2>
              <input
                type="text"
                required
                value={gameForm.title}
                onChange={(e) => setGameForm({ ...gameForm, title: e.target.value })}
                placeholder="Game Title"
                className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white"
              />
              <select
                value={gameForm.category}
                onChange={(e) => setGameForm({ ...gameForm, category: e.target.value })}
                className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white"
              >
                {GAME_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <input
                type="number"
                value={gameForm.playerCount}
                onChange={(e) => setGameForm({ ...gameForm, playerCount: e.target.value })}
                placeholder="Active Player Count"
                className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white"
              />
              <textarea
                rows={3}
                required
                value={gameForm.description}
                onChange={(e) => setGameForm({ ...gameForm, description: e.target.value })}
                placeholder="Game Description"
                className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white resize-none"
              />
              <button type="submit" className="btn-cyber-primary w-full !py-2.5 !text-xs">
                Publish Game
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {games.map((g) => (
                <div
                  key={g._id || g.id}
                  className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">{g.title}</h3>
                    <p className="text-xs text-[#A4ACC4]">
                      {g.category} • {g.players} active
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteGame(g._id || g.id)}
                    className="p-2 rounded-xl border border-rose-500/40 text-rose-300 hover:bg-rose-500/15"
                    aria-label={`Delete ${g.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Tournaments & Winners */}
        {tab === 'tournaments' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-6">
              <form
                onSubmit={handleCreateTournament}
                className="glass-card rounded-2xl p-6 space-y-3.5"
              >
                <h2 className="font-display text-lg font-bold text-white uppercase">
                  Create Tournament
                </h2>
                <input
                  type="text"
                  required
                  value={tourneyForm.name}
                  onChange={(e) => setTourneyForm({ ...tourneyForm, name: e.target.value })}
                  placeholder="Tournament Name"
                  className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={tourneyForm.game}
                    onChange={(e) => setTourneyForm({ ...tourneyForm, game: e.target.value })}
                    placeholder="Game Name"
                    className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white"
                  />
                  <input
                    type="text"
                    required
                    value={tourneyForm.prizePool}
                    onChange={(e) => setTourneyForm({ ...tourneyForm, prizePool: e.target.value })}
                    placeholder="Prize Pool"
                    className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <button type="submit" className="btn-cyber-primary w-full !py-2.5 !text-xs">
                  Launch Tournament
                </button>
              </form>

              <form onSubmit={handleAwardWinner} className="glass-card rounded-2xl p-6 space-y-3.5">
                <h2 className="font-display text-lg font-bold text-white uppercase flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#38D9FF]" /> Record Tournament Winner
                </h2>
                <select
                  value={winnerInput.tournamentId}
                  onChange={(e) =>
                    setWinnerInput({ ...winnerInput, tournamentId: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white"
                >
                  {tournaments.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  value={winnerInput.username}
                  onChange={(e) => setWinnerInput({ ...winnerInput, username: e.target.value })}
                  placeholder="Winner Username (e.g. ZERO_K41)"
                  className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white"
                />
                <input
                  type="text"
                  value={winnerInput.prize}
                  onChange={(e) => setWinnerInput({ ...winnerInput, prize: e.target.value })}
                  placeholder="Prize Share ($15,000)"
                  className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white"
                />
                <button type="submit" className="btn-cyber-outline w-full !py-2.5 !text-xs">
                  Publish Winner &amp; Update Leaderboard
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {tournaments.map((t) => (
                <div
                  key={t.id}
                  className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">{t.name}</h3>
                    <p className="text-xs text-[#A4ACC4]">
                      {t.game} • {t.prizePool} • Status:{' '}
                      <span className="text-[#38D9FF]">{t.status}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteTournament(t.id)}
                    className="p-2 rounded-xl border border-rose-500/40 text-rose-300 hover:bg-rose-500/15"
                    aria-label={`Delete ${t.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Community Moderation */}
        {tab === 'community' && (
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post._id}
                className={`glass-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  post.isFlagged ? 'border-rose-500/60' : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-base font-bold text-white">{post.title}</h3>
                    {post.isFlagged && (
                      <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-mono uppercase">
                        Flagged ({post.reports?.length || 1})
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#A4ACC4] mt-1">
                    By {post.author?.username || 'User'} • {post.content.slice(0, 120)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {post.isFlagged && (
                    <button
                      type="button"
                      onClick={() => handleClearFlag(post._id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-emerald-400/40 text-xs text-emerald-300 hover:bg-emerald-500/15"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Clear Flag
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDeletePost(post._id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-rose-500/40 text-xs text-rose-300 hover:bg-rose-500/15"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
