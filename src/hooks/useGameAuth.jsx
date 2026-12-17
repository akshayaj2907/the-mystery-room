import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  computePlayerSummary,
  fetchPlayerData,
  resetGuestProgress,
  submitLevelCompletion,
  updateGuestUsername,
} from '../services/gameService';
import { isSupabaseConfigured, supabase } from '../services/supabaseClient';

const GameAuthContext = createContext(null);

export function GameAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [playerData, setPlayerData] = useState({
    mode: 'guest',
    profile: { id: 'guest', username: 'Guest Detective' },
    progressMap: {},
    history: [],
    achievements: [],
  });
  const [difficultyMode, setDifficultyMode] = useState(() => {
    return localStorage.getItem('mystery_room_difficulty') || 'detective';
  });
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [ambientEnabled, setAmbientEnabled] = useState(false);

  const refreshPlayerData = useCallback(async (activeUser) => {
    try {
      const data = await fetchPlayerData(activeUser);
      setPlayerData(data);
    } catch (err) {
      console.error('Failed to load player data:', err);
      const fallback = await fetchPlayerData(null);
      setPlayerData(fallback);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function init() {
      if (!isSupabaseConfigured || !supabase) {
        await refreshPlayerData(null);
        if (active) setLoading(false);
        return;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!active) return;
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      await refreshPlayerData(currentUser);
      if (active) setLoading(false);
    }

    init();

    if (isSupabaseConfigured && supabase) {
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange(async (_event, session) => {
        const nextUser = session?.user ?? null;
        setUser(nextUser);
        await refreshPlayerData(nextUser);
      });
      return () => {
        active = false;
        subscription.unsubscribe();
      };
    }

    return () => {
      active = false;
    };
  }, [refreshPlayerData]);

  const changeDifficulty = useCallback((mode) => {
    setDifficultyMode(mode);
    localStorage.setItem('mystery_room_difficulty', mode);
  }, []);

  const signIn = async ({ email, password }) => {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Supabase is not configured. Playing in Guest Mode.');
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  };

  const signUp = async ({ email, password, username }) => {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Supabase is not configured. Playing in Guest Mode.');
    }
    const cleanName = username.trim().slice(0, 32);
    if (cleanName.length < 2) {
      throw new Error('Username must be at least 2 characters.');
    }
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username: cleanName },
      },
    });
    if (error) throw error;
    return data;
  };

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    await refreshPlayerData(null);
  };

  const renameGuest = async (newName) => {
    if (user && isSupabaseConfigured && supabase) {
      const clean = newName.trim().slice(0, 32);
      if (clean.length < 2) throw new Error('Username must be at least 2 characters.');
      const { error } = await supabase.from('profiles').update({ username: clean }).eq('id', user.id);
      if (error) throw error;
      await refreshPlayerData(user);
      return;
    }
    updateGuestUsername(newName);
    await refreshPlayerData(null);
  };

  const resetGuest = async () => {
    resetGuestProgress();
    await refreshPlayerData(null);
  };

  const recordCompletion = async (payload) => {
    const result = await submitLevelCompletion({
      user,
      ...payload,
    });
    await refreshPlayerData(user);
    return result;
  };

  const summary = computePlayerSummary(playerData.progressMap, playerData.history);

  return (
    <GameAuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        isSupabaseConfigured,
        mode: playerData.mode,
        profile: playerData.profile,
        progressMap: playerData.progressMap,
        history: playerData.history,
        achievements: playerData.achievements,
        summary,
        difficultyMode,
        changeDifficulty,
        sfxEnabled,
        setSfxEnabled,
        ambientEnabled,
        setAmbientEnabled,
        signIn,
        signUp,
        signOut,
        renameGuest,
        resetGuest,
        recordCompletion,
        refreshPlayerData: () => refreshPlayerData(user),
      }}
    >
      {children}
    </GameAuthContext.Provider>
  );
}

export function useGameAuth() {
  const ctx = useContext(GameAuthContext);
  if (!ctx) {
    throw new Error('useGameAuth must be used inside GameAuthProvider');
  }
  return ctx;
}
