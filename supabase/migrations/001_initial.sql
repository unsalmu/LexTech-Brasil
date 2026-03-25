-- ============================================================
-- LexTech Brasil — Initial Database Schema
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Users ───────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  display_name TEXT NOT NULL DEFAULT '',
  xp INTEGER NOT NULL DEFAULT 0,
  streak_count INTEGER NOT NULL DEFAULT 0,
  streak_last_date DATE,
  level INTEGER NOT NULL DEFAULT 1,
  daily_goal_minutes INTEGER NOT NULL DEFAULT 10,
  streak_freeze_available INTEGER NOT NULL DEFAULT 1,
  streak_freeze_last_reset DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Vocabulary Items ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.vocabulary_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  term_pt TEXT NOT NULL,
  translation_en TEXT NOT NULL,
  example_pt TEXT NOT NULL DEFAULT '',
  example_en TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL CHECK (category IN (
    'processo', 'recursos', 'partes', 'tipos_acao', 'tutelas',
    'execucao', 'trabalho', 'lgpd', 'legal_tech', 'contratos', 'latin'
  )),
  difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  module_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── User Vocabulary (SM-2 state per user per card) ──────────────────────────
CREATE TABLE IF NOT EXISTS public.user_vocabulary (
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  vocab_id UUID NOT NULL REFERENCES public.vocabulary_items(id) ON DELETE CASCADE,
  ease_factor REAL NOT NULL DEFAULT 2.5,
  interval_days INTEGER NOT NULL DEFAULT 1,
  next_review TIMESTAMPTZ NOT NULL DEFAULT NOW() + INTERVAL '1 day',
  repetitions INTEGER NOT NULL DEFAULT 0,
  last_reviewed TIMESTAMPTZ,
  PRIMARY KEY (user_id, vocab_id)
);

-- ─── Modules ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.modules (
  id TEXT PRIMARY KEY,
  title_pt TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  icon TEXT NOT NULL DEFAULT '📚',
  color TEXT NOT NULL DEFAULT '#1B4F72',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_locked BOOLEAN NOT NULL DEFAULT TRUE,
  unlock_level INTEGER NOT NULL DEFAULT 1
);

-- ─── Lessons ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.lessons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  module_id TEXT NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('flashcard', 'conversation', 'document')),
  content_json JSONB NOT NULL DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- ─── User Progress ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.user_progress (
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  score INTEGER NOT NULL DEFAULT 0,
  completed_at TIMESTAMPTZ,
  PRIMARY KEY (user_id, lesson_id)
);

-- ─── Achievements ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.achievements (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  criteria_json JSONB NOT NULL
);

-- ─── User Achievements ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.user_achievements (
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  achievement_id TEXT NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, achievement_id)
);

-- ─── Chat Sessions ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.chat_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  scenario_id TEXT NOT NULL,
  messages_json JSONB NOT NULL DEFAULT '[]',
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  xp_earned INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Row Level Security ───────────────────────────────────────────────────────
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_vocabulary ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vocabulary_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

-- Users can only read/write their own data
CREATE POLICY "Users own row" ON public.users
  FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users own vocabulary progress" ON public.user_vocabulary
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users own lesson progress" ON public.user_progress
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users own achievements" ON public.user_achievements
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users own chat sessions" ON public.chat_sessions
  FOR ALL USING (auth.uid() = user_id);

-- Public read for content tables (vocab, modules, lessons, achievements)
CREATE POLICY "Public read vocabulary" ON public.vocabulary_items
  FOR SELECT USING (TRUE);

CREATE POLICY "Public read modules" ON public.modules
  FOR SELECT USING (TRUE);

CREATE POLICY "Public read lessons" ON public.lessons
  FOR SELECT USING (TRUE);

CREATE POLICY "Public read achievements" ON public.achievements
  FOR SELECT USING (TRUE);

-- ─── Trigger: Create user profile on signup ───────────────────────────────────
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, display_name)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'display_name', ''));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ─── Indexes ──────────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_vocabulary_items_module_id ON public.vocabulary_items(module_id);
CREATE INDEX IF NOT EXISTS idx_vocabulary_items_category ON public.vocabulary_items(category);
CREATE INDEX IF NOT EXISTS idx_user_vocabulary_next_review ON public.user_vocabulary(user_id, next_review);
CREATE INDEX IF NOT EXISTS idx_user_progress_user_id ON public.user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_lessons_module_id ON public.lessons(module_id);
