-- =============================================================================
-- THE MYSTERY ROOM — Supabase PostgreSQL Schema, RLS Policies & RPC Functions
-- Run this entire script in your Supabase Project -> SQL Editor.
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. ROOMS TABLE
CREATE TABLE IF NOT EXISTS public.rooms (
  id TEXT PRIMARY KEY,
  room_name TEXT NOT NULL,
  description TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  total_objects INTEGER NOT NULL CHECK (total_objects > 0),
  order_number INTEGER NOT NULL UNIQUE CHECK (order_number > 0),
  base_points INTEGER NOT NULL DEFAULT 1500,
  target_time_seconds INTEGER NOT NULL DEFAULT 180
);

-- Seed the 5 mystery rooms
INSERT INTO public.rooms (id, room_name, description, difficulty, total_objects, order_number, base_points, target_time_seconds)
VALUES
  ('forgotten-attic', 'The Forgotten Attic', 'Moonlit rafters, steamer trunks, and dusty heirlooms conceal the first clue to the estate mystery.', 'Apprentice', 10, 1, 1500, 180),
  ('haunted-library', 'The Haunted Library', 'Towering mahogany bookshelves, banker lamps, and antique correspondence hide secrets between the pages.', 'Investigator', 10, 2, 1750, 180),
  ('abandoned-laboratory', 'The Abandoned Laboratory', 'Bubbling glassware, specimen jars, and vintage terminals guard forgotten research.', 'Forensic', 11, 3, 2000, 200),
  ('detective-office', 'The Detective''s Office', 'Venetian shadows, corkboard evidence, and locked cabinets conceal the missing case file.', 'Inspector', 11, 4, 2250, 200),
  ('secret-mansion', 'The Secret Mansion', 'Gilded portraits, crystal chandeliers, and velvet parlors hide priceless heirlooms and the final truth.', 'Master Sleuth', 12, 5, 2500, 220)
ON CONFLICT (id) DO UPDATE SET
  room_name = EXCLUDED.room_name,
  description = EXCLUDED.description,
  difficulty = EXCLUDED.difficulty,
  total_objects = EXCLUDED.total_objects,
  order_number = EXCLUDED.order_number,
  base_points = EXCLUDED.base_points,
  target_time_seconds = EXCLUDED.target_time_seconds;

-- 2. PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT NOT NULL UNIQUE CHECK (char_length(username) BETWEEN 2 AND 32),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. PLAYER PROGRESS TABLE
CREATE TABLE IF NOT EXISTS public.player_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  room_id TEXT NOT NULL REFERENCES public.rooms(id) ON DELETE CASCADE,
  is_unlocked BOOLEAN NOT NULL DEFAULT FALSE,
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  best_score INTEGER NOT NULL DEFAULT 0 CHECK (best_score >= 0),
  best_time INTEGER CHECK (best_time IS NULL OR best_time >= 1),
  best_stars INTEGER NOT NULL DEFAULT 0 CHECK (best_stars BETWEEN 0 AND 3),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, room_id)
);

-- 4. GAME RESULTS TABLE
CREATE TABLE IF NOT EXISTS public.game_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  room_id TEXT NOT NULL REFERENCES public.rooms(id) ON DELETE CASCADE,
  score INTEGER NOT NULL CHECK (score >= 0),
  completion_time INTEGER NOT NULL CHECK (completion_time >= 1),
  hints_used INTEGER NOT NULL DEFAULT 0 CHECK (hints_used >= 0),
  difficulty_mode TEXT NOT NULL DEFAULT 'detective',
  stars INTEGER NOT NULL DEFAULT 1 CHECK (stars BETWEEN 1 AND 3),
  is_daily BOOLEAN NOT NULL DEFAULT FALSE,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. PLAYER ACHIEVEMENTS TABLE
