import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  Eye,
  HelpCircle,
  KeyRound,
  Lightbulb,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import RoomCard from '../components/RoomCard';
import { getDailyChallengeRoom, ROOMS } from '../data/rooms';
import RoomScene from '../games/RoomScene';
import { useGameAuth } from '../hooks/useGameAuth';
import { formatDuration } from '../utils/scoring';

export default function HomePage({ onOpenAuth }) {
  const { isAuthenticated, profile, progressMap, summary, isSupabaseConfigured } = useGameAuth();
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const daily = getDailyChallengeRoom();

  return (
    <div className="relative overflow-hidden">
      {/* Animated ambient hero glow */}
      <div className="pointer-events-none absolute -top-28 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-antique-gold/10 blur-[130px]" />

      {/* HERO SECTION */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-antique-gold/40 bg-antique-gold/10 px-3.5 py-1.5 text-xs font-semibold tracking-[0.16em] text-antique-gold-light">
              <Sparkles className="h-3.5 w-3.5" />
              FIVE ILLUSTRATED CHAMBERS · 54 HIDDEN RELICS
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-[0.08em] text-parchment sm:text-5xl lg:text-6xl">
              THE MYSTERY <span className="text-antique-gold">ROOM</span>
            </h1>

            <p className="mt-4 font-serif text-xl italic text-antique-gold-light sm:text-2xl">
              Every room hides a secret. Can you find them all?
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-parchment-muted sm:text-base">
              Step inside the locked chambers of Blackwood Estate. Scan candlelit attics, dusty libraries, forgotten
              laboratories, and velvet parlors to uncover hidden evidence before the trail goes cold.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2.5 rounded-xl bg-antique-gold px-6 py-3.5 text-sm font-bold tracking-wide text-mystery-bg shadow-gold-glow transition hover:bg-antique-gold-light"
              >
                <Play className="h-4 w-4 fill-current" />
                Start Playing
              </Link>

              <button
                type="button"
                onClick={() => setShowHowToPlay((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl border border-antique-gold/40 bg-mystery-card px-5 py-3.5 text-sm font-semibold text-parchment transition hover:border-antique-gold hover:text-antique-gold-light"
              >
                <HelpCircle className="h-4 w-4 text-antique-gold" />
                How to Play
              </button>

              {!isAuthenticated && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('login')}
                    className="rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm font-semibold text-parchment transition hover:border-antique-gold/40"
                  >
                    {isSupabaseConfigured ? 'Login' : 'Guest Alias'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signup')}
                    className="rounded-xl border border-antique-gold/30 bg-antique-gold/10 px-4 py-3.5 text-sm font-semibold text-antique-gold-light transition hover:bg-antique-gold/20"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>

            {/* Quick Daily Banner */}
            <Link
              to="/daily"
              className="mt-6 flex items-center justify-between rounded-xl border border-antique-gold/25 bg-mystery-card/90 p-3.5 transition hover:border-antique-gold/60"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-antique-gold/30 bg-antique-gold/10 text-antique-gold">
                  <Calendar className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-antique-gold">
                    Today’s Daily Mystery Challenge (+350 Bonus)
                  </p>
                  <p className="text-sm font-medium text-parchment">{daily.room.name}</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-antique-gold-light">Investigate →</span>
            </Link>
          </motion.div>

          {/* Illustrated Room Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl border border-antique-gold/35 bg-mystery-card p-2 shadow-noir">
              <RoomScene room={ROOMS[0]} previewOnly />
              <div className="mt-2 flex items-center justify-between px-2 py-1.5 text-xs text-parchment-muted">
                <span className="flex items-center gap-1.5 font-medium text-antique-gold-light">
                  <Eye className="h-3.5 w-3.5" /> Live Illustrated Scene · {ROOMS[0].name}
                </span>
                <span>10 Hidden Relics</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Collapsible How to Play Panel */}
        {showHowToPlay && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 rounded-2xl border border-antique-gold/35 bg-mystery-card p-6 shadow-noir"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-display text-lg font-bold tracking-wider text-antique-gold">
                DETECTIVE BRIEFING — HOW TO PLAY
              </h2>
              <button
                type="button"
                onClick={() => setShowHowToPlay(false)}
                className="text-xs text-parchment-muted hover:text-parchment"
              >
                Hide
              </button>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-mystery-navy/70 p-4">
                <Compass className="h-5 w-5 text-antique-gold" />
                <h3 className="mt-2 text-sm font-bold text-parchment">1. Enter a Chamber</h3>
                <p className="mt-1 text-xs leading-relaxed text-parchment-muted">
                  Begin in The Forgotten Attic and unlock new chapters as you close each case.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-mystery-navy/70 p-4">
                <Eye className="h-5 w-5 text-antique-gold" />
                <h3 className="mt-2 text-sm font-bold text-parchment">2. Inspect Every Corner</h3>
                <p className="mt-1 text-xs leading-relaxed text-parchment-muted">
                  Search the illustrated room for the items listed in your OBJECTS TO FIND dossier.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-mystery-navy/70 p-4">
                <Lightbulb className="h-5 w-5 text-antique-gold" />
                <h3 className="mt-2 text-sm font-bold text-parchment">3. Use Hints Wisely</h3>
                <p className="mt-1 text-xs leading-relaxed text-parchment-muted">
                  Stuck on an item? Trigger a Hint beacon to highlight its region for a -100 pt penalty.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-mystery-navy/70 p-4">
                <Trophy className="h-5 w-5 text-antique-gold" />
                <h3 className="mt-2 text-sm font-bold text-parchment">4. Earn 3-Star Ranks</h3>
                <p className="mt-1 text-xs leading-relaxed text-parchment-muted">
                  Finish quickly with zero hints and minimal misclicks to earn 3 stars and top leaderboard spots.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </section>

      {/* PLAYER STATISTICS BAR */}
      <section className="border-y border-antique-gold/15 bg-mystery-navy/60 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-antique-gold">
                Active Detective Dossier
              </p>
              <h2 className="font-display text-xl font-bold text-parchment">
                {profile?.username || 'Guest Detective'}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-mystery-card px-4 py-2.5">
                <span className="flex items-center gap-1.5 text-[11px] text-parchment-muted">
                  <Trophy className="h-3.5 w-3.5 text-antique-gold" /> Total Score
                </span>
                <span className="mt-0.5 block font-display text-lg font-bold text-antique-gold-light">
                  {summary.totalScore.toLocaleString()}
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-mystery-card px-4 py-2.5">
                <span className="flex items-center gap-1.5 text-[11px] text-parchment-muted">
                  <KeyRound className="h-3.5 w-3.5 text-emerald-400" /> Rooms Solved
                </span>
                <span className="mt-0.5 block font-display text-lg font-bold text-parchment">
                  {summary.completedRooms} / {ROOMS.length}
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-mystery-card px-4 py-2.5">
                <span className="flex items-center gap-1.5 text-[11px] text-parchment-muted">
                  <Star className="h-3.5 w-3.5 text-antique-gold" /> Stars Earned
                </span>
                <span className="mt-0.5 block font-display text-lg font-bold text-parchment">
                  {summary.totalStars} / {summary.maxStars}
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-mystery-card px-4 py-2.5">
                <span className="flex items-center gap-1.5 text-[11px] text-parchment-muted">
                  <Clock className="h-3.5 w-3.5 text-sky-300" /> Best Time
                </span>
                <span className="mt-0.5 block font-display text-lg font-bold text-parchment">
                  {summary.fastestTime ? formatDuration(summary.fastestTime) : '—'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT THE GAME */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 rounded-2xl border border-antique-gold/25 bg-mystery-card/85 p-6 sm:p-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-antique-gold">About The Game</span>
            <h2 className="mt-2 font-display text-2xl font-bold text-parchment sm:text-3xl">
              An Atmospheric Detective Investigation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
              Built for sharp eyes and curious minds, <strong className="text-parchment">THE MYSTERY ROOM</strong>{' '}
              blends hand-crafted interactive vector environments with classic mystery storytelling. Every chamber is
              packed with period props, decoy silhouettes, and authentic hidden objects—with responsive hitboxes that
              stay razor-accurate across desktop monitors, tablets, and mobile screens.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-3 rounded-xl border border-white/10 bg-mystery-navy/75 p-5 text-xs text-parchment-muted">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 shrink-0 text-antique-gold" />
              <span>5 interconnected rooms & progressive unlocks</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Award className="h-4 w-4 shrink-0 text-antique-gold" />
              <span>7 unlockable detective achievement badges</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-antique-gold" />
              <span>Works offline in Guest Mode or synced via Supabase</span>
            </div>
          </div>
        </div>
      </section>

      {/* AVAILABLE ROOM PREVIEWS */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-antique-gold">Case Chambers</span>
            <h2 className="mt-1 font-display text-2xl font-bold text-parchment sm:text-3xl">Available Room Previews</h2>
          </div>
          <Link
            to="/rooms"
            className="text-sm font-semibold text-antique-gold hover:text-antique-gold-light transition"
          >
            Open Full Room Selection →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ROOMS.map((room) => (
            <RoomCard key={room.id} room={room} progress={progressMap[room.id]} />
          ))}
        </div>
      </section>
    </div>
  );
}
