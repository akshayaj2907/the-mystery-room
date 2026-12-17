import React, { useEffect, useState } from 'react';
import { Clock, Compass, Crown, KeyRound, Loader2, Star, Trophy } from 'lucide-react';
import { ROOMS } from '../data/rooms';
import { useGameAuth } from '../hooks/useGameAuth';
import { fetchGlobalLeaderboard } from '../services/gameService';
import { formatDuration } from '../utils/scoring';

export default function LeaderboardPage() {
  const { isSupabaseConfigured, profile, progressMap, summary } = useGameAuth();
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    let active = true;
    fetchGlobalLeaderboard()
      .then((res) => {
        if (active) setEntries(res.entries || []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load global rankings.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isSupabaseConfigured]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="border-b border-antique-gold/20 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-antique-gold">
          <Trophy className="h-4 w-4" /> Detective Rankings
        </div>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-parchment sm:text-4xl">
          {isSupabaseConfigured ? 'Global Leaderboard' : 'Local Detective Statistics'}
        </h1>
        <p className="mt-2 text-sm text-parchment-muted">
          {isSupabaseConfigured
            ? 'Top investigators ranked by validated total score across all five chambers.'
            : 'You are currently playing in offline Guest Mode. Below are your local statistics stored in this browser.'}
        </p>
      </div>

      {!isSupabaseConfigured ? (
        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-antique-gold/30 bg-mystery-card p-6 shadow-noir">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-antique-gold/40 bg-antique-gold/15 text-antique-gold">
                  <Compass className="h-6 w-6" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-antique-gold">Guest Profile</span>
                  <h2 className="font-display text-xl font-bold text-parchment">{profile?.username}</h2>
                </div>
              </div>
              <span className="rounded-full border border-white/15 bg-mystery-navy px-3 py-1 text-xs text-parchment-muted">
                Local Guest Mode (Global rankings activate when Supabase is configured)
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-mystery-navy/80 p-4">
                <span className="text-xs text-parchment-muted">Total Score</span>
                <p className="mt-1 font-display text-2xl font-bold text-antique-gold-light">
                  {summary.totalScore.toLocaleString()}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-mystery-navy/80 p-4">
                <span className="text-xs text-parchment-muted">Completed Rooms</span>
                <p className="mt-1 font-display text-2xl font-bold text-parchment">
                  {summary.completedRooms} / {ROOMS.length}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-mystery-navy/80 p-4">
                <span className="text-xs text-parchment-muted">Fastest Time</span>
                <p className="mt-1 font-display text-2xl font-bold text-parchment">
                  {summary.fastestTime ? formatDuration(summary.fastestTime) : '—'}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-mystery-navy/80 p-4">
                <span className="text-xs text-parchment-muted">Stars Earned</span>
                <p className="mt-1 font-display text-2xl font-bold text-antique-gold">
                  {summary.totalStars} / {summary.maxStars}
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-mystery-card">
            <div className="border-b border-white/10 px-6 py-4">
              <h3 className="font-display text-base font-bold text-parchment">Your Best Chamber Records</h3>
            </div>
            <div className="divide-y divide-white/10">
              {ROOMS.map((room) => {
                const p = progressMap[room.id];
                return (
                  <div key={room.id} className="flex items-center justify-between px-6 py-3.5 text-sm">
                    <div className="flex items-center gap-3">
                      <KeyRound className="h-4 w-4 text-antique-gold" />
                      <span className="font-medium text-parchment">{room.name}</span>
                    </div>
                    <div className="flex items-center gap-6 text-xs">
                      <span className="text-parchment-muted">
                        {p?.best_time ? formatDuration(p.best_time) : 'Not solved'}
                      </span>
                      <span className="font-bold text-antique-gold-light">
                        {p?.best_score ? `${p.best_score.toLocaleString()} pts` : '—'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center py-20 text-antique-gold">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : error ? (
        <div className="mt-8 rounded-xl border border-crimson/50 bg-crimson/15 p-5 text-sm text-red-200">{error}</div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-antique-gold/25 bg-mystery-card shadow-noir">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-mystery-navy/90 text-xs uppercase tracking-wider text-parchment-muted">
              <tr>
                <th className="px-5 py-3.5">Rank</th>
                <th className="px-5 py-3.5">Detective</th>
                <th className="px-5 py-3.5">Rooms</th>
                <th className="px-5 py-3.5">Best Time</th>
                <th className="px-5 py-3.5">Stars</th>
                <th className="px-5 py-3.5 text-right">Total Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {entries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-parchment-muted">
                    No completed runs recorded yet. Be the first detective to claim #1!
                  </td>
                </tr>
              ) : (
                entries.map((entry, idx) => (
                  <tr key={entry.user_id} className="hover:bg-white/5 transition">
                    <td className="px-5 py-3.5 font-display font-bold text-antique-gold">
                      {idx === 0 ? (
                        <span className="inline-flex items-center gap-1 text-yellow-300">
                          <Crown className="h-4 w-4" /> #1
                        </span>
                      ) : (
                        `#${idx + 1}`
                      )}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-parchment">{entry.username}</td>
                    <td className="px-5 py-3.5 text-parchment-muted">
                      {entry.completed_rooms} / {ROOMS.length}
                    </td>
                    <td className="px-5 py-3.5 text-parchment-muted">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-antique-gold" />
                        {entry.best_time ? formatDuration(entry.best_time) : '—'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-antique-gold">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        {entry.total_stars}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-display font-bold text-antique-gold-light">
                      {Number(entry.total_score).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
