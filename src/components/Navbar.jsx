import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Award, Compass, KeyRound, LogOut, Menu, Music, ShieldCheck, Trophy, User, Volume2, VolumeX, X } from 'lucide-react';
import { useGameAuth } from '../hooks/useGameAuth';
import { audioEngine } from '../utils/audioEngine';

export default function Navbar({ onOpenAuth }) {
  const location = useLocation();
  const {
    isAuthenticated,
    isSupabaseConfigured,
    profile,
    summary,
    signOut,
    sfxEnabled,
    setSfxEnabled,
    ambientEnabled,
    setAmbientEnabled,
  } = useGameAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/rooms', label: 'Rooms' },
    { to: '/daily', label: 'Daily Case' },
    { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { to: '/profile', label: 'Profile', icon: User },
  ];

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    audioEngine.setSfxEnabled(next);
  };

  const handleToggleAmbient = () => {
    const next = audioEngine.toggleAmbient(!ambientEnabled);
    setAmbientEnabled(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-antique-gold/20 bg-mystery-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-antique-gold/40 bg-antique-gold/10 text-antique-gold shadow-gold-sm transition group-hover:bg-antique-gold/20">
            <KeyRound className="h-4 w-4" />
          </span>
          <div>
            <span className="block font-display text-sm font-bold tracking-[0.16em] text-antique-gold sm:text-base">
              THE MYSTERY ROOM
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-parchment-muted sm:block">
              Hidden Object Adventure
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-antique-gold/15 text-antique-gold-light border border-antique-gold/30'
                    : 'text-parchment-muted hover:text-parchment hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleSfx}
            title={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-mystery-card text-parchment-muted transition hover:border-antique-gold/40 hover:text-antique-gold"
          >
            {sfxEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={handleToggleAmbient}
            title={ambientEnabled ? 'Turn off ambient soundtrack' : 'Play atmospheric ambient sound'}
            className={`hidden h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition sm:flex ${
              ambientEnabled
                ? 'border-antique-gold/50 bg-antique-gold/15 text-antique-gold-light'
                : 'border-white/10 bg-mystery-card text-parchment-muted hover:border-antique-gold/30 hover:text-parchment'
            }`}
          >
            <Music className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{ambientEnabled ? 'Ambient On' : 'Ambient'}</span>
          </button>

          <div className="hidden items-center gap-2 sm:flex">
            {isAuthenticated ? (
              <div className="flex items-center gap-2 rounded-lg border border-antique-gold/30 bg-mystery-card px-3 py-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-medium text-parchment">{profile?.username}</span>
                <span className="rounded bg-antique-gold/15 px-1.5 py-0.5 text-[11px] font-semibold text-antique-gold">
                  {summary.totalScore.toLocaleString()} pts
                </span>
                <button
                  type="button"
                  onClick={signOut}
                  title="Sign out"
                  className="ml-1 text-parchment-muted hover:text-crimson transition"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/profile"
                  className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-mystery-card px-2.5 py-1.5 text-xs text-parchment-muted hover:border-antique-gold/30 hover:text-parchment"
                >
                  <Compass className="h-3.5 w-3.5 text-antique-gold" />
                  <span>{profile?.username || 'Guest'}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="rounded-lg border border-antique-gold/35 px-3 py-1.5 text-xs font-semibold text-antique-gold transition hover:bg-antique-gold/10"
                >
                  {isSupabaseConfigured ? 'Login' : 'Account'}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="rounded-lg bg-antique-gold px-3 py-1.5 text-xs font-semibold text-mystery-bg transition hover:bg-antique-gold-light"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-mystery-card text-parchment md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-mystery-navy px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    active ? 'bg-antique-gold/15 text-antique-gold-light' : 'text-parchment-muted hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={handleToggleAmbient}
              className="mt-1 flex items-center justify-between rounded-lg border border-white/10 bg-mystery-card px-3 py-2 text-sm text-parchment-muted"
            >
              <span className="flex items-center gap-2">
                <Music className="h-4 w-4 text-antique-gold" /> Ambient Soundtrack
              </span>
              <span className="text-xs font-semibold text-antique-gold">{ambientEnabled ? 'ON' : 'OFF'}</span>
            </button>
            <div className="mt-2 flex gap-2">
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => {
                    signOut();
                    setMobileOpen(false);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-crimson/50 bg-crimson/15 px-3 py-2 text-sm font-medium text-red-200"
                >
                  <LogOut className="h-4 w-4" /> Sign Out ({profile?.username})
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth('login');
                    }}
                    className="flex-1 rounded-lg border border-antique-gold/40 px-3 py-2 text-sm font-semibold text-antique-gold"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth('signup');
                    }}
                    className="flex-1 rounded-lg bg-antique-gold px-3 py-2 text-sm font-semibold text-mystery-bg"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
