import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, UserPlus, User, AtSign, Mail, Lock } from 'lucide-react';
import AnjavashLogo from '../components/AnjavashLogo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function SignupPage() {
  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const { signup } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Full name must be at least 2 characters.';
    }
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(form.username.trim())) {
      next.username = 'Username must be 3–20 characters (letters, numbers, underscore).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (
      !form.password ||
      form.password.length < 8 ||
      !/[A-Z]/.test(form.password) ||
      !/[a-z]/.test(form.password) ||
      !/[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(form.password)
    ) {
      next.password = 'Use 8+ chars with uppercase, lowercase, and a number or symbol.';
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await signup({
        fullName: form.fullName.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      addToast({
        type: 'success',
        title: 'Account Created',
        message: `Welcome to ANJAVASH, ${form.username.trim()}!`,
      });
      navigate('/dashboard');
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Registration Failed',
        message: err.message || 'Unable to create account.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center py-12 px-4 relative overflow-hidden">
      <div className="absolute -top-20 right-1/4 w-96 h-96 bg-[#9B5CFF]/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-20 left-1/4 w-96 h-96 bg-[#38D9FF]/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="glass-card rounded-3xl max-w-lg w-full p-7 sm:p-9 border-[#38D9FF]/40 shadow-neon-dual relative z-10">
        <div className="text-center mb-6">
          <Link to="/" className="inline-block mb-4">
            <AnjavashLogo size="md" />
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
            Create Account
          </h1>
          <p className="text-sm text-[#A4ACC4] mt-1.5">
            Claim your cyber gladiator tag and enter ANJAVASH tournaments.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="signup-fullname"
                className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#38D9FF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="signup-fullname"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Aarav Sharma"
                  className="w-full rounded-xl bg-[#080812] border border-white/15 pl-10 pr-3 py-2.5 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF]"
                />
              </div>
              {errors.fullName && <p className="text-xs text-rose-400 mt-1">{errors.fullName}</p>}
            </div>

            <div>
              <label
                htmlFor="signup-username"
                className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5"
              >
                Username
              </label>
              <div className="relative">
                <AtSign className="w-4 h-4 text-[#9B5CFF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="signup-username"
                  type="text"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  placeholder="CYBER_VIPER"
                  className="w-full rounded-xl bg-[#080812] border border-white/15 pl-10 pr-3 py-2.5 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF]"
                />
              </div>
              {errors.username && <p className="text-xs text-rose-400 mt-1">{errors.username}</p>}
            </div>
          </div>

          <div>
            <label
              htmlFor="signup-email"
              className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#38D9FF] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signup-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="gladiator@anjavash.gg"
                className="w-full rounded-xl bg-[#080812] border border-white/15 pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF]"
              />
            </div>
            {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="signup-password"
                className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#9B5CFF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="StrongPass#1"
                  className="w-full rounded-xl bg-[#080812] border border-white/15 pl-10 pr-10 py-2.5 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A4ACC4] hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-rose-400 mt-1">{errors.password}</p>}
            </div>

            <div>
              <label
                htmlFor="signup-confirm"
                className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5"
              >
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#38D9FF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="signup-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  placeholder="Repeat password"
                  className="w-full rounded-xl bg-[#080812] border border-white/15 pl-10 pr-10 py-2.5 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF]"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((p) => !p)}
                  aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A4ACC4] hover:text-white"
                >
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-rose-400 mt-1">{errors.confirmPassword}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-cyber-primary w-full !py-3.5 mt-2 disabled:opacity-60"
          >
            <UserPlus className="w-4 h-4" />
            {submitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-[#A4ACC4] mt-6">
          Already registered?{' '}
          <Link to="/login" className="text-[#38D9FF] font-semibold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
