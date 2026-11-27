import { Link } from 'react-router-dom';
import { Disc, Youtube, Twitch, Twitter, Mail, Shield } from 'lucide-react';
import AnjavashLogo from './AnjavashLogo';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Games Catalogue', to: '/games' },
  { label: 'Tournaments', to: '/tournaments' },
  { label: 'Leaderboard', to: '/leaderboard' },
  { label: 'Community Hub', to: '/community' },
  { label: 'About Us', to: '/about' },
];

const CATEGORY_LINKS = [
  { label: 'Action Games', to: '/games?category=Action+Games' },
  { label: 'Shooting Games', to: '/games?category=Shooting+Games' },
  { label: 'Racing Games', to: '/games?category=Racing+Games' },
  { label: 'Adventure Games', to: '/games?category=Adventure+Games' },
  { label: 'Sports Games', to: '/games?category=Sports+Games' },
  { label: 'Strategy Games', to: '/games?category=Strategy+Games' },
];

export default function Footer() {
  const discordUrl = import.meta.env.VITE_DISCORD_INVITE_URL || 'https://discord.gg/anjavash';

  return (
    <footer className="relative bg-[#070710] border-t border-[#9B5CFF]/20 pt-16 pb-10 overflow-hidden">
      <div className="absolute -top-24 left-1/4 w-96 h-48 bg-[#9B5CFF]/10 blur-[110px] pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-96 h-48 bg-[#38D9FF]/10 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="space-y-4">
            <Link to="/">
              <AnjavashLogo size="md" />
            </Link>
            <p className="text-sm text-[#A4ACC4] leading-relaxed">
              Play Beyond Limits. Compete Without Boundaries. ANJAVASH is a next-generation cyber
              esports arena connecting gladiators across global tournaments, ranked ladders, and
              pro-tier scrims.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#11111F] border border-[#38D9FF]/25 text-xs font-mono text-[#38D9FF]">
              <Shield className="w-3.5 h-3.5" />
              ZERO-LATENCY ANTI-CHEAT SHIELD
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-white font-bold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#A4ACC4] hover:text-[#38D9FF] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#9B5CFF]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Gaming Categories */}
          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-white font-bold mb-4">
              Gaming Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-[#A4ACC4] hover:text-[#9B5CFF] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#38D9FF]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Socials */}
          <div className="space-y-4">
            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-white font-bold">
              Connect &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/contact"
                  className="text-[#A4ACC4] hover:text-[#38D9FF] transition-colors inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-[#38D9FF]" />
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-[#A4ACC4] hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-[#A4ACC4] hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-3">
                Broadcast Channels
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={discordUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="ANJAVASH Discord"
                  className="w-10 h-10 rounded-xl bg-[#11111F] border border-[#9B5CFF]/30 flex items-center justify-center text-[#9B5CFF] hover:bg-[#9B5CFF] hover:text-white transition-all"
                >
                  <Disc className="w-4 h-4" />
                </a>
                <a
                  href="https://twitch.tv"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="ANJAVASH Twitch"
                  className="w-10 h-10 rounded-xl bg-[#11111F] border border-[#9B5CFF]/30 flex items-center justify-center text-[#9B5CFF] hover:bg-[#9B5CFF] hover:text-white transition-all"
                >
                  <Twitch className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="ANJAVASH YouTube"
                  className="w-10 h-10 rounded-xl bg-[#11111F] border border-[#38D9FF]/30 flex items-center justify-center text-[#38D9FF] hover:bg-[#38D9FF] hover:text-[#080812] transition-all"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="ANJAVASH X Twitter"
                  className="w-10 h-10 rounded-xl bg-[#11111F] border border-white/15 flex items-center justify-center text-[#A4ACC4] hover:border-[#38D9FF] hover:text-white transition-all"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A4ACC4]">
          <p className="font-mono tracking-wider">
            © {new Date().getFullYear()} ANJAVASH ESPORTS PLATFORM. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/contact" className="hover:text-[#38D9FF] transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
