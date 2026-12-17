import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Lock, Play, RotateCcw, Star, Trophy } from 'lucide-react';
import RoomScene from '../games/RoomScene';
import { loadActiveRoomSession } from '../services/gameService';
import { formatDuration } from '../utils/scoring';

export default function RoomCard({ room, progress }) {
  const isUnlocked = progress?.is_unlocked || room.orderNumber === 1;
  const isCompleted = Boolean(progress?.is_completed);
  const stars = progress?.best_stars || 0;
  const savedSession = isUnlocked ? loadActiveRoomSession(room.id) : null;
  const hasResume = Boolean(savedSession && Array.isArray(savedSession.foundIds) && savedSession.foundIds.length > 0);

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border transition duration-300 ${
        isUnlocked
          ? 'border-antique-gold/30 bg-mystery-card hover:border-antique-gold/60 hover:shadow-gold-glow'
          : 'border-white/10 bg-mystery-card/60 opacity-80'
      }`}
    >
      {/* Illustrated Room Preview */}
      <div className="relative overflow-hidden border-b border-white/10 bg-mystery-bg">
        <div className={`transition duration-500 ${isUnlocked ? 'group-hover:scale-[1.03]' : 'grayscale-[65%] brightness-50'}`}>
          <RoomScene room={room} previewOnly />
        </div>

        {/* Top badges */}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full border border-antique-gold/40 bg-mystery-bg/85 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-antique-gold-light backdrop-blur-sm">
            ROOM {room.orderNumber}
          </span>
          <span className="rounded-full border border-white/15 bg-mystery-bg/85 px-2.5 py-0.5 text-[11px] text-parchment-muted backdrop-blur-sm">
            {room.difficulty}
          </span>
        </div>

        {/* Stars */}
        {isCompleted && (
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full border border-antique-gold/40 bg-mystery-bg/85 px-2.5 py-1 backdrop-blur-sm">
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`h-3.5 w-3.5 ${n <= stars ? 'fill-antique-gold text-antique-gold' : 'text-parchment-muted/40'}`}
              />
            ))}
          </div>
        )}

        {/* Lock Overlay */}
        {!isUnlocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-mystery-bg/60 backdrop-blur-[2px]">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-mystery-navy/90 text-parchment-muted">
              <Lock className="h-5 w-5" />
            </div>
            <p className="mt-2 text-xs font-semibold tracking-wider text-parchment-muted">
              Complete Room {room.orderNumber - 1} to Unlock
            </p>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-antique-gold/80">{room.subtitle}</p>
        <h3 className="mt-1 font-display text-xl font-bold text-parchment">{room.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-parchment-muted">{room.description}</p>

        {/* Stats row */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-mystery-navy/70 p-2.5 text-center text-xs">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-parchment-muted">Objects</span>
            <span className="font-semibold text-parchment">{room.objects.length}</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-parchment-muted">Best Score</span>
            <span className="flex items-center justify-center gap-1 font-semibold text-antique-gold-light">
              <Trophy className="h-3 w-3" />
              {progress?.best_score ? progress.best_score.toLocaleString() : '—'}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-parchment-muted">Best Time</span>
            <span className="flex items-center justify-center gap-1 font-semibold text-parchment">
              <Clock className="h-3 w-3 text-antique-gold" />
              {progress?.best_time ? formatDuration(progress.best_time) : '—'}
            </span>
          </div>
        </div>

        {/* Action CTA */}
        <div className="mt-4">
          {isUnlocked ? (
            <Link
              to={`/play/${room.id}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-antique-gold px-4 py-2.5 text-sm font-bold text-mystery-bg transition hover:bg-antique-gold-light shadow-gold-sm"
            >
              {hasResume ? (
                <>
                  <RotateCcw className="h-4 w-4" />
                  Resume ({savedSession.foundIds.length}/{room.objects.length})
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  {isCompleted ? 'Replay Room' : 'Enter Room'}
                </>
              )}
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-parchment-muted"
            >
              <Lock className="h-4 w-4" />
              Locked
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
