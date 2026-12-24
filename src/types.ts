export type SubjectId = 'math' | 'science' | 'english' | 'thai' | 'social';

export type DifficultyTier = 'easy' | 'medium' | 'hard';

export type BloomLevel = 'recall' | 'comprehension' | 'application';

export type ExamMode = 'unlock_20' | 'full_50';

export interface SubjectInfo {
  id: SubjectId;
  nameTh: string;
  shortTh: string;
  nameEn: string;
  color: string;
  softBg: string;
  giftedWeight: number;
  satitWeight: number;
  moduleCount: number;
  tagline: string;
}

export interface ModuleInfo {
  id: string;
  subjectId: SubjectId;
  order: number;
  titleTh: string;
  shortTitleTh: string;
  summaryTh: string;
  subSkills: string[];
  examFocus: string;
  scheduledWeek: number;
  estimatedHours: number;
}

export interface LessonCard {
  id: string;
  tag: string;
  title: string;
  body: string;
  highlight: string;
  example?: {
    prompt: string;
    solution: string;
  };
  tip?: string;
}

export interface SwipeItem {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface StepItem {
  id: string;
  prompt: string;
  stepsInOrder: string[];
  explanation: string;
}

export interface TrapItem {
  id: string;
  scenario: string;
  flawedClaim: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BossQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModuleGames {
  stage1Swipe: {
    title: string;
    subtitle: string;
    items: SwipeItem[];
  };
  stage2Match: {
    title: string;
    subtitle: string;
    pairs: MatchPair[];
  };
  stage3Steps: {
    title: string;
    subtitle: string;
    items: StepItem[];
  };
  stage4Trap: {
    title: string;
    subtitle: string;
    items: TrapItem[];
  };
  stage5Boss: {
    title: string;
    subtitle: string;
    bossName: string;
    questions: BossQuestion[];
  };
}

export interface ExamQuestion {
  id: string;
  moduleId: string;
  subjectId: SubjectId;
  difficulty: DifficultyTier;
  subSkill: string;
  bloom: BloomLevel;
  sourceStyle: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface ModuleContentPack {
  moduleId: string;
  contentStatus: 'starter' | 'full_pilot' | 'full_verified';
  lessonCards: LessonCard[];
  games: ModuleGames;
  questions: Record<DifficultyTier, ExamQuestion[]>;
}

export interface LearnerProfile {
  ownerId: string;
  studentName: string;
  targetSchools: string;
  startDate: string;
  examDate: string;
  dailyGoalMinutes: number;
  examMode: ExamMode;
  xp: number;
  level: number;
  streakDays: number;
  lastStudyDate?: string;
  totalMinutesStudied: number;
  updatedAt: string;
}

export interface ModuleProgress {
  ownerId: string;
  moduleId: string;
  subjectId: SubjectId;
  lessonCompleted: boolean;
  cardsRead: number;
  completedGameStages: number[];
  gameStageBestScores?: Record<string, number>;
  testsUnlocked: boolean;
  easyBestScore: number;
  easyPassed: boolean;
  mediumBestScore: number;
  mediumPassed: boolean;
  hardBestScore: number;
  hardPassed: boolean;
  answeredQuestionIds?: string[];
  updatedAt: string;
}

export interface SubSkillStat {
  correct: number;
  total: number;
  avgSec: number;
}

export interface TestAttempt {
  id?: string;
  ownerId: string;
  moduleId: string;
  subjectId: SubjectId;
  difficulty: DifficultyTier | 'clinic';
  mode: ExamMode | 'clinic';
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  passed: boolean;
  durationSeconds: number;
  subSkillBreakdown?: Record<string, SubSkillStat>;
  bloomBreakdown?: Record<string, { correct: number; total: number }>;
  errorPatterns?: { careless: number; conceptGap: number };
  createdAt: string;
}

export interface ReviewQueueItem {
  ownerId: string;
  questionId: string;
  moduleId: string;
  subjectId: SubjectId;
  subSkill: string;
  difficulty: DifficultyTier;
  wrongCount: number;
  correctStreak: number;
  status: 'due' | 'mastered';
  nextReviewDate: string;
  lastSeenAt: string;
}

export interface DailyLog {
  ownerId: string;
  date: string;
  minutesStudied: number;
  xpEarned: number;
  warmupDone: boolean;
  modulesTouched?: string[];
  questionsAnswered: number;
  questionsCorrect: number;
  updatedAt: string;
}

export interface StudyWeekPlan {
  week: number;
  month: number;
  themeTh: string;
  focusModules: string[];
  goalTh: string;
  isReviewSprint?: boolean;
}

export type RewardClaimStatus = 'requested' | 'fulfilled';

export interface CustomRewardOverride {
  rewardTitle: string;
  wishRight: string;
}

export interface JourneyState {
  ownerId: string;
  completedDayNumbers: number[];
  dayTaskChecks: Record<string, string[]>;
  customRewards: Record<string, CustomRewardOverride>;
  rewardClaims: Record<string, RewardClaimStatus>;
  updatedAt: string;
}

