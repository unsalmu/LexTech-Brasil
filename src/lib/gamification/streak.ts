/**
 * Streak Logic
 * - Streak increments once per calendar day (local time)
 * - If user hasn't studied today and it's past 8pm, show streak freeze option
 * - Streak resets to 0 if last_date was 2+ days ago without a freeze
 */

export function getTodayDateString(): string {
  return new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time
}

export function getYesterdayDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toLocaleDateString('en-CA');
}

export interface StreakStatus {
  streak_count: number;
  is_active_today: boolean;
  needs_freeze_prompt: boolean;
}

export function computeStreakStatus(
  streak_count: number,
  streak_last_date: string | null
): StreakStatus {
  const today = getTodayDateString();
  const yesterday = getYesterdayDateString();
  const now = new Date();
  const hour = now.getHours();

  if (!streak_last_date) {
    return { streak_count: 0, is_active_today: false, needs_freeze_prompt: false };
  }

  const is_active_today = streak_last_date === today;
  const was_yesterday = streak_last_date === yesterday;

  // Streak is broken if last activity was before yesterday
  const is_broken = !is_active_today && !was_yesterday;

  if (is_broken) {
    return { streak_count: 0, is_active_today: false, needs_freeze_prompt: false };
  }

  // Show freeze prompt if it's 8pm+ and user hasn't studied today
  const needs_freeze_prompt = !is_active_today && hour >= 20 && streak_count > 0;

  return {
    streak_count: is_broken ? 0 : streak_count,
    is_active_today,
    needs_freeze_prompt,
  };
}

export function incrementStreak(
  streak_count: number,
  streak_last_date: string | null
): { new_count: number; new_date: string } {
  const today = getTodayDateString();
  const yesterday = getYesterdayDateString();

  // Already studied today — no change
  if (streak_last_date === today) {
    return { new_count: streak_count, new_date: today };
  }

  // Continuing a streak from yesterday
  if (streak_last_date === yesterday) {
    return { new_count: streak_count + 1, new_date: today };
  }

  // Starting fresh or broken streak
  return { new_count: 1, new_date: today };
}
