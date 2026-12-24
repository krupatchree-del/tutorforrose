import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  query,
  setDoc,
  where,
  type Unsubscribe
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { addDaysIso, getTodayIso, MODULES, SUBJECTS } from '../data/curriculum';
import type {
  DailyLog,
  DifficultyTier,
  ExamMode,
  JourneyState,
  LearnerProfile,
  ModuleProgress,
  ReviewQueueItem,
  SubjectId,
  TestAttempt
} from '../types';

export function createDefaultJourneyState(ownerId: string): JourneyState {
  return {
    ownerId,
    completedDayNumbers: [],
    dayTaskChecks: {},
    customRewards: {},
    rewardClaims: {},
    updatedAt: new Date().toISOString()
  };
}

export function createDefaultProfile(ownerId: string): LearnerProfile {
  const startDate = getTodayIso();
  return {
    ownerId,
    studentName: 'น้องโรส',
    targetSchools: 'ห้อง Gifted วิทย์–คณิต และ รร.สาธิตฯ',
    startDate,
    examDate: addDaysIso(startDate, 180),
    dailyGoalMinutes: 120,
    examMode: 'unlock_20',
    xp: 0,
    level: 1,
    streakDays: 0,
    lastStudyDate: '',
    totalMinutesStudied: 0,
    updatedAt: new Date().toISOString()
  };
}

export function createEmptyModuleProgress(
  ownerId: string,
  moduleId: string,
  subjectId: SubjectId
): ModuleProgress {
  return {
    ownerId,
    moduleId,
    subjectId,
    lessonCompleted: false,
    cardsRead: 0,
    completedGameStages: [],
    gameStageBestScores: {},
    testsUnlocked: false,
    easyBestScore: 0,
    easyPassed: false,
    mediumBestScore: 0,
    mediumPassed: false,
    hardBestScore: 0,
    hardPassed: false,
    answeredQuestionIds: [],
    updatedAt: new Date().toISOString()
  };
}

export interface UserDataBundle {
  profile: LearnerProfile | null;
  progressByModule: Record<string, ModuleProgress>;
  attempts: TestAttempt[];
  reviewQueue: ReviewQueueItem[];
  dailyLogs: Record<string, DailyLog>;
  journeyState: JourneyState | null;
}

export function subscribeUserData(
  uid: string,
  onChange: (updater: (prev: UserDataBundle) => UserDataBundle) => void
): Unsubscribe {
  const unsubs: Unsubscribe[] = [];

  // 1. Learner Profile
  const profileRef = doc(db, 'learnerProfiles', uid);
  unsubs.push(
    onSnapshot(
      profileRef,
      (snap) => {
        onChange((prev) => ({
          ...prev,
          profile: snap.exists() ? (snap.data() as LearnerProfile) : null
        }));
      },
      (err) => handleFirestoreError(err, OperationType.GET, `learnerProfiles/${uid}`)
    )
  );

  // 2. Module Progress (owner-scoped query)
  const progQ = query(collection(db, 'moduleProgress'), where('ownerId', '==', uid));
  unsubs.push(
    onSnapshot(
      progQ,
      (snap) => {
        const map: Record<string, ModuleProgress> = {};
        snap.forEach((d) => {
          const item = d.data() as ModuleProgress;
          map[item.moduleId] = item;
        });
        onChange((prev) => ({ ...prev, progressByModule: map }));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'moduleProgress')
    )
  );

  // 3. Test Attempts (owner-scoped query)
  const attQ = query(collection(db, 'testAttempts'), where('ownerId', '==', uid));
  unsubs.push(
    onSnapshot(
      attQ,
      (snap) => {
        const list: TestAttempt[] = [];
        snap.forEach((d) => {
          list.push({ id: d.id, ...(d.data() as TestAttempt) });
        });
        list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        onChange((prev) => ({ ...prev, attempts: list }));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'testAttempts')
    )
  );

  // 4. Review Queue (owner-scoped query)
  const revQ = query(collection(db, 'reviewQueue'), where('ownerId', '==', uid));
  unsubs.push(
    onSnapshot(
      revQ,
      (snap) => {
        const list: ReviewQueueItem[] = [];
        snap.forEach((d) => {
          list.push(d.data() as ReviewQueueItem);
        });
        onChange((prev) => ({ ...prev, reviewQueue: list }));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'reviewQueue')
    )
  );

  // 5. Daily Logs (owner-scoped query)
  const logQ = query(collection(db, 'dailyLogs'), where('ownerId', '==', uid));
  unsubs.push(
    onSnapshot(
      logQ,
      (snap) => {
        const map: Record<string, DailyLog> = {};
        snap.forEach((d) => {
          const item = d.data() as DailyLog;
          map[item.date] = item;
        });
        onChange((prev) => ({ ...prev, dailyLogs: map }));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'dailyLogs')
    )
  );

  // 6. Journey Map State (owner-scoped doc)
  const journeyRef = doc(db, 'journeyStates', uid);
  unsubs.push(
    onSnapshot(
      journeyRef,
      (snap) => {
        onChange((prev) => ({
          ...prev,
          journeyState: snap.exists() ? (snap.data() as JourneyState) : null
        }));
      },
      (err) => handleFirestoreError(err, OperationType.GET, `journeyStates/${uid}`)
    )
  );

  return () => {
    unsubs.forEach((u) => u());
  };
}

