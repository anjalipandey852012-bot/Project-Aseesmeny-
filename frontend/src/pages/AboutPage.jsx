import { Link } from 'react-router-dom';
import { Shield, Cpu, Trophy, Users, ArrowRight, Globe2, Sparkles } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';

const PILLARS = [
  {
    icon: Trophy,
    title: 'Competitive Spirit First',
    desc: 'Every bracket, matchmaking ladder, and qualifier on ANJAVASH is engineered to reward mechanical skill, team synergy, and fair play.',
    color: 'text-[#38D9FF]',
    border: 'border-[#38D9FF]/30',
  },
  {
    icon: Cpu,
    title: 'Next-Gen Server Mesh',
    desc: '128-tick edge nodes across Tokyo, Frankfurt, Mumbai, and Virginia deliver ultra-low latency routing for zero-compromise firefights.',
    color: 'text-[#9B5CFF]',
    border: 'border-[#9B5CFF]/30',
  },
  {
    icon: Shield,
    title: 'Ironclad Anti-Cheat',
    desc: 'Real-time telemetry verification and replay auditing protect competitive integrity across casual scrims and $150K+ championship majors.',
    color: 'text-[#38D9FF]',
    border: 'border-[#38D9FF]/30',
  },
  {
    icon: Users,
    title: 'Global Player Community',
    desc: 'From weekend LFG squads to signed esports rosters, ANJAVASH gives every gamer a structured path to climb, connect, and compete.',
    color: 'text-[#9B5CFF]',
    border: 'border-[#9B5CFF]/30',
  },
];

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero Banner */}
        <section className="glass-card rounded-3xl overflow-hidden border-[#9B5CFF]/35 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#38D9FF]">
              <Sparkles className="w-4 h-4" />
              About ANJAVASH
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-black uppercase text-white leading-tight">
              Built For <span className="neon-text-gradient">Competitors</span> Worldwide
            </h1>
            <p className="text-[#A4ACC4] text-base leading-relaxed">
              ANJAVASH was forged with one mission: elevate competitive gaming into a unified,
              transparent, and electrifying global arena. Whether you are grinding solo queues or
              leading a five-player championship roster, our platform gives you pro-grade tools,
              live tournament infrastructure, and a thriving cyber esports community.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/tournaments" className="btn-cyber-primary">
                Explore Tournaments
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-cyber-outline">
                Contact Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px]">
            <img
              src="/images/hero-arena.jpg"
              alt="ANJAVASH Global Arena"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#11111F] via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:to-[#11111F]" />
          </div>
        </section>

        {/* Platform Metrics */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: 'Countries Active', value: 94, suffix: '+' },
            { label: 'Verified Matches', value: 8400000, suffix: '+' },
            { label: 'Tournaments Hosted', value: 620, suffix: '+' },
            { label: 'Uptime Reliability', value: 99, suffix: '.9%' },
          ].map((stat) => (
            <div key={stat.label} className="glass-card rounded-2xl p-6 text-center">
              <div className="font-display text-2xl sm:text-4xl font-extrabold text-[#38D9FF]">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#A4ACC4] mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </section>

        {/* Core Pillars */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
              Our Vision &amp; <span className="text-[#9B5CFF]">Architecture</span>
            </h2>
            <p className="text-[#A4ACC4] mt-3">
              Designed from the ground up for precision esports competition and vibrant community
              culture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`glass-card-hover rounded-2xl p-7 ${item.border} space-y-3`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-[#080812] border border-white/10 flex items-center justify-center ${item.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-[#A4ACC4] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Global Footprint Strip */}
        <section className="glass-card rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border-[#38D9FF]/30">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#38D9FF]/15 border border-[#38D9FF]/40 flex items-center justify-center text-[#38D9FF] shrink-0">
              <Globe2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Partner With ANJAVASH Esports
              </h3>
              <p className="text-sm text-[#A4ACC4] mt-1">
                Organizing a collegiate league, brand sponsorship, or regional qualifier? Reach our
                operations desk directly.
              </p>
            </div>
          </div>
          <Link to="/contact" className="btn-cyber-primary shrink-0">
            Get In Touch
          </Link>
        </section>
      </div>
    </div>
  );
}
