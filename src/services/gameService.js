import { ROOMS, ROOM_MAP } from '../data/rooms';
import { calculateLevelScore } from '../utils/scoring';
import { isSupabaseConfigured, supabase } from './supabaseClient';

const GUEST_STORAGE_KEY = 'mystery_room_guest_state_v1';
const SESSION_SAVE_KEY = 'mystery_room_active_saves_v1';

function createInitialGuestState() {
  const progress = {};
  ROOMS.forEach((room, idx) => {
    progress[room.id] = {
      room_id: room.id,
      is_unlocked: idx === 0,
      is_completed: false,
      best_score: 0,
      best_time: null,
      best_stars: 0,
      updated_at: new Date().toISOString(),
    };
  });

  return {
    username: 'Guest Detective',
    created_at: new Date().toISOString(),
    progress,
    history: [],
    achievements: [],
    dailyCompletedDates: [],
  };
}

export function loadGuestState() {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) {
      const fresh = createInitialGuestState();
      localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed = JSON.parse(raw);
    const fresh = createInitialGuestState();
    // Merge any newly added rooms cleanly
    return {
      ...fresh,
      ...parsed,
      progress: {
        ...fresh.progress,
        ...(parsed.progress || {}),
      },
      history: Array.isArray(parsed.history) ? parsed.history : [],
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
      dailyCompletedDates: Array.isArray(parsed.dailyCompletedDates) ? parsed.dailyCompletedDates : [],
    };
  } catch {
    return createInitialGuestState();
  }
}