export async function saveLearnerProfile(profile: LearnerProfile): Promise<void> {
  const path = `learnerProfiles/${profile.ownerId}`;
  try {
    await setDoc(doc(db, 'learnerProfiles', profile.ownerId), {
      ...profile,
      updatedAt: new Date().toISOString()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveModuleProgress(progress: ModuleProgress): Promise<void> {
  const docId = `${progress.ownerId}_${progress.moduleId}`;
  const path = `moduleProgress/${docId}`;
  try {
    await setDoc(doc(db, 'moduleProgress', docId), {
      ...progress,
      updatedAt: new Date().toISOString()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function recordTestAttempt(attempt: Omit<TestAttempt, 'id'>): Promise<void> {
  try {
    await addDoc(collection(db, 'testAttempts'), attempt);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'testAttempts');
  }
}

export async function upsertReviewQueueItem(item: ReviewQueueItem): Promise<void> {
  const docId = `${item.ownerId}_${item.questionId}`;
  const path = `reviewQueue/${docId}`;
  try {
    await setDoc(doc(db, 'reviewQueue', docId), item);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveDailyLog(log: DailyLog): Promise<void> {
  const docId = `${log.ownerId}_${log.date}`;
  const path = `dailyLogs/${docId}`;
  try {
    await setDoc(doc(db, 'dailyLogs', docId), {
      ...log,
      updatedAt: new Date().toISOString()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveJourneyState(state: JourneyState): Promise<void> {
  const path = `journeyStates/${state.ownerId}`;
  try {
    await setDoc(doc(db, 'journeyStates', state.ownerId), {
      ...state,
      updatedAt: new Date().toISOString()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function awardStudyActivity(params: {
  uid: string;
  currentProfile: LearnerProfile | null;
  currentDailyLog: DailyLog | undefined;
  minutesDelta: number;
  xpDelta: number;
  moduleId?: string;
  warmupDone?: boolean;
  questionsAnsweredDelta?: number;
  questionsCorrectDelta?: number;
}): Promise<void> {
  const today = getTodayIso();
  const baseProfile = params.currentProfile ?? createDefaultProfile(params.uid);
  const prevLog = params.currentDailyLog;

  let nextStreak = baseProfile.streakDays;
  if (baseProfile.lastStudyDate !== today) {
    const yesterday = addDaysIso(today, -1);
    nextStreak = baseProfile.lastStudyDate === yesterday ? baseProfile.streakDays + 1 : 1;
  }

  const nextXp = baseProfile.xp + params.xpDelta;
  const nextLevel = Math.max(1, Math.floor(nextXp / 250) + 1);

  await saveLearnerProfile({
    ...baseProfile,
    ownerId: params.uid,
    xp: nextXp,
    level: nextLevel,
    streakDays: nextStreak,
    lastStudyDate: today,
    totalMinutesStudied: baseProfile.totalMinutesStudied + params.minutesDelta,
    updatedAt: new Date().toISOString()
  });

  const existingModules = prevLog?.modulesTouched ?? [];
  const nextModules =
    params.moduleId && !existingModules.includes(params.moduleId)
      ? [...existingModules, params.moduleId]
      : existingModules;

  await saveDailyLog({
    ownerId: params.uid,
    date: today,
    minutesStudied: (prevLog?.minutesStudied ?? 0) + params.minutesDelta,
    xpEarned: (prevLog?.xpEarned ?? 0) + params.xpDelta,
    warmupDone: Boolean(prevLog?.warmupDone || params.warmupDone),
    modulesTouched: nextModules,
    questionsAnswered: (prevLog?.questionsAnswered ?? 0) + (params.questionsAnsweredDelta ?? 0),
    questionsCorrect: (prevLog?.questionsCorrect ?? 0) + (params.questionsCorrectDelta ?? 0),
    updatedAt: new Date().toISOString()
  });
}

export interface DiagnosticSummary {
  subjectReadiness: Record<SubjectId, number>;
  giftedReadiness: number;
  satitReadiness: number;
  completedModulesCount: number;
  unlockedTestsCount: number;
  strengths: Array<{
    subSkill: string;
    moduleId: string;
    subjectId: SubjectId;
    accuracy: number;
    total: number;
    avgSec: number;
  }>;
  weaknesses: Array<{
    subSkill: string;
    moduleId: string;
    subjectId: SubjectId;
    accuracy: number;
    total: number;
    avgSec: number;
  }>;
  bloomStats: Record<'recall' | 'comprehension' | 'application', { correct: number; total: number; pct: number }>;
  errorPatterns: { careless: number; conceptGap: number };
  dueReviewCount: number;
}

export function computeDiagnostics(bundle: UserDataBundle): DiagnosticSummary {
  const subjectScores: Record<SubjectId, number[]> = {
    math: [],
    science: [],
    english: [],
    thai: [],
    social: []
  };

  let completedModulesCount = 0;
  let unlockedTestsCount = 0;

  for (const mod of MODULES) {
    const p = bundle.progressByModule[mod.id];
    if (!p) {
      subjectScores[mod.subjectId].push(0);
      continue;
    }
    if (p.testsUnlocked) unlockedTestsCount += 1;
    if (p.easyPassed && p.mediumPassed && p.hardPassed) completedModulesCount += 1;

    // Weighted module mastery: lesson(10) + 5 games(20) + easy(20) + medium(25) + hard(25)
    const lessonPts = p.lessonCompleted ? 10 : 0;
    const gamePts = Math.min(5, p.completedGameStages.length) * 4;
    const easyPts = (p.easyBestScore / 100) * 20;
    const medPts = (p.mediumBestScore / 100) * 25;
    const hardPts = (p.hardBestScore / 100) * 25;
    subjectScores[mod.subjectId].push(Math.round(lessonPts + gamePts + easyPts + medPts + hardPts));
  }

  const subjectReadiness = {} as Record<SubjectId, number>;
  for (const s of SUBJECTS) {
    const arr = subjectScores[s.id];
    const avg = arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
    subjectReadiness[s.id] = Math.round(avg);
  }

  let giftedReadiness = 0;
  let satitReadiness = 0;
  for (const s of SUBJECTS) {
    giftedReadiness += subjectReadiness[s.id] * s.giftedWeight;
    satitReadiness += subjectReadiness[s.id] * s.satitWeight;
  }

  // Sub-skill aggregation from testAttempts
  const subSkillAgg: Record<
    string,
    {
      subSkill: string;
      moduleId: string;
      subjectId: SubjectId;
      correct: number;
      total: number;
      secWeighted: number;
    }
  > = {};

  const bloomTotals: Record<'recall' | 'comprehension' | 'application', { correct: number; total: number }> = {
    recall: { correct: 0, total: 0 },
    comprehension: { correct: 0, total: 0 },
    application: { correct: 0, total: 0 }
  };

  let careless = 0;
  let conceptGap = 0;

  for (const att of bundle.attempts) {
    if (att.subSkillBreakdown) {
      for (const [subSkill, st] of Object.entries(att.subSkillBreakdown)) {
        const key = `${att.moduleId}::${subSkill}`;
        if (!subSkillAgg[key]) {
          subSkillAgg[key] = {
            subSkill,
            moduleId: att.moduleId,
            subjectId: att.subjectId,
            correct: 0,
            total: 0,
            secWeighted: 0
          };
        }
        subSkillAgg[key].correct += st.correct;
        subSkillAgg[key].total += st.total;
        subSkillAgg[key].secWeighted += st.avgSec * st.total;
      }
    }
    if (att.bloomBreakdown) {
      for (const level of ['recall', 'comprehension', 'application'] as const) {
        const b = att.bloomBreakdown[level];
        if (b) {
          bloomTotals[level].correct += b.correct;
          bloomTotals[level].total += b.total;
        }
      }
    }
    if (att.errorPatterns) {
      careless += att.errorPatterns.careless || 0;
      conceptGap += att.errorPatterns.conceptGap || 0;
    }
  }

  const allSkills = Object.values(subSkillAgg).map((item) => ({
    subSkill: item.subSkill,
    moduleId: item.moduleId,
    subjectId: item.subjectId,
    accuracy: item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0,
    total: item.total,
    avgSec: item.total > 0 ? Math.round(item.secWeighted / item.total) : 0
  }));

  const strengths = [...allSkills]
    .filter((x) => x.accuracy >= 80)
    .sort((a, b) => b.accuracy - a.accuracy || b.total - a.total)
    .slice(0, 6);

  const weaknesses = [...allSkills]
    .filter((x) => x.accuracy < 80)
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
    .slice(0, 6);

  const today = getTodayIso();
  const dueReviewCount = bundle.reviewQueue.filter(
    (item) => item.status === 'due' && item.nextReviewDate <= today
  ).length;

  return {
    subjectReadiness,
    giftedReadiness: Math.round(giftedReadiness),
    satitReadiness: Math.round(satitReadiness),
    completedModulesCount,
    unlockedTestsCount,
    strengths,
    weaknesses,
    bloomStats: {
      recall: {
        ...bloomTotals.recall,
        pct: bloomTotals.recall.total
          ? Math.round((bloomTotals.recall.correct / bloomTotals.recall.total) * 100)
          : 0
      },
      comprehension: {
        ...bloomTotals.comprehension,
        pct: bloomTotals.comprehension.total
          ? Math.round((bloomTotals.comprehension.correct / bloomTotals.comprehension.total) * 100)
          : 0
      },
      application: {
        ...bloomTotals.application,
        pct: bloomTotals.application.total
          ? Math.round((bloomTotals.application.correct / bloomTotals.application.total) * 100)
          : 0
      }
    },
    errorPatterns: { careless, conceptGap },
    dueReviewCount
  };
}

export function getRequiredQuestionCount(mode: ExamMode, availableCount: number): number {
  const target = mode === 'full_50' ? 50 : 20;
  return Math.min(target, availableCount);
}

export function isTierUnlocked(progress: ModuleProgress | undefined, tier: DifficultyTier): boolean {
  if (!progress || !progress.testsUnlocked) return false;
  if (tier === 'easy') return true;
  if (tier === 'medium') return progress.easyPassed;
  return progress.mediumPassed;
}
