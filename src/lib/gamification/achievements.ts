import type { Achievement, AchievementCriteria } from '@/types';

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'lgpd_guardian',
    name: 'Guardião da LGPD',
    description: 'Master all LGPD & Data Privacy terms',
    icon: '🛡️',
    criteria_json: { type: 'module_complete', value: 1, module_id: 'lgpd' },
  },
  {
    id: 'constitucionalista',
    name: 'Constitucionalista',
    description: 'Complete all STF/Constitutional vocabulary',
    icon: '⚖️',
    criteria_json: { type: 'module_complete', value: 1, module_id: 'legal_tech' },
  },
  {
    id: 'contratualista',
    name: 'Contratualista',
    description: 'Complete the Contracts module',
    icon: '📋',
    criteria_json: { type: 'module_complete', value: 1, module_id: 'contratos' },
  },
  {
    id: 'processualista',
    name: 'Processualista',
    description: 'Master all procedural terms',
    icon: '👨‍⚖️',
    criteria_json: { type: 'module_complete', value: 1, module_id: 'processo' },
  },
  {
    id: 'streak_30',
    name: 'Dedicado',
    description: '30-day study streak',
    icon: '🔥',
    criteria_json: { type: 'streak_days', value: 30 },
  },
  {
    id: 'streak_7',
    name: 'Comprometido',
    description: '7-day study streak',
    icon: '🔥',
    criteria_json: { type: 'streak_days', value: 7 },
  },
  {
    id: 'brasileiro',
    name: 'Brasileiro',
    description: 'Complete all modules',
    icon: '🇧🇷',
    criteria_json: { type: 'module_complete', value: 11 },
  },
  {
    id: 'dicionario_vivo',
    name: 'Dicionário Vivo',
    description: 'Learn 500 terms',
    icon: '📖',
    criteria_json: { type: 'vocab_count', value: 500 },
  },
  {
    id: 'first_hundred',
    name: 'Centenário',
    description: 'Learn 100 terms',
    icon: '💯',
    criteria_json: { type: 'vocab_count', value: 100 },
  },
  {
    id: 'fluente',
    name: 'Fluente',
    description: 'Complete 50 conversation sessions',
    icon: '💬',
    criteria_json: { type: 'session_count', value: 50 },
  },
  {
    id: 'pje_master',
    name: 'Conhecedor do PJe',
    description: 'Complete the Legal Tech module',
    icon: '🏛️',
    criteria_json: { type: 'module_complete', value: 1, module_id: 'legal_tech' },
  },
  {
    id: 'first_xp',
    name: 'Primeiro Passo',
    description: 'Earn your first XP',
    icon: '⭐',
    criteria_json: { type: 'xp_total', value: 1 },
  },
];

export interface AchievementCheckInput {
  xp: number;
  streak_count: number;
  vocab_count: number;
  session_count: number;
  completed_module_ids: string[];
  completed_modules_total: number;
}

export function checkAchievements(
  input: AchievementCheckInput,
  already_unlocked: string[]
): Achievement[] {
  const newly_unlocked: Achievement[] = [];

  for (const achievement of ACHIEVEMENTS) {
    if (already_unlocked.includes(achievement.id)) continue;

    const criteria = achievement.criteria_json;
    let earned = false;

    switch (criteria.type) {
      case 'xp_total':
        earned = input.xp >= criteria.value;
        break;
      case 'streak_days':
        earned = input.streak_count >= criteria.value;
        break;
      case 'vocab_count':
        earned = input.vocab_count >= criteria.value;
        break;
      case 'session_count':
        earned = input.session_count >= criteria.value;
        break;
      case 'module_complete':
        if (criteria.module_id) {
          earned = input.completed_module_ids.includes(criteria.module_id);
        } else {
          earned = input.completed_modules_total >= criteria.value;
        }
        break;
    }

    if (earned) {
      newly_unlocked.push(achievement);
    }
  }

  return newly_unlocked;
}