export function saveGuestState(state) {
  try {
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function updateGuestUsername(username) {
  const clean = username.trim().slice(0, 32) || 'Guest Detective';
  const state = loadGuestState();
  state.username = clean;
  saveGuestState(state);
  return state;
}

export function resetGuestProgress() {
  const fresh = createInitialGuestState();
  saveGuestState(fresh);
  clearAllActiveSessions();
  return fresh;
}

// =============================================================================
// IN-PROGRESS ROOM SAVE / RESUME (Works for both Guest & Authenticated)
// =============================================================================

export function saveActiveRoomSession(roomId, payload) {
  try {
    const raw = localStorage.getItem(SESSION_SAVE_KEY);
    const map = raw ? JSON.parse(raw) : {};
    map[roomId] = {
      ...payload,
      savedAt: Date.now(),
    };
    localStorage.setItem(SESSION_SAVE_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function loadActiveRoomSession(roomId) {
  try {
    const raw = localStorage.getItem(SESSION_SAVE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw);
    return map[roomId] || null;
  } catch {
    return null;
  }
}

export function clearActiveRoomSession(roomId) {
  try {
    const raw = localStorage.getItem(SESSION_SAVE_KEY);
    if (!raw) return;
    const map = JSON.parse(raw);
    delete map[roomId];
    localStorage.setItem(SESSION_SAVE_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function clearAllActiveSessions() {
  try {
    localStorage.removeItem(SESSION_SAVE_KEY);
  } catch {
    // ignore
  }
}

// =============================================================================
// SUPABASE + GUEST UNIFIED DATA SERVICE
// =============================================================================

export async function fetchPlayerData(user) {
  if (!user || !isSupabaseConfigured || !supabase) {
    const guest = loadGuestState();
    return {
      mode: 'guest',
      profile: {
        id: 'guest',
        username: guest.username,
        created_at: guest.created_at,
      },
      progressMap: guest.progress,
      history: guest.history,
      achievements: guest.achievements,
    };
  }

  // Ensure profile and progress rows exist on Supabase
  const metaName = user.user_metadata?.username || user.email?.split('@')[0] || 'Detective';
  await supabase.rpc('ensure_player_initialized', { p_username: metaName });

  const [profileRes, progressRes, historyRes, achRes] = await Promise.all([
    supabase.from('profiles').select('id, username, created_at').eq('id', user.id).single(),
    supabase.from('player_progress').select('*').eq('user_id', user.id),
    supabase
      .from('game_results')
      .select('*')
      .eq('user_id', user.id)
      .order('completed_at', { ascending: false })
      .limit(30),
    supabase.from('player_achievements').select('achievement_id, unlocked_at').eq('user_id', user.id),
  ]);

  const progressMap = {};
  ROOMS.forEach((room, idx) => {
    progressMap[room.id] = {
      room_id: room.id,
      is_unlocked: idx === 0,
      is_completed: false,
      best_score: 0,
      best_time: null,
      best_stars: 0,
    };
  });

  if (progressRes.data) {
    progressRes.data.forEach((row) => {
      progressMap[row.room_id] = row;
    });
  }

  return {
    mode: 'supabase',
    profile: profileRes.data || { id: user.id, username: metaName, created_at: user.created_at },
    progressMap,
    history: historyRes.data || [],
    achievements: (achRes.data || []).map((a) => a.achievement_id),
  };
}

function evaluateLocalAchievements(state, { hintsUsed, misclicks, completionTime, stars, isDaily }) {
  const earned = new Set(state.achievements || []);
  earned.add('first-case');
  if (hintsUsed === 0) earned.add('no-hints');
  if (misclicks === 0) earned.add('eagle-eye');
  if (completionTime <= 75) earned.add('speed-sleuth');
  if (stars === 3) earned.add('three-star');
  if (isDaily) earned.add('daily-investigator');

  const completedAll = ROOMS.every((r) => state.progress[r.id]?.is_completed);
  if (completedAll) earned.add('master-of-manor');

  return Array.from(earned);
}

export async function submitLevelCompletion({
  user,
  roomId,
  completionTime,
  hintsUsed,
  objectsFound,
  misclicks,
  difficultyMode,
  isDaily = false,
  dailyDateKey = null,
}) {
  const room = ROOM_MAP[roomId];
  if (!room) throw new Error('Unknown room');

  clearActiveRoomSession(roomId);

  if (user && isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.rpc('submit_game_result', {
      p_room_id: roomId,
      p_completion_time: Math.max(5, Math.round(completionTime)),
      p_hints_used: hintsUsed,
      p_objects_found: objectsFound,
      p_misclicks: misclicks,
      p_difficulty_mode: difficultyMode,
      p_is_daily: isDaily,
    });

    if (error) {
      throw error;
    }

    return {
      score: data.score,
      stars: data.stars,
      completionTime: data.completion_time,
      hintsUsed: data.hints_used,
      unlockedNextRoom: data.unlocked_next_room,
    };
  }

  // Guest Mode local calculation & persistence
  const result = calculateLevelScore({
    totalObjects: room.objects.length,
    targetTimeSeconds: room.targetTimeSeconds,
    completionTime: Math.max(5, Math.round(completionTime)),
    hintsUsed,
    misclicks,
    difficultyMode,
    isDaily,
  });

  const state = loadGuestState();
  const prev = state.progress[roomId] || {
    room_id: roomId,
    is_unlocked: true,
    is_completed: false,
    best_score: 0,
    best_time: null,
    best_stars: 0,
  };

  state.progress[roomId] = {
    ...prev,
    is_unlocked: true,
    is_completed: true,
    best_score: Math.max(prev.best_score || 0, result.score),
    best_time:
      prev.best_time === null || prev.best_time === undefined
        ? Math.round(completionTime)
        : Math.min(prev.best_time, Math.round(completionTime)),
    best_stars: Math.max(prev.best_stars || 0, result.stars),
    updated_at: new Date().toISOString(),
  };

  const nextRoom = ROOMS.find((r) => r.orderNumber === room.orderNumber + 1);
  if (nextRoom && state.progress[nextRoom.id]) {
    state.progress[nextRoom.id] = {
      ...state.progress[nextRoom.id],
      is_unlocked: true,
    };
  }

  state.history = [
    {
      id: `local-${Date.now()}`,
      room_id: roomId,
      score: result.score,
      completion_time: Math.round(completionTime),
      hints_used: hintsUsed,
      difficulty_mode: difficultyMode,
      stars: result.stars,
      is_daily: isDaily,
      completed_at: new Date().toISOString(),
    },
    ...(state.history || []),
  ].slice(0, 40);

  if (isDaily && dailyDateKey && !state.dailyCompletedDates.includes(dailyDateKey)) {
    state.dailyCompletedDates.push(dailyDateKey);
  }

  state.achievements = evaluateLocalAchievements(state, {
    hintsUsed,
    misclicks,
    completionTime,
    stars: result.stars,
    isDaily,
  });

  saveGuestState(state);

  return {
    score: result.score,
    stars: result.stars,
    completionTime: Math.round(completionTime),
    hintsUsed,
    unlockedNextRoom: nextRoom?.id || null,
  };
}

export async function fetchGlobalLeaderboard() {
  if (!isSupabaseConfigured || !supabase) {
    return {
      isGlobal: false,
      entries: [],
    };
  }

  const { data, error } = await supabase.rpc('get_global_leaderboard', { p_limit: 25 });
  if (error) {
    throw error;
  }

  return {
    isGlobal: true,
    entries: data || [],
  };
}

export function computePlayerSummary(progressMap, history = []) {
  const values = Object.values(progressMap || {});
  const totalScore = values.reduce((acc, item) => acc + (item.best_score || 0), 0);
  const completedRooms = values.filter((item) => item.is_completed).length;
  const unlockedRooms = values.filter((item) => item.is_unlocked).length;
  const totalStars = values.reduce((acc, item) => acc + (item.best_stars || 0), 0);
  const bestTimes = values
    .map((item) => item.best_time)
    .filter((t) => typeof t === 'number' && t > 0);
  const fastestTime = bestTimes.length ? Math.min(...bestTimes) : null;

  return {
    totalScore,
    completedRooms,
    unlockedRooms,
    totalStars,
    maxStars: ROOMS.length * 3,
    fastestTime,
    totalGamesPlayed: history.length,
  };
}
