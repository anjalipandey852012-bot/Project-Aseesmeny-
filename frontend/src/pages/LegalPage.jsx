import { Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-12 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#38D9FF]">
            <Shield className="w-4 h-4" />
            ANJAVASH Compliance &amp; Fair Play
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>

          {isPrivacy ? (
            <div className="space-y-4 text-sm text-[#A4ACC4] leading-relaxed">
              <p>
                ANJAVASH respects player privacy and collects only the telemetry and profile
                information required to operate competitive matchmaking, tournament brackets, and
                verified leaderboards.
              </p>
              <p>
                When running in frontend demonstration mode, authentication inputs and tournament
                submissions are stored locally in your browser session and are not transmitted to an
                external database unless `VITE_API_BASE_URL` is configured.
              </p>
              <p>
                For data inquiries or account deletion requests, reach out via our{' '}
                <Link to="/contact" className="text-[#38D9FF] hover:underline">
                  Contact Support
                </Link>{' '}
                page.
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm text-[#A4ACC4] leading-relaxed">
              <p>
                All competitors participating in ANJAVASH tournaments agree to uphold fair play,
                zero-cheating, and respectful sportsmanship across lobbies, Discord voice rooms,
                and live broadcasts.
              </p>
              <p>
                Account sharing, match fixing, or unauthorized third-party automation tools result
                in immediate bracket disqualification and permanent leaderboard suspension.
              </p>
              <p>
                Tournament schedules, prize pool distributions, and roster deadlines are governed by
                official bracket rules published on each event card.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
