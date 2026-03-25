import { LEVELS, XP_VALUES } from '@/constants';
import type { Level } from '@/types';

export function getLevelForXP(xp: number): Level {
  let currentLevel: Level = { ...LEVELS[0] };
  for (const level of LEVELS) {
    if (xp >= level.xp_required) {
      currentLevel = level;
    } else {
      break;
    }
  }
  return currentLevel;
}

export function getNextLevel(currentLevel: number): Level | null {
  const nextLevelData = LEVELS.find((l) => l.level === currentLevel + 1);
  return nextLevelData ?? null;
}

export function getXPProgress(xp: number): {
  current_level: Level;
  next_level: Level | null;
  xp_in_current_level: number;
  xp_needed_for_next: number;
  progress_percent: number;
} {
  const current_level = getLevelForXP(xp);
  const next_level = getNextLevel(current_level.level);

  if (!next_level) {
    return {
      current_level,
      next_level: null,
      xp_in_current_level: xp - current_level.xp_required,
      xp_needed_for_next: 0,
      progress_percent: 100,
    };
  }

  const xp_in_current_level = xp - current_level.xp_required;
  const xp_span = next_level.xp_required - current_level.xp_required;
  const xp_needed_for_next = next_level.xp_required - xp;
  const progress_percent = Math.min(100, Math.round((xp_in_current_level / xp_span) * 100));

  return {
    current_level,
    next_level,
    xp_in_current_level,
    xp_needed_for_next,
    progress_percent,
  };
}

export function calculateSessionXP(
  correct: number,
  total: number,
  hasStreak: boolean
): { base: number; streak_bonus: number; total: number } {
  const base = correct * XP_VALUES.FLASHCARD_CORRECT;
  const streak_bonus = hasStreak && correct >= 5 ? XP_VALUES.FLASHCARD_STREAK_BONUS : 0;
  return { base, streak_bonus, total: base + streak_bonus };
}

export function isLevelUp(xp_before: number, xp_after: number): boolean {
  return getLevelForXP(xp_before).level < getLevelForXP(xp_after).level;
}
