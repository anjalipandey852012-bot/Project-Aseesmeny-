import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  User,
  Upload,
  Trophy,
  Award,
  Activity,
  Bell,
  Save,
  XCircle,
  CheckCheck,
  Shield,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  cancelRegistrationApi,
  fetchNotificationsApi,
  fetchUserDashboardApi,
  markAllNotificationsReadApi,
  markNotificationReadApi,
  resolveAssetUrl,
  updateProfileApi,
  uploadAvatarApi,
} from '../services/api';

export default function DashboardPage() {
  const { user, authReady, setUser } = useAuth();
  const { addToast } = useToast();

  const [dashboard, setDashboard] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [profileForm, setProfileForm] = useState({
    fullName: '',
    bio: '',
    favoriteGame: '',
    country: '',
  });

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [dashRes, notifRes] = await Promise.all([
        fetchUserDashboardApi(),
        fetchNotificationsApi(),
      ]);
      setDashboard(dashRes.dashboard);
      setNotifications(notifRes.notifications || []);
      const p = dashRes.dashboard?.profile;
      if (p) {
        setProfileForm({
          fullName: p.fullName || '',
          bio: p.bio || '',
          favoriteGame: p.favoriteGame || '',
          country: p.country || 'GLOBAL',
        });
        setUser(p);
      }
    } catch (err) {
      addToast({ type: 'error', title: 'Dashboard Error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadDashboard();
    }
  }, [user?.id]);

  if (authReady && !user) {
    return <Navigate to="/login" replace />;
  }

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateProfileApi(profileForm);
      setUser(res.user);
      setDashboard((prev) => (prev ? { ...prev, profile: res.user } : prev));
      addToast({ type: 'success', title: 'Profile Updated', message: 'Arena profile saved.' });
    } catch (err) {
      addToast({ type: 'error', title: 'Update Failed', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadAvatarApi(file);
      setUser(res.user);
      setDashboard((prev) => (prev ? { ...prev, profile: res.user } : prev));
      addToast({ type: 'success', title: 'Avatar Uploaded', message: 'Profile picture updated.' });
    } catch (err) {
      addToast({ type: 'error', title: 'Upload Failed', message: err.message });
    } finally {
      setUploading(false);
    }
  };

  const handleCancelRegistration = async (regId) => {
    try {
      await cancelRegistrationApi(regId);
      addToast({
        type: 'info',
        title: 'Registration Cancelled',
        message: 'Your tournament slot has been released.',
      });
      loadDashboard();
    } catch (err) {
      addToast({ type: 'error', title: 'Cancel Failed', message: err.message });
    }
  };

  const handleReadNotification = async (id) => {
    try {
      await markNotificationReadApi(id);
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
    } catch {
      // Ignore transient error
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsReadApi();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      addToast({ type: 'error', title: 'Action Failed', message: err.message });
    }
  };

  const profile = dashboard?.profile || user;
  const registrations = dashboard?.registrations || [];
  const rankings = dashboard?.rankings || [];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#38D9FF]">
              <Shield className="w-4 h-4" />
              Player Command Center
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-black uppercase text-white mt-1">
              Welcome, <span className="neon-text-gradient">{profile?.username}</span>
            </h1>
          </div>
          {profile?.role === 'admin' && (
            <Link to="/admin" className="btn-cyber-primary !text-xs">
              Open Admin Console
            </Link>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card rounded-2xl h-48 animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* Stats Overview */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-card rounded-2xl p-5">
                <span className="text-xs font-mono uppercase text-[#A4ACC4]">Total Score</span>
                <div className="font-display text-2xl font-extrabold text-[#38D9FF] mt-1">
                  {(profile?.stats?.totalScore || 0).toLocaleString()}
                </div>
              </div>
              <div className="glass-card rounded-2xl p-5">
                <span className="text-xs font-mono uppercase text-[#A4ACC4]">Total Wins</span>
                <div className="font-display text-2xl font-extrabold text-white mt-1">
                  {profile?.stats?.wins || 0}
                </div>
              </div>
              <div className="glass-card rounded-2xl p-5">
                <span className="text-xs font-mono uppercase text-[#A4ACC4]">
                  Active Registrations
                </span>
                <div className="font-display text-2xl font-extrabold text-[#9B5CFF] mt-1">
                  {registrations.filter((r) => r.status !== 'Cancelled').length}
                </div>
              </div>
              <div className="glass-card rounded-2xl p-5">
                <span className="text-xs font-mono uppercase text-[#A4ACC4]">Achievements</span>
                <div className="font-display text-2xl font-extrabold text-[#38D9FF] mt-1">
                  {profile?.achievements?.length || 1}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left: Profile & Avatar Editor */}
              <div className="lg:col-span-5 space-y-6">
                <div className="glass-card rounded-3xl p-6 sm:p-7 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-2xl bg-[#080812] border border-[#38D9FF]/50 overflow-hidden flex items-center justify-center shrink-0">
                      {profile?.avatar ? (
                        <img
                          src={resolveAssetUrl(profile.avatar)}
                          alt={profile.username}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-9 h-9 text-[#38D9FF]" />
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <h2 className="font-display text-lg font-bold text-white">
                        {profile?.username}
                      </h2>
                      <p className="text-xs font-mono text-[#A4ACC4]">{profile?.email}</p>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16162A] border border-[#9B5CFF]/40 text-xs font-mono text-[#9B5CFF] hover:border-[#38D9FF] hover:text-white cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        {uploading ? 'Uploading...' : 'Upload Avatar'}
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          onChange={handleAvatarUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <form onSubmit={handleProfileSave} className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-[#A4ACC4] mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={profileForm.fullName}
                        onChange={(e) =>
                          setProfileForm({ ...profileForm, fullName: e.target.value })
                        }
                        className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#38D9FF]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-mono uppercase text-[#A4ACC4] mb-1">
                          Favorite Game
                        </label>
                        <input
                          type="text"
                          value={profileForm.favoriteGame}
                          onChange={(e) =>
                            setProfileForm({ ...profileForm, favoriteGame: e.target.value })
                          }
                          className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#38D9FF]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono uppercase text-[#A4ACC4] mb-1">
                          Region / Country
                        </label>
                        <input
                          type="text"
                          value={profileForm.country}
                          onChange={(e) =>
                            setProfileForm({ ...profileForm, country: e.target.value })
                          }
                          className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#38D9FF]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase text-[#A4ACC4] mb-1">
                        Bio
                      </label>
                      <textarea
                        rows={3}
                        value={profileForm.bio}
                        onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                        className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#38D9FF] resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={saving}
                      className="btn-cyber-primary w-full !py-2.5 !text-xs"
                    >
                      <Save className="w-4 h-4" />
                      {saving ? 'Saving...' : 'Save Profile'}
                    </button>
                  </form>
                </div>

                {/* Achievements */}
                <div className="glass-card rounded-3xl p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#9B5CFF]" />
                    <h2 className="font-display text-lg font-bold text-white uppercase">
                      Achievements &amp; Rankings
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(profile?.achievements || ['Arena Initiate']).map((ach) => (
                      <span
                        key={ach}
                        className="px-3 py-1.5 rounded-xl bg-[#9B5CFF]/15 border border-[#9B5CFF]/40 text-xs font-mono text-white"
                      >
                        {ach}
                      </span>
                    ))}
                  </div>
                  {rankings.length > 0 && (
                    <div className="pt-2 space-y-2">
                      {rankings.map((r) => (
                        <div
                          key={r.period}
                          className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-[#080812]/80 border border-white/10"
                        >
                          <span className="font-mono uppercase text-[#A4ACC4]">{r.period}</span>
                          <span className="font-display text-[#38D9FF] font-bold">
                            Rank #{r.rank} • {r.points} PTS
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Registrations, Activity, Notifications */}
              <div className="lg:col-span-7 space-y-6">
                {/* Tournament Registrations */}
                <div className="glass-card rounded-3xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-[#38D9FF]" />
                      <h2 className="font-display text-lg font-bold text-white uppercase">
                        My Tournament Registrations
                      </h2>
                    </div>
                    <Link to="/tournaments" className="text-xs font-mono text-[#38D9FF] hover:underline">
                      Browse More
                    </Link>
                  </div>

                  {registrations.length === 0 ? (
                    <p className="text-sm text-[#A4ACC4]">
                      You haven&apos;t registered for any tournaments yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {registrations.map((reg) => (
                        <div
                          key={reg._id}
                          className="p-4 rounded-2xl bg-[#080812]/80 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-display text-sm font-bold text-white">
                                {reg.tournament?.name || 'Tournament'}
                              </h3>
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                                  reg.status === 'Cancelled'
                                    ? 'bg-rose-500/20 text-rose-300'
                                    : 'bg-[#38D9FF]/20 text-[#38D9FF]'
                                }`}
                              >
                                {reg.status}
                              </span>
                            </div>
                            <p className="text-xs text-[#A4ACC4] mt-1">
                              Squad: <strong className="text-white">{reg.teamName}</strong> • Code:{' '}
                              <span className="font-mono text-[#9B5CFF]">{reg.registrationCode}</span>
                            </p>
                          </div>

                          {reg.status !== 'Cancelled' && (
                            <button
                              type="button"
                              onClick={() => handleCancelRegistration(reg._id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-500/40 text-xs text-rose-300 hover:bg-rose-500/15 transition-colors self-start sm:self-center"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              Cancel
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Notifications */}
                <div className="glass-card rounded-3xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-5 h-5 text-[#9B5CFF]" />
                      <h2 className="font-display text-lg font-bold text-white uppercase">
                        Notifications
                      </h2>
                    </div>
                    {notifications.some((n) => !n.isRead) && (
                      <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="inline-flex items-center gap-1 text-xs font-mono text-[#38D9FF] hover:underline"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        Mark all read
                      </button>
                    )}
                  </div>

                  {notifications.length === 0 ? (
                    <p className="text-sm text-[#A4ACC4]">No notifications yet.</p>
                  ) : (
                    <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                      {notifications.map((n) => (
                        <button
                          key={n._id}
                          type="button"
                          onClick={() => handleReadNotification(n._id)}
                          className={`w-full text-left p-3.5 rounded-xl border transition-colors ${
                            n.isRead
                              ? 'bg-[#080812]/50 border-white/5 text-[#A4ACC4]'
                              : 'bg-[#16162A] border-[#38D9FF]/40 text-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-xs font-bold">{n.title}</span>
                            {!n.isRead && (
                              <span className="w-2 h-2 rounded-full bg-[#38D9FF] shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-[#A4ACC4] mt-1">{n.message}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Recent Activity */}
                <div className="glass-card rounded-3xl p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-[#38D9FF]" />
                    <h2 className="font-display text-lg font-bold text-white uppercase">
                      Gaming Activity
                    </h2>
                  </div>
                  <div className="space-y-2.5">
                    {(profile?.recentActivity || []).slice(0, 6).map((act, idx) => (
                      <div
                        key={`${act.action}-${idx}`}
                        className="flex items-center justify-between text-xs p-3 rounded-xl bg-[#080812]/70 border border-white/5"
                      >
                        <div>
                          <span className="font-display text-white font-semibold">{act.action}</span>
                          <p className="text-[#A4ACC4] mt-0.5">{act.detail}</p>
                        </div>
                        <span className="font-mono text-[10px] text-[#A4ACC4]">
                          {new Date(act.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
