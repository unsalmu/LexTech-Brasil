import { create } from 'zustand';
import type { VocabItem, FlashcardSession, Module } from '@/types';
import { supabase } from '@/lib/api/supabase';
import { calculateNextReview, gradeFromSwipe } from '@/lib/spaced-repetition/sm2';
import { APP_CONFIG } from '@/constants';

interface LessonState {
  currentSession: FlashcardSession | null;
  modules: Module[];
  modulesLoading: boolean;
  sessionLoading: boolean;

  // Actions
  fetchModules: () => Promise<void>;
  startFlashcardSession: (module_id: string, user_id: string) => Promise<void>;
  answerCard: (correct: boolean, user_id: string) => Promise<void>;
  completeSession: () => FlashcardSession | null;
  clearSession: () => void;
}

export const useLessonStore = create<LessonState>((set, get) => ({
  currentSession: null,
  modules: [],
  modulesLoading: false,
  sessionLoading: false,

  fetchModules: async () => {
    set({ modulesLoading: true });
    const { data, error } = await supabase
      .from('modules')
      .select('*')
      .order('sort_order', { ascending: true });
    if (!error && data) {
      set({ modules: data as Module[] });
    }
    set({ modulesLoading: false });
  },

  startFlashcardSession: async (module_id, user_id) => {
    set({ sessionLoading: true });
    try {
      // Get all vocab for this module
      const { data: allVocab } = await supabase
        .from('vocabulary_items')
        .select('*')
        .eq('module_id', module_id);

      if (!allVocab || allVocab.length === 0) {
        set({ sessionLoading: false });
        return;
      }

      // Get user's existing SM-2 state for these cards
      const vocabIds = allVocab.map((v: VocabItem) => v.id);
      const { data: userVocab } = await supabase
        .from('user_vocabulary')
        .select('*')
        .eq('user_id', user_id)
        .in('vocab_id', vocabIds);

      const reviewedIds = new Set((userVocab ?? []).map((uv: { vocab_id: string }) => uv.vocab_id));

      // Prioritize: due reviews first, then new cards
      const dueCards = (userVocab ?? [])
        .filter((uv: { next_review: string }) => new Date(uv.next_review) <= new Date())
        .map((uv: { vocab_id: string }) => allVocab.find((v: VocabItem) => v.id === uv.vocab_id))
        .filter(Boolean) as VocabItem[];

      const newCards = allVocab.filter((v: VocabItem) => !reviewedIds.has(v.id)) as VocabItem[];

      const sessionCards = [...dueCards, ...newCards]
        .slice(0, APP_CONFIG.CARDS_PER_SESSION);

      // Shuffle session cards
      const shuffled = [...sessionCards].sort(() => Math.random() - 0.5);

      set({
        currentSession: {
          lesson_id: module_id,
          cards: shuffled,
          current_index: 0,
          correct: 0,
          incorrect: 0,
          xp_earned: 0,
          completed: false,
        },
        sessionLoading: false,
      });
    } catch {
      set({ sessionLoading: false });
    }
  },

  answerCard: async (correct, user_id) => {
    const { currentSession } = get();
    if (!currentSession) return;

    const card = currentSession.cards[currentSession.current_index];
    const grade = gradeFromSwipe(correct);

    // Update SM-2 state in Supabase
    const nextState = calculateNextReview(
      { ease_factor: 2.5, interval_days: 1, repetitions: 0 },
      grade
    );

    const xp_earned = currentSession.xp_earned + (correct ? 10 : 0);
    const next_index = currentSession.current_index + 1;
    const completed = next_index >= currentSession.cards.length;

    set({
      currentSession: {
        ...currentSession,
        current_index: next_index,
        correct: currentSession.correct + (correct ? 1 : 0),
        incorrect: currentSession.incorrect + (correct ? 0 : 1),
        xp_earned,
        completed,
      },
    });

    // Upsert SM-2 state
    await supabase.from('user_vocabulary').upsert({
      user_id,
      vocab_id: card.id,
      ...nextState,
    });
  },

  completeSession: () => {
    const { currentSession } = get();
    return currentSession;
  },

  clearSession: () => set({ currentSession: null }),
}));
