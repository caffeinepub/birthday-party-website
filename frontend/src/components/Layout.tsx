import { ReactNode } from 'react';
import LoginButton from './LoginButton';
import { Heart, Sparkles } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const PARTICLES = [
  { size: 6,  left: '8%',  delay: '0s',   dur: '12s', color: 'oklch(0.82 0.19 88 / 0.5)' },
  { size: 4,  left: '20%', delay: '2s',   dur: '15s', color: 'oklch(0.68 0.22 15 / 0.4)' },
  { size: 8,  left: '35%', delay: '4s',   dur: '11s', color: 'oklch(0.82 0.19 88 / 0.35)' },
  { size: 5,  left: '52%', delay: '1s',   dur: '14s', color: 'oklch(0.60 0.22 290 / 0.4)' },
  { size: 7,  left: '68%', delay: '3s',   dur: '13s', color: 'oklch(0.82 0.19 88 / 0.45)' },
  { size: 4,  left: '80%', delay: '5s',   dur: '16s', color: 'oklch(0.68 0.22 15 / 0.35)' },
  { size: 6,  left: '92%', delay: '0.5s', dur: '12s', color: 'oklch(0.60 0.22 290 / 0.35)' },
  { size: 3,  left: '14%', delay: '6s',   dur: '18s', color: 'oklch(0.82 0.19 88 / 0.3)' },
  { size: 5,  left: '45%', delay: '7s',   dur: '10s', color: 'oklch(0.68 0.22 15 / 0.4)' },
  { size: 4,  left: '75%', delay: '2.5s', dur: '17s', color: 'oklch(0.82 0.19 88 / 0.4)' },
];

export default function Layout({ children }: LayoutProps) {
  const appId = encodeURIComponent(window.location.hostname || 'birthday-party-website');

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'oklch(0.97 0.01 88)' }}>
      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="particle"
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              bottom: '-20px',
              background: p.color,
              animationDuration: p.dur,
              animationDelay: p.delay,
            }}
          />
        ))}
        {/* Subtle radial glow top-right */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle at top right, oklch(0.82 0.19 88 / 0.06), transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        {/* Subtle radial glow bottom-left */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle at bottom left, oklch(0.60 0.22 290 / 0.05), transparent 70%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* ── Header ── */}
      <header
        className="relative z-20 border-b"
        style={{
          background: 'oklch(0.14 0.04 265)',
          borderColor: 'oklch(1 0 0 / 0.08)',
        }}
      >
        {/* Top accent line */}
        <div
          style={{
            height: '3px',
            background: 'linear-gradient(90deg, oklch(0.82 0.19 88), oklch(0.68 0.22 15), oklch(0.60 0.22 290), oklch(0.82 0.19 88))',
            backgroundSize: '200% 100%',
            animation: 'shimmer 4s linear infinite',
          }}
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'oklch(0.82 0.19 88 / 0.15)', border: '1px solid oklch(0.82 0.19 88 / 0.3)' }}
            >
              <span className="text-xl leading-none">🎂</span>
            </div>
            <div className="min-w-0">
              <h1
                className="font-display font-black leading-tight truncate"
                style={{
                  fontSize: 'clamp(1rem, 2.5vw, 1.35rem)',
                  background: 'linear-gradient(135deg, oklch(0.90 0.14 88), oklch(0.82 0.19 88))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Tanay Trivedi's Birthday Party
              </h1>
              <p
                className="text-xs font-semibold tracking-widest uppercase hidden sm:block"
                style={{ color: 'oklch(0.82 0.19 88 / 0.55)', letterSpacing: '0.12em' }}
              >
                <Sparkles className="inline w-3 h-3 mr-1" style={{ color: 'oklch(0.82 0.19 88 / 0.55)' }} />
                March 7th, 2026
              </p>
            </div>
          </div>

          {/* Login */}
          <div className="flex-shrink-0">
            <LoginButton />
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="relative z-10 flex-1">
        {children}
      </main>

      {/* ── Footer ── */}
      <footer
        className="relative z-10 border-t py-8 mt-12"
        style={{
          background: 'oklch(0.14 0.04 265)',
          borderColor: 'oklch(1 0 0 / 0.08)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 text-center space-y-2">
          <p
            className="text-sm font-medium flex items-center justify-center gap-1.5 flex-wrap"
            style={{ color: 'oklch(1 0 0 / 0.45)' }}
          >
            <span>© {new Date().getFullYear()} Tanay Trivedi's Birthday Party</span>
            <span style={{ color: 'oklch(1 0 0 / 0.2)' }}>·</span>
            <span className="flex items-center gap-1">
              Built with{' '}
              <Heart
                className="w-3.5 h-3.5"
                style={{ fill: 'oklch(0.68 0.22 15)', color: 'oklch(0.68 0.22 15)' }}
              />{' '}
              using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold transition-colors"
                style={{ color: 'oklch(0.82 0.19 88 / 0.8)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'oklch(0.90 0.14 88)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'oklch(0.82 0.19 88 / 0.8)')}
              >
                caffeine.ai
              </a>
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}
