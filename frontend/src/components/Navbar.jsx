import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LogIn, UserPlus, LogOut, ShieldCheck, LayoutDashboard, ShieldAlert } from 'lucide-react';
import AnjavashLogo from './AnjavashLogo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/games', label: 'Games' },
  { to: '/tournaments', label: 'Tournaments' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/community', label: 'Community' },
  { to: '/about', label: 'About Us' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    addToast({
      type: 'info',
      title: 'Session Ended',
      message: 'You have signed out of the ANJAVASH Arena.',
    });
    navigate('/');
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#080812]/90 backdrop-blur-xl border-b border-[#9B5CFF]/25 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
          : 'bg-[#080812]/70 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link to="/" onClick={() => setMobileOpen(false)} className="shrink-0">
          <AnjavashLogo size="md" />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-2 rounded-lg text-sm font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'text-[#38D9FF] bg-[#38D9FF]/10 shadow-[inset_0_0_12px_rgba(56,217,255,0.18)]'
                    : 'text-[#A4ACC4] hover:text-white hover:bg-white/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-[#9B5CFF] to-[#38D9FF]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {user ? (
            <div className="flex items-center gap-2.5">
              <Link
                to="/dashboard"
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#11111F] border border-[#38D9FF]/35 hover:border-[#38D9FF] transition-colors"
              >
                <LayoutDashboard className="w-4 h-4 text-[#38D9FF]" />
                <span className="font-display text-xs uppercase tracking-wider text-white">
                  {user.username || 'Dashboard'}
                </span>
              </Link>
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#9B5CFF]/20 border border-[#9B5CFF]/50 text-[#9B5CFF] hover:text-white font-display text-xs uppercase tracking-wider transition-colors"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Admin
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-display uppercase tracking-wider text-[#A4ACC4] hover:text-white border border-white/10 hover:border-rose-400/50 transition-all"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-display font-semibold uppercase tracking-wider text-white border border-[#9B5CFF]/40 hover:border-[#38D9FF] hover:bg-[#38D9FF]/10 transition-all"
              >
                <LogIn className="w-3.5 h-3.5 text-[#38D9FF]" />
                Login
              </Link>
              <Link to="/signup" className="btn-cyber-primary !px-5 !py-2.5 !text-xs">
                <UserPlus className="w-3.5 h-3.5" />
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#11111F] border border-[#9B5CFF]/30 text-white hover:border-[#38D9FF] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B0B18]/98 backdrop-blur-2xl border-t border-[#9B5CFF]/20 px-4 py-5 space-y-2 shadow-2xl">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl font-display text-sm uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#9B5CFF]/25 to-[#38D9FF]/15 text-[#38D9FF] border border-[#38D9FF]/40'
                    : 'text-[#A4ACC4] hover:text-white hover:bg-white/5'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="pt-3 mt-3 border-t border-white/10 flex flex-col gap-2.5">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-3 rounded-xl bg-[#11111F] border border-[#38D9FF]/40 text-[#38D9FF] font-display text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Dashboard ({user.username})
                </Link>
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#9B5CFF]/20 border border-[#9B5CFF]/50 text-[#9B5CFF] font-display text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    Admin Console
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full py-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 font-display text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2.5">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 btn-cyber-outline !py-3 !text-xs"
                >
                  <LogIn className="w-4 h-4" />
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 btn-cyber-primary !py-3 !text-xs"
                >
                  <UserPlus className="w-4 h-4" />
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
