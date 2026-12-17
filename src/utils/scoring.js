export const DIFFICULTY_MODES = {
  casual: {
    id: 'casual',
    label: 'Casual',
    description: '4 hints available, gentle pacing, 1.0x score multiplier.',
    maxHints: 4,
    multiplier: 1.0,
    vignetteOpacity: 0.15,
  },
  detective: {
    id: 'detective',
    label: 'Detective',
    description: '3 hints available, balanced investigation, 1.25x score multiplier.',
    maxHints: 3,
    multiplier: 1.25,
    vignetteOpacity: 0.28,
  },
  master: {
    id: 'master',
    label: 'Master Sleuth',
    description: '2 hints available, atmospheric shadows, 1.5x score multiplier.',
    maxHints: 2,
    multiplier: 1.5,
    vignetteOpacity: 0.45,
  },
};

export const HINT_SCORE_PENALTY = 100;
export const POINTS_PER_OBJECT = 150;

/**
 * Computes authoritative match score & star rating matching the PostgreSQL RPC formula.
 */
export function calculateLevelScore({
  totalObjects,
  targetTimeSeconds = 180,
  completionTime,
  hintsUsed = 0,
  misclicks = 0,
  difficultyMode = 'detective',
  isDaily = false,
}) {
  const mode = DIFFICULTY_MODES[difficultyMode] || DIFFICULTY_MODES.detective;
  const objectPoints = totalObjects * POINTS_PER_OBJECT;
  const timeBonus = Math.max(0, (targetTimeSeconds - completionTime) * 6);
  const hintPenalty = hintsUsed * HINT_SCORE_PENALTY;
  const misclickPenalty = Math.min(300, misclicks * 15);
  const dailyBonus = isDaily ? 350 : 0;

  const rawScore = (objectPoints + timeBonus - hintPenalty - misclickPenalty) * mode.multiplier + dailyBonus;
  const finalScore = Math.max(250, Math.round(rawScore));

  let stars = 1;
  if (hintsUsed === 0 && completionTime <= targetTimeSeconds) {
    stars = 3;
  } else if (hintsUsed <= 1 && completionTime <= targetTimeSeconds + 90) {
    stars = 2;
  }

  return {
    score: finalScore,
    stars,
    breakdown: {
      objectPoints,
      timeBonus,
      hintPenalty,
      misclickPenalty,
      dailyBonus,
      multiplier: mode.multiplier,
    },
  };
}

/**
 * Computes live running score during active gameplay.
 */
export function calculateLiveScore({ foundCount, hintsUsed, misclicks, difficultyMode = 'detective' }) {
  const mode = DIFFICULTY_MODES[difficultyMode] || DIFFICULTY_MODES.detective;
  const raw = foundCount * POINTS_PER_OBJECT - hintsUsed * HINT_SCORE_PENALTY - Math.min(300, misclicks * 15);
  return Math.max(0, Math.round(raw * mode.multiplier));
}

export function formatDuration(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
