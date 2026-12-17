import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight, Clock, LayoutGrid, Lightbulb, RotateCcw, SearchCheck, Star, Trophy } from 'lucide-react';
import { formatDuration } from '../utils/scoring';

export default function CompletionModal({
  isOpen,
  room,
  result,
  nextRoom,
  onReplay,
  onNextLevel,
  onBackToLevels,
}) {
  useEffect(() => {
    if (!isOpen) return;
    try {
      confetti({
        particleCount: 85,
        spread: 70,
        origin: { y: 0.58 },
        colors: ['#d4a853', '#f1d38a', '#ede4d3', '#9e2a2b'],
      });
    } catch {
      // ignore confetti canvas issues in headless environments
    }
  }, [isOpen]);

  if (!isOpen || !result || !room) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-antique-gold/50 bg-mystery-navy shadow-noir"
      >
        <div className="border-b border-antique-gold/20 bg-gradient-to-b from-antique-gold/15 to-transparent px-6 py-6 text-center">
          <span className="inline-block rounded-full border border-antique-gold/40 bg-antique-gold/15 px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-antique-gold-light">
            {room.name.toUpperCase()}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-wider text-antique-gold">CASE SOLVED!</h2>

          {/* Star rating */}
          <div className="mt-4 flex items-center justify-center gap-2.5">
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`h-9 w-9 transition ${
                  n <= result.stars ? 'fill-antique-gold text-antique-gold drop-shadow' : 'text-parchment-muted/30'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="p-6">
          {/* Story clue */}
          <div className="rounded-xl border border-antique-gold/25 bg-mystery-card p-3.5 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-antique-gold">Clue Uncovered</p>
            <p className="mt-1 font-serif text-base italic text-parchment">{room.storyClue}</p>
          </div>

          {/* Stats Grid */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/10 bg-mystery-card p-3">
              <div className="flex items-center gap-2 text-xs text-parchment-muted">
                <Trophy className="h-4 w-4 text-antique-gold" /> Total Score
              </div>
              <p className="mt-1 font-display text-2xl font-bold text-antique-gold-light">
                {result.score.toLocaleString()}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-mystery-card p-3">
              <div className="flex items-center gap-2 text-xs text-parchment-muted">
                <Clock className="h-4 w-4 text-antique-gold" /> Completion Time
              </div>
              <p className="mt-1 font-display text-2xl font-bold text-parchment">
                {formatDuration(result.completionTime)}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-mystery-card p-3">
              <div className="flex items-center gap-2 text-xs text-parchment-muted">
                <SearchCheck className="h-4 w-4 text-emerald-400" /> Objects Found
              </div>
              <p className="mt-1 text-lg font-bold text-parchment">
                {room.objects.length} / {room.objects.length}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-mystery-card p-3">
              <div className="flex items-center gap-2 text-xs text-parchment-muted">
                <Lightbulb className="h-4 w-4 text-amber-300" /> Hints Used
              </div>
              <p className="mt-1 text-lg font-bold text-parchment">{result.hintsUsed}</p>
            </div>
          </div>

          {nextRoom && (
            <p className="mt-4 text-center text-xs font-medium text-emerald-300">
              Unlocked next chapter: <span className="font-bold text-parchment">{nextRoom.name}</span>
            </p>
          )}

          {/* Action buttons */}
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            {nextRoom && (
              <button
                type="button"
                onClick={onNextLevel}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-antique-gold px-4 py-3 text-sm font-bold text-mystery-bg transition hover:bg-antique-gold-light"
              >
                Next Level
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onReplay}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-antique-gold/40 bg-mystery-card px-4 py-3 text-sm font-semibold text-parchment transition hover:border-antique-gold"
            >
              <RotateCcw className="h-4 w-4 text-antique-gold" />
              Replay
            </button>
            <button
              type="button"
              onClick={onBackToLevels}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-parchment-muted transition hover:text-parchment"
            >
              <LayoutGrid className="h-4 w-4" />
              Levels
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
