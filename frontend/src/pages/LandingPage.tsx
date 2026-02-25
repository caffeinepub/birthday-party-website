import GuestRSVP from '../components/GuestRSVP';
import { Calendar, Clock, Gamepad2, Utensils, Sparkles, ChevronDown } from 'lucide-react';

const FEATURES = [
  {
    emoji: '🎮',
    icon: Gamepad2,
    title: 'Minigames',
    desc: 'Compete in exciting minigames and challenges. Show off your skills and win bragging rights!',
    accent: 'oklch(0.82 0.19 88)',
    bg: 'oklch(0.82 0.19 88 / 0.08)',
    border: 'oklch(0.82 0.19 88 / 0.2)',
  },
  {
    emoji: '🎯',
    icon: Sparkles,
    title: 'Fun Games',
    desc: 'Enjoy a variety of party games for everyone. Laugh, play, and make unforgettable memories!',
    accent: 'oklch(0.68 0.22 15)',
    bg: 'oklch(0.68 0.22 15 / 0.08)',
    border: 'oklch(0.68 0.22 15 / 0.2)',
  },
  {
    emoji: '🍕',
    icon: Utensils,
    title: 'Delicious Food',
    desc: 'Feast on amazing food and treats! From savory bites to a spectacular birthday cake.',
    accent: 'oklch(0.60 0.22 290)',
    bg: 'oklch(0.60 0.22 290 / 0.08)',
    border: 'oklch(0.60 0.22 290 / 0.2)',
  },
];

