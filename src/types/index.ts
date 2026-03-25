// ─── User & Auth ─────────────────────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  display_name: string;
  xp: number;
  streak_count: number;
  streak_last_date: string | null;
  level: number;
  daily_goal_minutes: number;
  created_at: string;
}

// ─── Gamification ─────────────────────────────────────────────────────────────
export interface Level {
  level: number;
  title_pt: string;
  title_en: string;
  xp_required: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  criteria_json: AchievementCriteria;
}

export interface AchievementCriteria {
  type: 'vocab_count' | 'streak_days' | 'module_complete' | 'session_count' | 'xp_total';
  value: number;
  module_id?: string;
}

export interface UserAchievement {
  user_id: string;
  achievement_id: string;
  unlocked_at: string;
}

// ─── Vocabulary & Spaced Repetition ──────────────────────────────────────────
export type VocabCategory =
  | 'processo'
  | 'recursos'
  | 'partes'
  | 'tipos_acao'
  | 'tutelas'
  | 'execucao'
  | 'trabalho'
  | 'lgpd'
  | 'legal_tech'
  | 'contratos'
  | 'latin';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface VocabItem {
  id: string;
  term_pt: string;
  translation_en: string;
  example_pt: string;
  example_en: string;
  category: VocabCategory;
  difficulty: Difficulty;
  module_id: string;
}

export interface UserVocab {
  user_id: string;
  vocab_id: string;
  ease_factor: number;    // SM-2 ease factor (default 2.5)
  interval_days: number;  // Days until next review
  next_review: string;    // ISO date string
  repetitions: number;    // Times reviewed
  last_reviewed: string | null;
}

export type SM2Grade = 0 | 1 | 2 | 3 | 4 | 5;
// 0-1: complete blackout / incorrect
// 2: incorrect but correct felt easy
// 3: correct with difficulty
// 4: correct with hesitation
// 5: perfect response

// ─── Modules & Lessons ────────────────────────────────────────────────────────
export interface Module {
  id: string;
  title_pt: string;
  title_en: string;
  description: string;
  icon: string;
  color: string;
  order: number;
  is_locked: boolean;
  unlock_level: number;
  vocab_count: number;
}

export type LessonType = 'flashcard' | 'conversation' | 'document';

export interface Lesson {
  id: string;
  module_id: string;
  title: string;
  type: LessonType;
  content_json: FlashcardContent | ConversationContent | DocumentContent;
  order: number;
}

export interface FlashcardContent {
  vocab_ids: string[];
  cards_per_session: number;
}

export interface ConversationContent {
  scenario: string;
  title: string;
  description: string;
  turns: ConversationTurn[];
}

export interface ConversationTurn {
  speaker: 'client' | 'system' | 'narrator';
  text: string;
  choices: ConversationChoice[];
}

export interface ConversationChoice {
  text: string;
  outcome: 'correct' | 'wrong' | 'partial';
  xp: number;
  feedback?: string;
  next_turn?: number;
}

export interface DocumentContent {
  title: string;
  document_type: string;
  content: DocumentSegment[];
}

export interface DocumentSegment {
  text: string;
  vocab_id?: string;
  annotation?: string;
}

export interface UserProgress {
  user_id: string;
  lesson_id: string;
  completed: boolean;
  score: number;
  completed_at: string | null;
}

// ─── Session State ────────────────────────────────────────────────────────────
export interface FlashcardSession {
  lesson_id: string;
  cards: VocabItem[];
  current_index: number;
  correct: number;
  incorrect: number;
  xp_earned: number;
  completed: boolean;
}

export interface ConversationSession {
  lesson_id: string;
  scenario_id: string;
  current_turn: number;
  xp_earned: number;
  completed: boolean;
}
