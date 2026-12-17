import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Compass, Shield, Sparkles } from 'lucide-react';
import RoomCard from '../components/RoomCard';
import { getDailyChallengeRoom, ROOMS } from '../data/rooms';
import { useGameAuth } from '../hooks/useGameAuth';
import { DIFFICULTY_MODES } from '../utils/scoring';

export default function RoomsPage() {
  const { progressMap, difficultyMode, changeDifficulty, summary } = useGameAuth();
  const daily = getDailyChallengeRoom();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-antique-gold/20 pb-8 lg:flex-row lg:items-end">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-antique-gold">
            <Compass className="h-4 w-4" /> Case Selection
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-parchment sm:text-4xl">
            Chambers of Blackwood Estate
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-parchment-muted">
            Select an unlocked chamber to begin your investigation. Solve each room to unlock the next chapter.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-antique-gold/25 bg-mystery-card px-4 py-3 text-xs">
          <div>
            <span className="block text-parchment-muted">Progress</span>
            <span className="font-display text-base font-bold text-parchment">
              {summary.completedRooms} / {ROOMS.length} Solved
            </span>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div>
            <span className="block text-parchment-muted">Total Score</span>
            <span className="font-display text-base font-bold text-antique-gold-light">
              {summary.totalScore.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Difficulty Selector & Daily Challenge */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/10 bg-mystery-card p-5 lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-antique-gold">
            <Shield className="h-4 w-4" /> Difficulty Setting
          </div>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {Object.values(DIFFICULTY_MODES).map((mode) => {
              const active = difficultyMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => changeDifficulty(mode.id)}
                  className={`rounded-xl border p-3 text-left transition ${
                    active
                      ? 'border-antique-gold bg-antique-gold/15 shadow-gold-sm'
                      : 'border-white/10 bg-mystery-navy/70 hover:border-antique-gold/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-parchment">{mode.label}</span>
                    <span className="text-[11px] font-semibold text-antique-gold">{mode.multiplier}x</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-parchment-muted">{mode.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-antique-gold/35 bg-gradient-to-br from-mystery-card to-antique-gold/10 p-5 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-antique-gold-light">
              <Calendar className="h-4 w-4" /> Daily Mystery Challenge
            </div>
            <h2 className="mt-2 font-display text-xl font-bold text-parchment">{daily.room.name}</h2>
            <p className="mt-1 text-xs text-parchment-muted">
              Play today’s featured case ({daily.dateKey})—even if locked—for a{' '}
              <strong className="text-antique-gold-light">+350 pt bonus</strong> and the Daily Investigator badge.
            </p>
          </div>
          <Link
            to="/daily"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-antique-gold px-4 py-2.5 text-sm font-bold text-mystery-bg transition hover:bg-antique-gold-light"
          >
            <Sparkles className="h-4 w-4" />
            Play Daily Challenge
          </Link>
        </div>
      </div>

      {/* Room Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ROOMS.map((room) => (
          <RoomCard key={room.id} room={room} progress={progressMap[room.id]} />
        ))}
      </div>
    </div>
  );
}
