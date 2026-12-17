import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, KeyRound, Lock, Pause, Play, RotateCcw, Trophy, Volume2, VolumeX } from 'lucide-react';
import CompletionModal from '../components/CompletionModal';
import ObjectList from '../components/ObjectList';
import { getDailyChallengeRoom, ROOM_MAP, ROOMS } from '../data/rooms';
import RoomScene from '../games/RoomScene';
import { useGameAuth } from '../hooks/useGameAuth';
import { clearActiveRoomSession, loadActiveRoomSession, saveActiveRoomSession } from '../services/gameService';
import { audioEngine } from '../utils/audioEngine';
import { calculateLevelScore, calculateLiveScore, DIFFICULTY_MODES, formatDuration } from '../utils/scoring';

export default function GamePage({ isDaily = false }) {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { progressMap, difficultyMode, sfxEnabled, setSfxEnabled, recordCompletion } = useGameAuth();

  const daily = useMemo(() => getDailyChallengeRoom(), []);
  const room = isDaily ? daily.room : ROOM_MAP[roomId];

  const isUnlocked = useMemo(() => {
    if (!room) return false;
    if (isDaily || room.orderNumber === 1) return true;
    return Boolean(progressMap[room.id]?.is_unlocked);
  }, [isDaily, progressMap, room]);

  const maxHints = (DIFFICULTY_MODES[difficultyMode] || DIFFICULTY_MODES.detective).maxHints;
  const sessionKey = isDaily ? `daily-${room?.id}` : room?.id;

  const [foundIds, setFoundIds] = useState(() => new Set());
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [misclicks, setMisclicks] = useState(0);
  const [hintedId, setHintedId] = useState(null);
  const [activeHintClue, setActiveHintClue] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [completionResult, setCompletionResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Restore saved active session when entering a room
  useEffect(() => {
    if (!room || !isUnlocked) return;
    const saved = loadActiveRoomSession(sessionKey);
    if (saved && Array.isArray(saved.foundIds) && saved.foundIds.length < room.objects.length) {
      setFoundIds(new Set(saved.foundIds));
      setElapsedSeconds(saved.elapsedSeconds || 0);
      setHintsUsed(saved.hintsUsed || 0);
      setMisclicks(saved.misclicks || 0);
    } else {
      setFoundIds(new Set());
      setElapsedSeconds(0);
      setHintsUsed(0);
      setMisclicks(0);
    }
    setHintedId(null);
    setActiveHintClue('');
    setIsPaused(false);
    setIsCompleted(false);
    setCompletionResult(null);
  }, [room, isUnlocked, sessionKey]);

  // Game timer
  useEffect(() => {
    if (!room || !isUnlocked || isPaused || isCompleted) return undefined;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [room, isUnlocked, isPaused, isCompleted]);

  // Auto-save active session every state change
  useEffect(() => {
    if (!room || !isUnlocked || isCompleted) return;
    saveActiveRoomSession(sessionKey, {
      foundIds: Array.from(foundIds),
      elapsedSeconds,
      hintsUsed,
      misclicks,
      difficultyMode,
    });
  }, [room, isUnlocked, isCompleted, sessionKey, foundIds, elapsedSeconds, hintsUsed, misclicks, difficultyMode]);

  if (!room) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-antique-gold">Chamber Not Found</h1>
        <p className="mt-2 text-sm text-parchment-muted">That room dossier does not exist in Blackwood Estate.</p>
        <Link
          to="/rooms"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-antique-gold px-5 py-2.5 text-sm font-bold text-mystery-bg"
        >
          Return to Chambers
        </Link>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-antique-gold/30 bg-mystery-card text-antique-gold">
          <Lock className="h-7 w-7" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-parchment">Room Locked</h1>
        <p className="mt-2 text-sm text-parchment-muted">
          Complete <strong className="text-parchment">Room {room.orderNumber - 1}</strong> first to obtain the key to{' '}
          {room.name}.
        </p>
        <Link
          to="/rooms"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-antique-gold px-5 py-2.5 text-sm font-bold text-mystery-bg"
        >
          Back to Room Selection
        </Link>
      </div>
    );
  }

  const liveScore = calculateLiveScore({
    foundCount: foundIds.size,
    hintsUsed,
    misclicks,
    difficultyMode,
  });

  const handleFindObject = async (obj) => {
    if (isPaused || isCompleted || submitting || foundIds.has(obj.id)) return;

    audioEngine.playFound();
    const nextFound = new Set(foundIds);
    nextFound.add(obj.id);
    setFoundIds(nextFound);

    if (hintedId === obj.id) {
      setHintedId(null);
      setActiveHintClue('');
    }

    if (nextFound.size === room.objects.length) {
      setIsCompleted(true);
      setSubmitting(true);
      audioEngine.playVictory();
      const finalTime = Math.max(5, elapsedSeconds);
      try {
        clearActiveRoomSession(sessionKey);
        const serverOrLocalResult = await recordCompletion({
          roomId: room.id,
          completionTime: finalTime,
          hintsUsed,
          objectsFound: nextFound.size,
          misclicks,
          difficultyMode,
          isDaily,
          dailyDateKey: isDaily ? daily.dateKey : null,
        });
        setCompletionResult(serverOrLocalResult);
      } catch (err) {
        console.error('Completion save failed, using local fallback:', err);
        const fallback = calculateLevelScore({
          totalObjects: room.objects.length,
          targetTimeSeconds: room.targetTimeSeconds,
          completionTime: finalTime,
          hintsUsed,
          misclicks,
          difficultyMode,
          isDaily,
        });
        setCompletionResult({
          score: fallback.score,
          stars: fallback.stars,
          completionTime: finalTime,
          hintsUsed,
        });
      } finally {
        setSubmitting(false);
      }
    }
  };

  const handleMisclick = () => {
    if (isPaused || isCompleted) return;
    audioEngine.playMiss();
    setMisclicks((m) => m + 1);
  };

  const handleUseHint = () => {
    if (isPaused || isCompleted || hintsUsed >= maxHints) return;
    const remaining = room.objects.filter((o) => !foundIds.has(o.id));
    if (remaining.length === 0) return;

    const target = remaining.find((o) => o.id !== hintedId) || remaining[0];
    audioEngine.playHint();
    setHintsUsed((h) => h + 1);
    setHintedId(target.id);
    setActiveHintClue(target.hintClue);
  };

  const handleRestart = () => {
    clearActiveRoomSession(sessionKey);
    setFoundIds(new Set());
    setElapsedSeconds(0);
    setHintsUsed(0);
    setMisclicks(0);
    setHintedId(null);
    setActiveHintClue('');
    setIsPaused(false);
    setIsCompleted(false);
    setCompletionResult(null);
  };

  const nextRoom = ROOMS.find((r) => r.orderNumber === room.orderNumber + 1) || null;

  return (
    <div className="mx-auto max-w-[1400px] px-3 py-4 sm:px-6 sm:py-6">
      {/* TOP HUD BAR */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-antique-gold/25 bg-mystery-card px-4 py-3 shadow-noir">
        <div className="flex items-center gap-3">
          <Link
            to="/rooms"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-mystery-navy text-parchment-muted transition hover:border-antique-gold/40 hover:text-antique-gold"
            title="Back to Levels"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <KeyRound className="h-3.5 w-3.5 text-antique-gold" />
              <span className="font-display text-sm font-bold text-parchment sm:text-base">{room.name}</span>
              {isDaily && (
                <span className="rounded-full bg-antique-gold/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-antique-gold-light">
                  Daily
                </span>
              )}
            </div>
            <p className="text-[11px] text-parchment-muted">
              {room.difficulty} · Mode: {(DIFFICULTY_MODES[difficultyMode] || DIFFICULTY_MODES.detective).label}
            </p>
          </div>
        </div>

        {/* Timer, Score & Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-mystery-navy px-3 py-1.5 text-xs font-semibold text-parchment">
            <Clock className="h-3.5 w-3.5 text-antique-gold" />
            <span className="font-mono">{formatDuration(elapsedSeconds)}</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg border border-antique-gold/30 bg-antique-gold/10 px-3 py-1.5 text-xs font-bold text-antique-gold-light">
            <Trophy className="h-3.5 w-3.5 text-antique-gold" />
            <span>{liveScore.toLocaleString()} pts</span>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            disabled={isCompleted}
            className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-mystery-navy px-3 py-1.5 text-xs font-semibold text-parchment transition hover:border-antique-gold/40 disabled:opacity-50"
          >
            {isPaused ? <Play className="h-3.5 w-3.5 text-antique-gold" /> : <Pause className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{isPaused ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-mystery-navy px-3 py-1.5 text-xs font-semibold text-parchment-muted transition hover:border-antique-gold/40 hover:text-parchment"
            title="Restart level"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Restart</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const next = !sfxEnabled;
              setSfxEnabled(next);
              audioEngine.setSfxEnabled(next);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-mystery-navy text-parchment-muted hover:text-antique-gold"
            title={sfxEnabled ? 'Mute SFX' : 'Enable SFX'}
          >
            {sfxEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* MAIN GAMEPLAY GRID: Room illustration first on mobile, side panel on desktop */}
      <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
        <div className="order-1 lg:col-span-9">
          <RoomScene
            room={room}
            foundIds={foundIds}
            hintedId={hintedId}
            difficultyMode={difficultyMode}
            isPaused={isPaused}
            onFindObject={handleFindObject}
            onMisclick={handleMisclick}
          />
        </div>

        <div className="order-2 lg:col-span-3">
          <ObjectList
            objects={room.objects}
            foundIds={foundIds}
            hintedId={hintedId}
            activeHintClue={activeHintClue}
            hintsRemaining={Math.max(0, maxHints - hintsUsed)}
            maxHints={maxHints}
            onUseHint={handleUseHint}
          />
        </div>
      </div>

      {/* LEVEL COMPLETION MODAL */}
      <CompletionModal
        isOpen={Boolean(isCompleted && completionResult)}
        room={room}
        result={completionResult}
        nextRoom={isDaily ? null : nextRoom}
        onReplay={handleRestart}
        onNextLevel={() => nextRoom && navigate(`/play/${nextRoom.id}`)}
        onBackToLevels={() => navigate('/rooms')}
      />
    </div>
  );
}
