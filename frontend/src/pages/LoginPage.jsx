import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn, Mail, Lock, X } from 'lucide-react';
import AnjavashLogo from '../components/AnjavashLogo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { forgotPasswordApi, resetPasswordApi } from '../services/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [resetStage, setResetStage] = useState('request');

  const { login, refreshUser } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const validate = () => {
    const next = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await login({ email: email.trim(), password, rememberMe });
      addToast({
        type: 'success',
        title: 'Welcome Back',
        message: `Signed in as ${res.user?.username || email.trim()}.`,
      });
      navigate(res.user?.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Login Failed',
        message: err.message || 'Unable to sign in.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleRequestReset = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      addToast({
        type: 'error',
        title: 'Invalid Email',
        message: 'Enter a valid registered email address.',
      });
      return;
    }
    try {
      const res = await forgotPasswordApi(resetEmail.trim());
      if (res.devResetToken) {
        setResetToken(res.devResetToken);
      }
      setResetStage('confirm');
      addToast({
        type: 'info',
        title: 'Reset Token Generated',
        message: res.message,
      });
    } catch (err) {
      addToast({ type: 'error', title: 'Reset Error', message: err.message });
    }
  };

  const handleConfirmReset = async (e) => {
    e.preventDefault();
    try {
      const res = await resetPasswordApi(resetToken.trim(), {
        password: newPassword,
        confirmPassword: confirmNewPassword,
      });
      if (res.token) {
        localStorage.setItem('anjavash_auth_token', res.token);
        await refreshUser();
      }
      addToast({
        type: 'success',
        title: 'Password Updated',
        message: 'Your password has been reset and you are signed in.',
      });
      setForgotOpen(false);
      setResetStage('request');
      navigate('/dashboard');
    } catch (err) {
      addToast({ type: 'error', title: 'Reset Failed', message: err.message });
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center py-12 px-4 relative overflow-hidden">
      <div className="absolute -top-20 left-1/4 w-96 h-96 bg-[#9B5CFF]/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-20 right-1/4 w-96 h-96 bg-[#38D9FF]/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="glass-card rounded-3xl max-w-md w-full p-7 sm:p-9 border-[#9B5CFF]/40 shadow-neon-dual relative z-10">
        <div className="text-center mb-7">
          <Link to="/" className="inline-block mb-4">
            <AnjavashLogo size="md" />
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
            Player Login
          </h1>
          <p className="text-sm text-[#A4ACC4] mt-1.5">
            Access your ANJAVASH arena profile &amp; tournament brackets.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#38D9FF] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="gladiator@anjavash.gg"
                className="w-full rounded-xl bg-[#080812] border border-white/15 pl-10 pr-4 py-3 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF]"
              />
            </div>
            {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#9B5CFF] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl bg-[#080812] border border-white/15 pl-10 pr-11 py-3 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A4ACC4] hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-rose-400 mt-1">{errors.password}</p>}
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="inline-flex items-center gap-2 text-[#A4ACC4] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-white/25 bg-[#080812] text-[#38D9FF] focus:ring-[#38D9FF]"
              />
              Remember Me
            </label>

            <button
              type="button"
              onClick={() => {
                setResetStage('request');
                setForgotOpen(true);
              }}
              className="text-[#38D9FF] hover:underline font-medium"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-cyber-primary w-full !py-3.5 mt-2 disabled:opacity-60"
          >
            <LogIn className="w-4 h-4" />
            {submitting ? 'Authenticating...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm text-[#A4ACC4] mt-6">
          New to ANJAVASH?{' '}
          <Link to="/signup" className="text-[#38D9FF] font-semibold hover:underline">
            Create an Account
          </Link>
        </p>
      </div>

      {forgotOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="glass-card rounded-2xl max-w-sm w-full p-6 border-[#38D9FF]/40 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-white uppercase">
                {resetStage === 'request' ? 'Forgot Password' : 'Reset Password'}
              </h2>
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                aria-label="Close dialog"
                className="text-[#A4ACC4] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {resetStage === 'request' ? (
              <form onSubmit={handleRequestReset} className="space-y-4">
                <p className="text-xs text-[#A4ACC4]">
                  Enter your registered email to generate a secure password reset token.
                </p>
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="gladiator@anjavash.gg"
                  className="w-full rounded-xl bg-[#080812] border border-white/15 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#38D9FF]"
                />
                <button type="submit" className="btn-cyber-primary w-full !py-2.5 !text-xs">
                  Request Reset Token
                </button>
              </form>
            ) : (
              <form onSubmit={handleConfirmReset} className="space-y-3">
                <input
                  type="text"
                  value={resetToken}
                  onChange={(e) => setResetToken(e.target.value)}
                  placeholder="Reset Token"
                  className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2 text-xs font-mono text-white"
                />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New Password (8+ chars, upper/lower/symbol)"
                  className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white"
                />
                <input
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  placeholder="Confirm New Password"
                  className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white"
                />
                <button type="submit" className="btn-cyber-primary w-full !py-2.5 !text-xs">
                  Update Password
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