CREATE TABLE IF NOT EXISTS public.player_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  achievement_id TEXT NOT NULL,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, achievement_id)
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_player_progress_user ON public.player_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_game_results_user ON public.game_results(user_id, completed_at DESC);
CREATE INDEX IF NOT EXISTS idx_game_results_room ON public.game_results(room_id, score DESC);
CREATE INDEX IF NOT EXISTS idx_player_achievements_user ON public.player_achievements(user_id);

-- ROW LEVEL SECURITY (RLS)
ALTER TABLE public.rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.player_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.player_achievements ENABLE ROW LEVEL SECURITY;

-- Rooms: readable by everyone
DROP POLICY IF EXISTS "Rooms are publicly readable" ON public.rooms;
CREATE POLICY "Rooms are publicly readable"
  ON public.rooms FOR SELECT
  USING (true);

-- Profiles: public read (non-sensitive fields only), owner insert/update
DROP POLICY IF EXISTS "Profiles are publicly viewable" ON public.profiles;
CREATE POLICY "Profiles are publicly viewable"
  ON public.profiles FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Player Progress: users can read their own progress; writes go through validated RPCs
DROP POLICY IF EXISTS "Users can view own progress" ON public.player_progress;
CREATE POLICY "Users can view own progress"
  ON public.player_progress FOR SELECT
  USING (auth.uid() = user_id);

-- Game Results: users can read their own results; inserts go through validated RPC
DROP POLICY IF EXISTS "Users can view own game results" ON public.game_results;
CREATE POLICY "Users can view own game results"
  ON public.game_results FOR SELECT
  USING (auth.uid() = user_id);

-- Achievements: users can view their own achievements; grants go through validated RPC
DROP POLICY IF EXISTS "Users can view own achievements" ON public.player_achievements;
CREATE POLICY "Users can view own achievements"
  ON public.player_achievements FOR SELECT
  USING (auth.uid() = user_id);

-- =============================================================================
-- HELPER & VALIDATION FUNCTIONS (SECURITY DEFINER)
-- =============================================================================

