import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Trophy, CheckCircle2, LogIn } from 'lucide-react';
import { registerTournamentApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function TournamentRegisterModal({ tournament, onClose, onSuccess }) {
  const { user } = useAuth();
  const [teamName, setTeamName] = useState('');
  const [captainTag, setCaptainTag] = useState('');
  const [email, setEmail] = useState('');
  const [region, setRegion] = useState('Global / APAC');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    if (user) {
      setCaptainTag((prev) => prev || user.username || '');
      setEmail((prev) => prev || user.email || '');
    }
  }, [user]);

  if (!tournament) return null;

  const validate = () => {
    const next = {};
    if (!teamName.trim() || teamName.trim().length < 2) {
      next.teamName = 'Enter a valid team or player name (min 2 characters).';
    }
    if (!captainTag.trim() || captainTag.trim().length < 2) {
      next.captainTag = 'Enter your in-game ANJAVASH tag.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address for bracket updates.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await registerTournamentApi(tournament.id, {
        teamName: teamName.trim(),
        captainTag: captainTag.trim(),
        email: email.trim(),
        region,
      });
      addToast({
        type: 'success',
        title: 'Tournament Slot Confirmed!',
        message: `Registered ${teamName.trim()} for ${tournament.name} (Ref: ${res.registrationId || 'CONFIRMED'}).`,
      });
      onSuccess(tournament.id);
      onClose();
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Registration Error',
        message: err.message || 'Unable to submit registration.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tournament-reg-title"
    >
      <div className="glass-card border-[#9B5CFF]/50 rounded-2xl max-w-lg w-full overflow-hidden shadow-[0_0_50px_rgba(155,92,255,0.25)]">
        <div className="p-6 border-b border-white/10 flex items-start justify-between gap-4 bg-[#11111F]">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-[#38D9FF]">
              <Trophy className="w-3.5 h-3.5" />
              Tournament Registration
            </span>
            <h3 id="tournament-reg-title" className="font-display text-lg sm:text-xl font-bold text-white mt-1">
              {tournament.name}
            </h3>
            <p className="text-xs text-[#A4ACC4] mt-1">
              {tournament.game} • Prize Pool:{' '}
              <span className="text-[#38D9FF] font-semibold">{tournament.prizePool}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration modal"
            className="w-9 h-9 rounded-xl bg-[#080812] border border-white/15 text-[#A4ACC4] hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!user ? (
          <div className="p-6 space-y-4 bg-[#0C0C18] text-center">
            <p className="text-sm text-[#A4ACC4]">
              Sign in to your ANJAVASH account to lock in a verified tournament slot and track your
              registration in your dashboard.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Link to="/login" onClick={onClose} className="btn-cyber-primary !py-2.5 !text-xs">
                <LogIn className="w-4 h-4" />
                Login to Register
              </Link>
              <Link to="/signup" onClick={onClose} className="btn-cyber-outline !py-2.5 !text-xs">
                Create Account
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-[#0C0C18]" noValidate>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5">
                Team / Gladiator Name *
              </label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="e.g. Obsidian Vipers"
                className="w-full rounded-xl bg-[#11111F] border border-white/15 px-4 py-2.5 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF]"
              />
              {errors.teamName && <p className="text-xs text-rose-400 mt-1">{errors.teamName}</p>}
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5">
                Captain Gamer Tag *
              </label>
              <input
                type="text"
                value={captainTag}
                onChange={(e) => setCaptainTag(e.target.value)}
                placeholder="e.g. ZERO_K41#ANJ"
                className="w-full rounded-xl bg-[#11111F] border border-white/15 px-4 py-2.5 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF]"
              />
              {errors.captainTag && <p className="text-xs text-rose-400 mt-1">{errors.captainTag}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5">
                  Captain Email *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="captain@anjavash.gg"
                  className="w-full rounded-xl bg-[#11111F] border border-white/15 px-4 py-2.5 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF]"
                />
                {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5">
                  Server Region
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full rounded-xl bg-[#11111F] border border-white/15 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#38D9FF]"
                >
                  <option>Global / APAC</option>
                  <option>Europe Central</option>
                  <option>North America East</option>
                  <option>South Asia / India</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-white/15 text-sm text-[#A4ACC4] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="btn-cyber-primary !py-2.5 disabled:opacity-60"
              >
                <CheckCircle2 className="w-4 h-4" />
                {submitting ? 'Confirming...' : 'Confirm Registration'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
