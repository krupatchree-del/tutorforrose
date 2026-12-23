import { MODULE_MAP } from './curriculum';
import { STARTER_CONTENT_PACKS } from './starterContent';
import type { ExamQuestion, ModuleContentPack } from '../types';

export function getModuleContent(moduleId: string): ModuleContentPack | null {
  return STARTER_CONTENT_PACKS[moduleId] ?? null;
}

export function isModulePlayable(moduleId: string): boolean {
  return Boolean(STARTER_CONTENT_PACKS[moduleId]);
}

export function getAllQuestionsMap(): Record<string, ExamQuestion> {
  const map: Record<string, ExamQuestion> = {};
  for (const pack of Object.values(STARTER_CONTENT_PACKS)) {
    for (const tier of ['easy', 'medium', 'hard'] as const) {
      for (const q of pack.questions[tier]) {
        map[q.id] = q;
      }
    }
  }
  return map;
}

export function getQuestionCountByModule(moduleId: string): {
  easy: number;
  medium: number;
  hard: number;
  total: number;
} {
  const pack = STARTER_CONTENT_PACKS[moduleId];
  if (!pack) {
    return { easy: 0, medium: 0, hard: 0, total: 0 };
  }
  const easy = pack.questions.easy.length;
  const medium = pack.questions.medium.length;
  const hard = pack.questions.hard.length;
  return { easy, medium, hard, total: easy + medium + hard };
}

export function getModuleTitle(moduleId: string): string {
  const m = MODULE_MAP[moduleId];
  return m ? `${m.id}: ${m.titleTh}` : moduleId;
}