-- Initialize profile & unlock Room 1 when a new user registers
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_username TEXT;
BEGIN
  v_username := COALESCE(
    NULLIF(trim(NEW.raw_user_meta_data ->> 'username'), ''),
    'Detective_' || substr(NEW.id::TEXT, 1, 6)
  );

  INSERT INTO public.profiles (id, username)
  VALUES (NEW.id, v_username)
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.player_progress (user_id, room_id, is_unlocked, is_completed, best_score, best_stars)
  SELECT
    NEW.id,
    r.id,
    (r.order_number = 1),
    FALSE,
    0,
    0
  FROM public.rooms r
  ON CONFLICT (user_id, room_id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Ensure an authenticated user has initialized progress rows (callable from client on login)
CREATE OR REPLACE FUNCTION public.ensure_player_initialized(p_username TEXT DEFAULT NULL)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_name TEXT;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  v_name := COALESCE(
    NULLIF(trim(p_username), ''),
    'Detective_' || substr(v_uid::TEXT, 1, 6)
  );

  INSERT INTO public.profiles (id, username)
  VALUES (v_uid, v_name)
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.player_progress (user_id, room_id, is_unlocked, is_completed, best_score, best_stars)
  SELECT
    v_uid,
    r.id,
    (r.order_number = 1),
    FALSE,
    0,
    0
  FROM public.rooms r
  ON CONFLICT (user_id, room_id) DO NOTHING;
END;
$$;

-- Server-validated score calculation & level unlock RPC
CREATE OR REPLACE FUNCTION public.submit_game_result(
  p_room_id TEXT,
  p_completion_time INTEGER,
  p_hints_used INTEGER,
  p_objects_found INTEGER,
  p_misclicks INTEGER DEFAULT 0,
  p_difficulty_mode TEXT DEFAULT 'detective',
  p_is_daily BOOLEAN DEFAULT FALSE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_room RECORD;
  v_progress RECORD;
  v_next_room RECORD;
  v_multiplier NUMERIC;
  v_object_points INTEGER;
  v_time_bonus INTEGER;
  v_hint_penalty INTEGER;
  v_misclick_penalty INTEGER;
  v_daily_bonus INTEGER;
  v_final_score INTEGER;
  v_stars INTEGER;
  v_completed_count INTEGER;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  SELECT * INTO v_room FROM public.rooms WHERE id = p_room_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invalid room_id';
  END IF;

  -- Validate gameplay invariants so forged browser payloads cannot submit bogus completions
  IF p_objects_found <> v_room.total_objects THEN
    RAISE EXCEPTION 'All objects must be found to complete the room';
  END IF;

  IF p_completion_time < 5 OR p_completion_time > 3600 THEN
    RAISE EXCEPTION 'Invalid completion time';
  END IF;

  IF p_hints_used < 0 OR p_hints_used > 5 THEN
    RAISE EXCEPTION 'Invalid hint count';
  END IF;

  IF p_misclicks < 0 OR p_misclicks > 500 THEN
    RAISE EXCEPTION 'Invalid misclick count';
  END IF;

  PERFORM public.ensure_player_initialized();

  SELECT * INTO v_progress
  FROM public.player_progress
  WHERE user_id = v_uid AND room_id = p_room_id;

  IF NOT p_is_daily AND v_room.order_number > 1 AND (v_progress IS NULL OR NOT v_progress.is_unlocked) THEN
    RAISE EXCEPTION 'Room is locked for this player';
  END IF;

  -- Authoritative server-side scoring formula
  v_multiplier := CASE p_difficulty_mode
    WHEN 'casual' THEN 1.0
    WHEN 'master' THEN 1.5
    ELSE 1.25
  END;

  v_object_points := v_room.total_objects * 150;
  v_time_bonus := GREATEST(0, (v_room.target_time_seconds - p_completion_time) * 6);
  v_hint_penalty := p_hints_used * 100;
  v_misclick_penalty := LEAST(300, p_misclicks * 15);
  v_daily_bonus := CASE WHEN p_is_daily THEN 350 ELSE 0 END;

  v_final_score := GREATEST(
    250,
    ROUND(((v_object_points + v_time_bonus - v_hint_penalty - v_misclick_penalty) * v_multiplier) + v_daily_bonus)::INTEGER
  );

  IF p_hints_used = 0 AND p_completion_time <= v_room.target_time_seconds THEN
    v_stars := 3;
  ELSIF p_hints_used <= 1 AND p_completion_time <= (v_room.target_time_seconds + 90) THEN
    v_stars := 2;
  ELSE
    v_stars := 1;
  END IF;

  INSERT INTO public.game_results (
    user_id, room_id, score, completion_time, hints_used, difficulty_mode, stars, is_daily
  ) VALUES (
    v_uid, p_room_id, v_final_score, p_completion_time, p_hints_used, p_difficulty_mode, v_stars, p_is_daily
  );

  INSERT INTO public.player_progress (
    user_id, room_id, is_unlocked, is_completed, best_score, best_time, best_stars, updated_at
  ) VALUES (
    v_uid, p_room_id, TRUE, TRUE, v_final_score, p_completion_time, v_stars, NOW()
  )
  ON CONFLICT (user_id, room_id) DO UPDATE SET
    is_unlocked = TRUE,
    is_completed = TRUE,
    best_score = GREATEST(public.player_progress.best_score, EXCLUDED.best_score),
    best_time = CASE
      WHEN public.player_progress.best_time IS NULL THEN EXCLUDED.best_time
      ELSE LEAST(public.player_progress.best_time, EXCLUDED.best_time)
    END,
    best_stars = GREATEST(public.player_progress.best_stars, EXCLUDED.best_stars),
    updated_at = NOW();

  -- Unlock next room in order
  SELECT * INTO v_next_room
  FROM public.rooms
  WHERE order_number = v_room.order_number + 1;

  IF FOUND THEN
    INSERT INTO public.player_progress (user_id, room_id, is_unlocked, is_completed, best_score, best_stars, updated_at)
    VALUES (v_uid, v_next_room.id, TRUE, FALSE, 0, 0, NOW())
    ON CONFLICT (user_id, room_id) DO UPDATE SET
      is_unlocked = TRUE,
      updated_at = NOW();
  END IF;

  -- Evaluate achievements server-side
  INSERT INTO public.player_achievements (user_id, achievement_id)
  VALUES (v_uid, 'first-case')
  ON CONFLICT DO NOTHING;

  IF p_hints_used = 0 THEN
    INSERT INTO public.player_achievements (user_id, achievement_id)
    VALUES (v_uid, 'no-hints')
    ON CONFLICT DO NOTHING;
  END IF;

  IF p_misclicks = 0 THEN
    INSERT INTO public.player_achievements (user_id, achievement_id)
    VALUES (v_uid, 'eagle-eye')
    ON CONFLICT DO NOTHING;
  END IF;

  IF p_completion_time <= 75 THEN
    INSERT INTO public.player_achievements (user_id, achievement_id)
    VALUES (v_uid, 'speed-sleuth')
    ON CONFLICT DO NOTHING;
  END IF;

  IF v_stars = 3 THEN
    INSERT INTO public.player_achievements (user_id, achievement_id)
    VALUES (v_uid, 'three-star')
    ON CONFLICT DO NOTHING;
  END IF;

  IF p_is_daily THEN
    INSERT INTO public.player_achievements (user_id, achievement_id)
    VALUES (v_uid, 'daily-investigator')
    ON CONFLICT DO NOTHING;
  END IF;

  SELECT COUNT(*) INTO v_completed_count
  FROM public.player_progress
  WHERE user_id = v_uid AND is_completed = TRUE;

  IF v_completed_count >= 5 THEN
    INSERT INTO public.player_achievements (user_id, achievement_id)
    VALUES (v_uid, 'master-of-manor')
    ON CONFLICT DO NOTHING;
  END IF;

  RETURN jsonb_build_object(
    'score', v_final_score,
    'stars', v_stars,
    'completion_time', p_completion_time,
    'hints_used', p_hints_used,
    'unlocked_next_room', v_next_room.id
  );
END;
$$;

-- Public leaderboard aggregation RPC (exposes only safe leaderboard fields)
CREATE OR REPLACE FUNCTION public.get_global_leaderboard(p_limit INTEGER DEFAULT 25)
RETURNS TABLE (
  user_id UUID,
  username TEXT,
  total_score BIGINT,
  completed_rooms BIGINT,
  best_time INTEGER,
  total_stars BIGINT
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    p.id AS user_id,
    p.username,
    COALESCE(SUM(pp.best_score), 0)::BIGINT AS total_score,
    COUNT(*) FILTER (WHERE pp.is_completed)::BIGINT AS completed_rooms,
    MIN(pp.best_time) FILTER (WHERE pp.is_completed AND pp.best_time IS NOT NULL) AS best_time,
    COALESCE(SUM(pp.best_stars), 0)::BIGINT AS total_stars
  FROM public.profiles p
  LEFT JOIN public.player_progress pp ON pp.user_id = p.id
  GROUP BY p.id, p.username
  HAVING COALESCE(SUM(pp.best_score), 0) > 0
  ORDER BY total_score DESC, completed_rooms DESC, best_time ASC NULLS LAST
  LIMIT GREATEST(1, LEAST(p_limit, 100));
$$;

GRANT EXECUTE ON FUNCTION public.ensure_player_initialized(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_game_result(TEXT, INTEGER, INTEGER, INTEGER, INTEGER, TEXT, BOOLEAN) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_global_leaderboard(INTEGER) TO anon, authenticated;
