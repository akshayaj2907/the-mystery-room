import React, { useState } from 'react';
import { AlertCircle, KeyRound, Loader2, Shield, X } from 'lucide-react';
import { useGameAuth } from '../hooks/useGameAuth';

export default function AuthModal({ isOpen, initialMode = 'login', onClose }) {
  const { isSupabaseConfigured, signIn, signUp, profile, renameGuest } = useGameAuth();
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [guestName, setGuestName] = useState(profile?.username || 'Guest Detective');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  React.useEffect(() => {
    setMode(initialMode);
    setMessage({ type: '', text: '' });
    setGuestName(profile?.username || 'Guest Detective');
  }, [initialMode, isOpen, profile?.username]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setBusy(true);
    try {
      if (mode === 'login') {
        await signIn({ email, password });
        onClose();
      } else {
        await signUp({ email, password, username });
        setMessage({
          type: 'success',
          text: 'Account created! If email confirmation is enabled in Supabase, check your inbox before signing in.',
        });
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Authentication failed.' });
    } finally {
      setBusy(false);
    }
  };

  const handleGuestRename = async (e) => {
    e.preventDefault();
    await renameGuest(guestName);
    setMessage({ type: 'success', text: 'Guest detective alias updated in localStorage.' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl border border-antique-gold/35 bg-mystery-navy p-6 shadow-noir">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-parchment-muted hover:bg-white/10 hover:text-parchment"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-antique-gold/40 bg-antique-gold/15 text-antique-gold">
            <KeyRound className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-parchment">
              {isSupabaseConfigured ? (mode === 'login' ? 'Detective Sign In' : 'Create Detective Account') : 'Guest Detective Mode'}
            </h2>
            <p className="text-xs text-parchment-muted">
              {isSupabaseConfigured
                ? 'Sync your progress and compete on the global leaderboard.'
                : 'Supabase is not configured — playing locally with localStorage.'}
            </p>
          </div>
        </div>

        {!isSupabaseConfigured ? (
          <form onSubmit={handleGuestRename} className="mt-5 space-y-4">
            <div className="rounded-xl border border-antique-gold/25 bg-mystery-card p-3.5 text-xs leading-relaxed text-parchment-muted">
              <div className="flex items-center gap-2 font-semibold text-antique-gold-light">
                <Shield className="h-4 w-4" />
                Offline / Local Guest Mode Active
              </div>
              <p className="mt-1.5">
                All rooms, stars, scores, achievements, and save-states work without any backend setup. Add{' '}
                <code className="text-parchment">VITE_SUPABASE_URL</code> and{' '}
                <code className="text-parchment">VITE_SUPABASE_ANON_KEY</code> in <code className="text-parchment">.env</code>{' '}
                to enable cloud login & global rankings.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-parchment-muted">
                Detective Alias
              </label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                maxLength={32}
                required
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-mystery-card px-3.5 py-2.5 text-sm text-parchment focus:border-antique-gold focus:outline-none"
              />
            </div>

            {message.text && (
              <p className="text-xs font-medium text-emerald-300">{message.text}</p>
            )}

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 rounded-xl bg-antique-gold px-4 py-2.5 text-sm font-bold text-mystery-bg hover:bg-antique-gold-light"
              >
                Save Alias
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-parchment-muted hover:text-parchment"
              >
                Continue Playing
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="flex rounded-xl border border-white/10 bg-mystery-card p-1">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition ${
                  mode === 'login' ? 'bg-antique-gold text-mystery-bg' : 'text-parchment-muted'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition ${
                  mode === 'signup' ? 'bg-antique-gold text-mystery-bg' : 'text-parchment-muted'
                }`}
              >
                Sign Up
              </button>
            </div>

            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-parchment-muted">
                  Username
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={32}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Inspector_Blackwood"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-mystery-card px-3.5 py-2.5 text-sm text-parchment focus:border-antique-gold focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-parchment-muted">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="detective@example.com"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-mystery-card px-3.5 py-2.5 text-sm text-parchment focus:border-antique-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-parchment-muted">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-mystery-card px-3.5 py-2.5 text-sm text-parchment focus:border-antique-gold focus:outline-none"
              />
            </div>

            {message.text && (
              <div
                className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
                  message.type === 'error'
                    ? 'border-crimson/50 bg-crimson/15 text-red-200'
                    : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                }`}
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{message.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-antique-gold px-4 py-2.5 text-sm font-bold text-mystery-bg transition hover:bg-antique-gold-light disabled:opacity-60"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