export default function LandingPage() {
  return (
    <div>
      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ background: 'oklch(0.14 0.04 265)' }}
      >
        {/* Hero background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x1080.png)',
            opacity: 0.25,
          }}
          aria-hidden="true"
        />

        {/* Radial gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 40%, oklch(0.82 0.19 88 / 0.08) 0%, transparent 70%), linear-gradient(to bottom, oklch(0.14 0.04 265 / 0.3) 0%, oklch(0.14 0.04 265 / 0.7) 60%, oklch(0.14 0.04 265) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Decorative ring */}
        <div
          className="absolute rounded-full animate-spin-slow"
          style={{
            width: '700px',
            height: '700px',
            border: '1px solid oklch(0.82 0.19 88 / 0.06)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute rounded-full"
          style={{
            width: '500px',
            height: '500px',
            border: '1px solid oklch(0.82 0.19 88 / 0.08)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto space-y-8 animate-fade-up">
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-2">
            <div
              className="h-px w-12"
              style={{ background: 'linear-gradient(90deg, transparent, oklch(0.82 0.19 88 / 0.6))' }}
            />
            <span
              className="text-xs font-bold tracking-[0.2em] uppercase"
              style={{ color: 'oklch(0.82 0.19 88 / 0.8)' }}
            >
              You're Invited
            </span>
            <div
              className="h-px w-12"
              style={{ background: 'linear-gradient(90deg, oklch(0.82 0.19 88 / 0.6), transparent)' }}
            />
          </div>

          {/* Main headline */}
          <div className="space-y-3">
            <h2
              className="font-display font-black leading-[1.05] tracking-tight"
              style={{
                fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
                background: 'linear-gradient(135deg, oklch(0.96 0.06 88) 0%, oklch(0.82 0.19 88) 40%, oklch(0.90 0.14 88) 70%, oklch(0.78 0.17 65) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Tanay Trivedi's
              <br />
              Birthday Party
            </h2>
            <p
              className="font-body text-lg sm:text-xl font-medium"
              style={{ color: 'oklch(1 0 0 / 0.55)' }}
            >
              Come celebrate with us — it's going to be legendary!
            </p>
          </div>

          {/* Date / Time pills */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { icon: Calendar, label: 'Saturday, March 7th' },
              { icon: Clock,    label: '6:30 PM – 9:30 PM' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
                style={{
                  background: 'oklch(1 0 0 / 0.07)',
                  border: '1px solid oklch(1 0 0 / 0.12)',
                  color: 'oklch(1 0 0 / 0.85)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <Icon className="w-4 h-4" style={{ color: 'oklch(0.82 0.19 88)' }} />
                {label}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="pt-2">
            <a
              href="#rsvp"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, oklch(0.82 0.19 88), oklch(0.75 0.18 70))',
                color: 'oklch(0.14 0.04 265)',
                boxShadow: '0 4px 24px oklch(0.82 0.19 88 / 0.45)',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 40px oklch(0.82 0.19 88 / 0.65)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px oklch(0.82 0.19 88 / 0.45)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
            >
              <span>🎉</span>
              RSVP Now
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-float"
          style={{ color: 'oklch(1 0 0 / 0.3)' }}
          aria-hidden="true"
        >
          <span className="text-xs font-medium tracking-widest uppercase" style={{ fontSize: '0.65rem' }}>Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </section>

      {/* ── EVENT DETAILS ── */}
      <section className="py-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center mb-14 space-y-3">
          <p
            className="text-xs font-bold tracking-[0.2em] uppercase"
            style={{ color: 'oklch(0.82 0.19 88)' }}
          >
            Event Details
          </p>
          <h2
            className="font-display font-black text-4xl sm:text-5xl"
            style={{ color: 'oklch(0.14 0.04 265)' }}
          >
            Mark Your Calendar
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              emoji: '📅',
              label: 'Date',
              value: 'March 7th',
              sub: 'Saturday, 2026',
              accent: 'oklch(0.82 0.19 88)',
              glow: 'oklch(0.82 0.19 88 / 0.15)',
            },
            {
              emoji: '⏰',
              label: 'Time',
              value: '6:30 PM',
              sub: 'Until 9:30 PM',
              accent: 'oklch(0.68 0.22 15)',
              glow: 'oklch(0.68 0.22 15 / 0.12)',
            },
            {
              emoji: '🎊',
              label: 'Duration',
              value: '3 Hours',
              sub: 'Of non-stop fun!',
              accent: 'oklch(0.60 0.22 290)',
              glow: 'oklch(0.60 0.22 290 / 0.12)',
            },
          ].map(({ emoji, label, value, sub, accent, glow }) => (
            <div
              key={label}
              className="group relative rounded-2xl p-8 text-center transition-all duration-300 hover:-translate-y-1"
              style={{
                background: 'oklch(1 0 0)',
                border: `1px solid ${accent}30`,
                boxShadow: `0 2px 16px ${glow}`,
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 32px ${glow}, 0 0 0 1px ${accent}40`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 2px 16px ${glow}`;
              }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 text-3xl"
                style={{ background: `${accent}12`, border: `1px solid ${accent}25` }}
              >
                {emoji}
              </div>
              <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: `${accent}` }}>
                {label}
              </p>
              <p className="font-display font-black text-3xl mb-1" style={{ color: 'oklch(0.14 0.04 265)' }}>
                {value}
              </p>
              <p className="text-sm font-medium" style={{ color: 'oklch(0.50 0.04 265)' }}>
                {sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── BANNER ACCENT ── */}
      <div className="w-full overflow-hidden" style={{ maxHeight: '120px' }}>
        <img
          src="/assets/generated/party-banner-accent.dim_1200x200.png"
          alt=""
          className="w-full object-cover object-center"
          style={{ maxHeight: '120px', opacity: 0.85 }}
          aria-hidden="true"
        />
      </div>

      {/* ── WHAT'S IN STORE ── */}
      <section
        className="py-24 px-4 sm:px-6"
        style={{ background: 'oklch(0.14 0.04 265)' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <p
              className="text-xs font-bold tracking-[0.2em] uppercase"
              style={{ color: 'oklch(0.82 0.19 88 / 0.7)' }}
            >
              Activities
            </p>
            <h2
              className="font-display font-black text-4xl sm:text-5xl"
              style={{
                background: 'linear-gradient(135deg, oklch(0.96 0.06 88), oklch(0.82 0.19 88))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              What's in Store?
            </h2>
            <p className="text-base font-medium" style={{ color: 'oklch(1 0 0 / 0.45)' }}>
              Get ready for an amazing night of fun and celebration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map(({ emoji, icon: Icon, title, desc, accent, bg, border }) => (
              <div
                key={title}
                className="group rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'oklch(1 0 0 / 0.04)',
                  border: `1px solid ${border}`,
                  backdropFilter: 'blur(8px)',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = bg;
                  (e.currentTarget as HTMLElement).style.borderColor = `${accent}40`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'oklch(1 0 0 / 0.04)';
                  (e.currentTarget as HTMLElement).style.borderColor = border;
                }}
              >
                <div className="text-5xl mb-5">{emoji}</div>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: bg, border: `1px solid ${border}` }}
                >
                  <Icon className="w-5 h-5" style={{ color: accent }} />
                </div>
                <h3
                  className="font-display font-black text-2xl mb-3"
                  style={{ color: 'oklch(1 0 0 / 0.92)' }}
                >
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'oklch(1 0 0 / 0.5)' }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RSVP ── */}
      <section
        id="rsvp"
        className="py-24 px-4 sm:px-6"
        style={{ background: 'oklch(0.97 0.01 88)' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-4">
            <img
              src="/assets/generated/birthday-cake-icon.dim_256x256.png"
              alt="Birthday Cake"
              className="w-20 h-20 object-contain mx-auto drop-shadow-lg"
            />
            <p
              className="text-xs font-bold tracking-[0.2em] uppercase"
              style={{ color: 'oklch(0.82 0.19 88)' }}
            >
              Don't Miss Out
            </p>
            <h2
              className="font-display font-black text-4xl sm:text-5xl"
              style={{ color: 'oklch(0.14 0.04 265)' }}
            >
              RSVP Today
            </h2>
            <p className="text-base font-medium max-w-md mx-auto" style={{ color: 'oklch(0.50 0.04 265)' }}>
              Let us know you're coming so we can make sure there's enough cake for everyone!
            </p>
          </div>

          <GuestRSVP />
        </div>
      </section>
    </div>
  );
}
