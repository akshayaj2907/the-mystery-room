import React, { useState } from 'react';
import { Award, CalendarCheck, Check, Clock, Crosshair, Crown, Eye, KeyRound, Lock, RotateCcw, SearchCheck, Star, Trophy, User, Zap } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { ROOM_MAP, ROOMS } from '../data/rooms';
import { useGameAuth } from '../hooks/useGameAuth';
import { formatDuration } from '../utils/scoring';

const ICON_MAP = {
  SearchCheck,
  Eye,
  Crosshair,
  Zap,
  Award,
  CalendarCheck,
  Crown,
};

export default function ProfilePage() {
  const { isAuthenticated, profile, progressMap, history, achievements, summary, renameGuest, resetGuest } = useGameAuth();
  const [editingName, setEditingName] = useState(profile?.username || '');
  const [savedNotice, setSavedNotice] = useState('');

  React.useEffect(() => {
    setEditingName(profile?.username || '');
  }, [profile?.username]);

  const handleRename = async (e) => {
    e.preventDefault();
    try {
      await renameGuest(editingName);
      setSavedNotice('Username updated.');
      setTimeout(() => setSavedNotice(''), 2500);
    } catch (err) {
      setSavedNotice(err.message || 'Could not update username.');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 rounded-2xl border border-antique-gold/30 bg-mystery-card p-6 shadow-noir md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-antique-gold/40 bg-antique-gold/15 text-antique-gold">
            <User className="h-8 w-8" />
          </span>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-antique-gold">
              {isAuthenticated ? 'Authenticated Supabase Profile' : 'Guest Detective Dossier'}
            </span>
            <h1 className="mt-1 font-display text-2xl font-bold text-parchment sm:text-3xl">{profile?.username}</h1>
          </div>
        </div>

        <form onSubmit={handleRename} className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={editingName}
            onChange={(e) => setEditingName(e.target.value)}
            maxLength={32}
            minLength={2}
            aria-label="Detective username"
            className="rounded-xl border border-white/15 bg-mystery-navy px-3.5 py-2 text-sm text-parchment focus:border-antique-gold focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-antique-gold px-4 py-2 text-xs font-bold text-mystery-bg hover:bg-antique-gold-light"
          >
            Update Name
          </button>
          {!isAuthenticated && (
            <button
              type="button"
              onClick={resetGuest}
              title="Reset local guest progress"
              className="inline-flex items-center gap-1 rounded-xl border border-crimson/40 bg-crimson/10 px-3 py-2 text-xs font-semibold text-red-200 hover:bg-crimson/20"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          )}
          {savedNotice && <span className="w-full text-xs text-emerald-300">{savedNotice}</span>}
        </form>
      </div>

      {/* Summary Cards */}
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-mystery-card p-4">
          <span className="flex items-center gap-1.5 text-xs text-parchment-muted">
            <Trophy className="h-4 w-4 text-antique-gold" /> Total Score
          </span>
          <p className="mt-1 font-display text-2xl font-bold text-antique-gold-light">
            {summary.totalScore.toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-mystery-card p-4">
          <span className="flex items-center gap-1.5 text-xs text-parchment-muted">
            <KeyRound className="h-4 w-4 text-emerald-400" /> Completed Rooms
          </span>
          <p className="mt-1 font-display text-2xl font-bold text-parchment">
            {summary.completedRooms} / {ROOMS.length}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-mystery-card p-4">
          <span className="flex items-center gap-1.5 text-xs text-parchment-muted">
            <Star className="h-4 w-4 text-antique-gold" /> Total Stars
          </span>
          <p className="mt-1 font-display text-2xl font-bold text-parchment">
            {summary.totalStars} / {summary.maxStars}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-mystery-card p-4">
          <span className="flex items-center gap-1.5 text-xs text-parchment-muted">
            <Clock className="h-4 w-4 text-sky-300" /> Unlocked Rooms
          </span>
          <p className="mt-1 font-display text-2xl font-bold text-parchment">
            {summary.unlockedRooms} / {ROOMS.length}
          </p>
        </div>
      </div>

      {/* Achievements */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-parchment">Detective Achievements</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((ach) => {
            const earned = achievements.includes(ach.id);
            const Icon = ICON_MAP[ach.icon] || Award;
            return (
              <div
                key={ach.id}
                className={`flex items-start gap-3.5 rounded-xl border p-4 transition ${
                  earned ? ach.badgeColor : 'border-white/10 bg-mystery-card/60 opacity-55'
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-current/25 bg-mystery-bg/50">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-parchment">{ach.title}</h3>
                    {earned ? <Check className="h-4 w-4 text-emerald-400" /> : <Lock className="h-3.5 w-3.5" />}
                  </div>
                  <p className="mt-1 text-xs text-parchment-muted">{ach.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Game History */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-parchment">Recent Case History</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-mystery-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-mystery-navy/90 text-xs uppercase tracking-wider text-parchment-muted">
              <tr>
                <th className="px-4 py-3">Room</th>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Hints</th>
                <th className="px-4 py-3">Stars</th>
                <th className="px-4 py-3 text-right">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {history.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-parchment-muted">
                    No completed investigations yet. Enter a room to record your first case!
                  </td>
                </tr>
              ) : (
                history.map((item) => {
                  const room = ROOM_MAP[item.room_id];
                  return (
                    <tr key={item.id} className="hover:bg-white/5">
                      <td className="px-4 py-3 font-medium text-parchment">
                        {room?.name || item.room_id}
                        {item.is_daily && (
                          <span className="ml-2 rounded bg-antique-gold/20 px-1.5 py-0.5 text-[10px] font-bold text-antique-gold">
                            DAILY
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-parchment-muted">{formatDuration(item.completion_time)}</td>
                      <td className="px-4 py-3 text-parchment-muted">{item.hints_used}</td>
                      <td className="px-4 py-3 text-antique-gold">{'★'.repeat(item.stars || 1)}</td>
                      <td className="px-4 py-3 text-right font-bold text-antique-gold-light">
                        {Number(item.score).toLocaleString()}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
