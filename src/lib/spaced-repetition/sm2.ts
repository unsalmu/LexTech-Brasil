import type { SM2Grade, UserVocab } from '@/types';

/**
 * SM-2 Spaced Repetition Algorithm
 * Based on SuperMemo 2 algorithm by Piotr Wozniak
 *
 * Grade scale:
 * 5 - Perfect response
 * 4 - Correct with slight hesitation
 * 3 - Correct with difficulty
 * 2 - Incorrect but felt easy (would remember soon)
 * 1 - Incorrect, but on seeing answer, remembered
 * 0 - Complete blackout
 */

const MIN_EASE_FACTOR = 1.3;
const DEFAULT_EASE_FACTOR = 2.5;

export function calculateNextReview(
  card: Pick<UserVocab, 'ease_factor' | 'interval_days' | 'repetitions'>,
  grade: SM2Grade
): Pick<UserVocab, 'ease_factor' | 'interval_days' | 'repetitions' | 'next_review' | 'last_reviewed'> {
  let { ease_factor, interval_days, repetitions } = card;

  // Update ease factor
  ease_factor = Math.max(
    MIN_EASE_FACTOR,
    ease_factor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02))
  );

  let new_interval: number;
  let new_repetitions: number;

  if (grade < 3) {
    // Incorrect — reset
    new_interval = 1;
    new_repetitions = 0;
  } else {
    // Correct
    new_repetitions = repetitions + 1;
    if (repetitions === 0) {
      new_interval = 1;
    } else if (repetitions === 1) {
      new_interval = 3;
    } else {
      new_interval = Math.round(interval_days * ease_factor);
    }
  }

  const now = new Date();
  const next_review = new Date(now);
  next_review.setDate(next_review.getDate() + new_interval);

  return {
    ease_factor: Math.round(ease_factor * 100) / 100,
    interval_days: new_interval,
    repetitions: new_repetitions,
    next_review: next_review.toISOString(),
    last_reviewed: now.toISOString(),
  };
}

export function isCardDueForReview(card: Pick<UserVocab, 'next_review'>): boolean {
  if (!card.next_review) return true;
  return new Date(card.next_review) <= new Date();
}

export function createNewUserVocab(user_id: string, vocab_id: string): UserVocab {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return {
    user_id,
    vocab_id,
    ease_factor: DEFAULT_EASE_FACTOR,
    interval_days: 1,
    next_review: tomorrow.toISOString(),
    repetitions: 0,
    last_reviewed: null,
  };
}

export function gradeFromSwipe(correct: boolean): SM2Grade {
  return correct ? 4 : 1;
}
