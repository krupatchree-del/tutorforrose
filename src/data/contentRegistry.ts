import { MODULE_MAP } from './curriculum';
import { M1_PACK } from './packs/m1Pack';
import { S1_PACK } from './packs/s1Pack';
import { E1_PACK } from './packs/e1Pack';
import { T1_PACK } from './packs/t1Pack';
import { C1_PACK } from './packs/c1Pack';
import type { ExamQuestion, ModuleContentPack } from '../types';

export const CONTENT_PACKS: Record<string, ModuleContentPack> = {
  M1: M1_PACK,
  S1: S1_PACK,
  E1: E1_PACK,
  T1: T1_PACK,
  C1: C1_PACK
};

export function getModuleContent(moduleId: string): ModuleContentPack | null {
  return CONTENT_PACKS[moduleId] ?? null;
}

export function isModulePlayable(moduleId: string): boolean {
  return Boolean(CONTENT_PACKS[moduleId]);
}

export function getAllQuestionsMap(): Record<string, ExamQuestion> {
  const map: Record<string, ExamQuestion> = {};
  for (const pack of Object.values(CONTENT_PACKS)) {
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
  const pack = CONTENT_PACKS[moduleId];
  if (!pack) {
    return { easy: 0, medium: 0, hard: 0, total: 0 };
  }
  const easy = pack.questions.easy.length;
  const medium = pack.questions.medium.length;
  const hard = pack.questions.hard.length;
  return { easy, medium, hard, total: easy + medium + hard };
}

export function getTotalAvailableQuestions(): number {
  let total = 0;
  for (const pack of Object.values(CONTENT_PACKS)) {
    total +=
      pack.questions.easy.length +
      pack.questions.medium.length +
      pack.questions.hard.length;
  }
  return total;
}

export function getModuleTitle(moduleId: string): string {
  const m = MODULE_MAP[moduleId];
  return m ? `${m.id}: ${m.titleTh}` : moduleId;
}
