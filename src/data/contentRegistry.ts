import { MODULE_MAP } from './curriculum';
import type { ExamQuestion, ModuleContentPack } from '../types';

type PackLoader = () => Promise<ModuleContentPack>;

const PACK_LOADERS: Record<string, PackLoader> = {
  M1: () => import('./packs/m1Pack').then((m) => m.M1_PACK),
  M2: () => import('./packs/m2Pack').then((m) => m.M2_PACK),
  M3: () => import('./packs/m3Pack').then((m) => m.M3_PACK),
  M4: () => import('./packs/m4Pack').then((m) => m.M4_PACK),
  M5: () => import('./packs/m5Pack').then((m) => m.M5_PACK),
  M6: () => import('./packs/m6Pack').then((m) => m.M6_PACK),
  M7: () => import('./packs/m7Pack').then((m) => m.M7_PACK),
  M8: () => import('./packs/m8Pack').then((m) => m.M8_PACK),
  S1: () => import('./packs/s1Pack').then((m) => m.S1_PACK),
  S2: () => import('./packs/s2Pack').then((m) => m.S2_PACK),
  S3: () => import('./packs/s3Pack').then((m) => m.S3_PACK),
  S4: () => import('./packs/s4Pack').then((m) => m.S4_PACK),
  S5: () => import('./packs/s5Pack').then((m) => m.S5_PACK),
  S6: () => import('./packs/s6Pack').then((m) => m.S6_PACK),
  S7: () => import('./packs/s7Pack').then((m) => m.S7_PACK),
  S8: () => import('./packs/s8Pack').then((m) => m.S8_PACK),
  E1: () => import('./packs/e1Pack').then((m) => m.E1_PACK),
  E2: () => import('./packs/e2Pack').then((m) => m.E2_PACK),
  E3: () => import('./packs/e3Pack').then((m) => m.E3_PACK),
  E4: () => import('./packs/e4Pack').then((m) => m.E4_PACK),
  E5: () => import('./packs/e5Pack').then((m) => m.E5_PACK),
  E6: () => import('./packs/e6Pack').then((m) => m.E6_PACK),
  T1: () => import('./packs/t1Pack').then((m) => m.T1_PACK),
  T2: () => import('./packs/t2Pack').then((m) => m.T2_PACK),
  T3: () => import('./packs/t3Pack').then((m) => m.T3_PACK),
  T4: () => import('./packs/t4Pack').then((m) => m.T4_PACK),
  C1: () => import('./packs/c1Pack').then((m) => m.C1_PACK),
  C2: () => import('./packs/c2Pack').then((m) => m.C2_PACK),
  C3: () => import('./packs/c3Pack').then((m) => m.C3_PACK),
  C4: () => import('./packs/c4Pack').then((m) => m.C4_PACK)
};

export const PLAYABLE_MODULE_IDS = Object.keys(PACK_LOADERS);

const packCache = new Map<string, ModuleContentPack>();

export function isModulePlayable(moduleId: string): boolean {
  return Boolean(PACK_LOADERS[moduleId]);
}

export function getCachedModuleContent(moduleId: string): ModuleContentPack | null {
  return packCache.get(moduleId) ?? null;
}

export async function loadModuleContent(moduleId: string): Promise<ModuleContentPack | null> {
  const cached = packCache.get(moduleId);
  if (cached) return cached;
  const loader = PACK_LOADERS[moduleId];
  if (!loader) return null;
  const pack = await loader();
  packCache.set(moduleId, pack);
  return pack;
}

export async function loadQuestionsForModules(
  moduleIds: string[]
): Promise<Record<string, ExamQuestion>> {
  const uniqueIds = Array.from(new Set(moduleIds)).filter((id) => Boolean(PACK_LOADERS[id]));
  const packs = await Promise.all(uniqueIds.map((id) => loadModuleContent(id)));
  const map: Record<string, ExamQuestion> = {};
  for (const pack of packs) {
    if (!pack) continue;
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
  const cached = packCache.get(moduleId);
  if (cached) {
    const easy = cached.questions.easy.length;
    const medium = cached.questions.medium.length;
    const hard = cached.questions.hard.length;
    return { easy, medium, hard, total: easy + medium + hard };
  }
  if (PACK_LOADERS[moduleId]) {
    return { easy: 50, medium: 50, hard: 50, total: 150 };
  }
  return { easy: 0, medium: 0, hard: 0, total: 0 };
}

export function getTotalAvailableQuestions(): number {
  return PLAYABLE_MODULE_IDS.length * 150;
}

export function getModuleTitle(moduleId: string): string {
  const m = MODULE_MAP[moduleId];
  return m ? `${m.id}: ${m.titleTh}` : moduleId;
}
