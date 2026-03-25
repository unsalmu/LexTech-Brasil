import { create } from 'zustand';
import type { User, Achievement } from '@/types';
import { supabase } from '@/lib/api/supabase';
import { incrementStreak, computeStreakStatus } from '@/lib/gamification/streak';
import { getLevelForXP, isLevelUp } from '@/lib/gamification/xp';
import { ACHIEVEMENTS, checkAchievements } from '@/lib/gamification/achievements';

interface UserState {
  user: User | null;
  unlockedAchievements: string[];
  newlyUnlockedAchievements: Achievement[];
  isLoading: boolean;
  error: string | null;

  // Actions
  setUser: (user: User | null) => void;
  fetchUser: (userId: string) => Promise<void>;
  addXP: (amount: number) => Promise<void>;
  recordStudySession: () => Promise<void>;
  clearNewlyUnlocked: () => void;
  updateDailyGoal: (minutes: number) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useUserStore = create<UserState>((set, get) => ({
  user: null,
  unlockedAchievements: [],
  newlyUnlockedAchievements: [],
  isLoading: false,
  error: null,

  setUser: (user) => set({ user }),

  fetchUser: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const [userRes, achievementsRes] = await Promise.all([
        supabase.from('users').select('*').eq('id', userId).single(),
        supabase.from('user_achievements').select('achievement_id').eq('user_id', userId),
      ]);

      if (userRes.error) throw userRes.error;

      const unlockedIds = (achievementsRes.data ?? []).map((a: { achievement_id: string }) => a.achievement_id);
      set({
        user: userRes.data as User,
        unlockedAchievements: unlockedIds,
        isLoading: false,
      });
    } catch (err: unknown) {
      set({ error: err instanceof Error ? err.message : 'Failed to fetch user', isLoading: false });
    }
  },

  addXP: async (amount) => {
    const { user, unlockedAchievements } = get();
    if (!user) return;

    const xp_before = user.xp;
    const xp_after = xp_before + amount;
    const leveledUp = isLevelUp(xp_before, xp_after);
    const newLevel = getLevelForXP(xp_after).level;

    const updatedUser: User = {
      ...user,
      xp: xp_after,
      level: newLevel,
    };

    set({ user: updatedUser });

    // Check achievements
    const vocabCountRes = await supabase
      .from('user_vocabulary')
      .select('vocab_id', { count: 'exact' })
      .eq('user_id', user.id)
      .gte('repetitions', 1);

    const sessionCountRes = await supabase
      .from('chat_sessions')
      .select('id', { count: 'exact' })
      .eq('user_id', user.id);

    const completedModulesRes = await supabase
      .from('user_progress')
      .select('lesson_id')
      .eq('user_id', user.id)
      .eq('completed', true);

    const newlyUnlocked = checkAchievements(
      {
        xp: xp_after,
        streak_count: user.streak_count,
        vocab_count: vocabCountRes.count ?? 0,
        session_count: sessionCountRes.count ?? 0,
        completed_module_ids: [],
        completed_modules_total: 0,
      },
      unlockedAchievements
    );

    // Persist to Supabase
    await supabase
      .from('users')
      .update({ xp: xp_after, level: newLevel })
      .eq('id', user.id);

    if (newlyUnlocked.length > 0) {
      const insertData = newlyUnlocked.map((a) => ({
        user_id: user.id,
        achievement_id: a.id,
      }));
      await supabase.from('user_achievements').insert(insertData);
      set({
        unlockedAchievements: [...unlockedAchievements, ...newlyUnlocked.map((a) => a.id)],
        newlyUnlockedAchievements: newlyUnlocked,
      });
    }
  },

  recordStudySession: async () => {
    const { user } = get();
    if (!user) return;

    const { new_count, new_date } = incrementStreak(user.streak_count, user.streak_last_date);
    const updatedUser: User = {
      ...user,
      streak_count: new_count,
      streak_last_date: new_date,
    };

    set({ user: updatedUser });

    await supabase
      .from('users')
      .update({ streak_count: new_count, streak_last_date: new_date })
      .eq('id', user.id);
  },

  clearNewlyUnlocked: () => set({ newlyUnlockedAchievements: [] }),

  updateDailyGoal: async (minutes) => {
    const { user } = get();
    if (!user) return;
    set({ user: { ...user, daily_goal_minutes: minutes } });
    await supabase.from('users').update({ daily_goal_minutes: minutes }).eq('id', user.id);
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null, unlockedAchievements: [], newlyUnlockedAchievements: [] });
  },
}));
