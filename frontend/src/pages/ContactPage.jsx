import { useState } from 'react';
import { Mail, MapPin, MessageSquare, Send, CheckCircle2, Clock } from 'lucide-react';
import { submitContactApi } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Tournament Support',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const { addToast } = useToast();

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters describing your inquiry.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await submitContactApi(form);
      setSubmittedTicket(res.ticketId || 'TKT-ANJAVASH');
      addToast({
        type: 'success',
        title: 'Transmission Received',
        message: 'Our esports support team received your message.',
      });
      setForm({ name: '', email: '', topic: 'Tournament Support', message: '' });
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Submission Failed',
        message: err.message || 'Could not send message.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#38D9FF]">
            <MessageSquare className="w-4 h-4" />
            Support Frequency
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black uppercase text-white mt-2">
            Contact <span className="neon-text-gradient">ANJAVASH</span>
          </h1>
          <p className="text-[#A4ACC4] mt-2 max-w-2xl">
            Need help with tournament brackets, clan verification, partnerships, or account
            support? Send a direct message to our operations desk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-card rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#38D9FF]/15 border border-[#38D9FF]/35 flex items-center justify-center text-[#38D9FF] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-white">Esports Desk</h2>
                <p className="text-sm text-[#A4ACC4] mt-1">support@anjavash.gg</p>
                <p className="text-xs font-mono text-[#38D9FF] mt-1">partnerships@anjavash.gg</p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#9B5CFF]/15 border border-[#9B5CFF]/35 flex items-center justify-center text-[#9B5CFF] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-white">Response SLA</h2>
                <p className="text-sm text-[#A4ACC4] mt-1">
                  Live tournament disputes: under 15 minutes during active brackets.
                </p>
                <p className="text-xs font-mono text-[#9B5CFF] mt-1">General tickets: &lt; 24h</p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#38D9FF]/15 border border-[#38D9FF]/35 flex items-center justify-center text-[#38D9FF] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-white">Arena Operations HQ</h2>
                <p className="text-sm text-[#A4ACC4] mt-1">
                  Sector 09 Cyber Hub, Bengaluru • Tokyo • Frankfurt Broadcast Nodes
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-7 sm:p-9 border-[#9B5CFF]/35">
            {submittedTicket && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/40 flex items-center gap-3 text-sm text-emerald-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                <span>
                  Message logged in demo queue (Ticket ID: <strong>{submittedTicket}</strong>).
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Mercer"
                    className="w-full rounded-xl bg-[#080812] border border-white/15 px-4 py-3 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF]"
                  />
                  {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="player@anjavash.gg"
                    className="w-full rounded-xl bg-[#080812] border border-white/15 px-4 py-3 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF]"
                  />
                  {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5">
                  Inquiry Topic
                </label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full rounded-xl bg-[#080812] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38D9FF]"
                >
                  <option>Tournament Support</option>
                  <option>Clan &amp; Team Verification</option>
                  <option>Sponsorship &amp; Partnerships</option>
                  <option>Bug Report / Technical Issue</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us how our esports operations team can help..."
                  className="w-full rounded-xl bg-[#080812] border border-white/15 px-4 py-3 text-sm text-white placeholder-[#A4ACC4]/50 focus:outline-none focus:border-[#38D9FF] resize-none"
                />
                {errors.message && <p className="text-xs text-rose-400 mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-cyber-primary w-full sm:w-auto disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
