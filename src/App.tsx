import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  Flame,
  Gamepad2,
  GraduationCap,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserCheck
} from 'lucide-react';
import {
  auth,
  getStandaloneUrl,
  isEmbeddedPreview,
  signInWithGooglePopup,
  signOutUser
} from './firebase';
import {
  addDaysIso,
  getCurrentWeekNumber,
  getDaysRemaining,
  getTodayIso,
  getTodayRoutine,
  MODULE_MAP,
  MODULES,
  STUDY_WEEKS,
  SUBJECT_MAP,
  SUBJECTS
} from './data/curriculum';
import {
  getCachedModuleContent,
  getQuestionCountByModule,
  getTotalAvailableQuestions,
  isModulePlayable,
  loadModuleContent,
  PLAYABLE_MODULE_IDS
} from './data/contentRegistry';
import {
  awardStudyActivity,
  computeDiagnostics,
  createDefaultJourneyState,
  createDefaultProfile,
  createEmptyModuleProgress,
  recordTestAttempt,
  saveJourneyState,
  saveLearnerProfile,
  saveModuleProgress,
  subscribeUserData,
  upsertReviewQueueItem,
  type UserDataBundle
} from './services/firestoreService';
import type {
  CustomRewardOverride,
  DifficultyTier,
  ExamMode,
  ExamQuestion,
  JourneyState,
  LearnerProfile,
  ModuleContentPack,
  ReviewQueueItem,
  SubjectId,
  TestAttempt
} from './types';
import { LessonCarousel } from './components/LessonCarousel';
import { GameArcade } from './components/GameArcade';
import { TieredExamRunner } from './components/TieredExamRunner';
import { AnalyticsView } from './components/AnalyticsView';
import { ParentDashboard } from './components/ParentDashboard';
import { WarmupClinic } from './components/WarmupClinic';
import { MockExamSimulator, type MockExamFinishPayload } from './components/MockExamSimulator';
import { JourneyMapView } from './components/JourneyMapView';
import type { JourneyDailyTask } from './data/journeyMap';

type NavTab = 'today' | 'journey' | 'curriculum' | 'workspace' | 'warmup' | 'mock' | 'analytics';
type WorkspaceSubTab = 'lesson' | 'games' | 'exams';

const EMPTY_BUNDLE: UserDataBundle = {
  profile: null,
  progressByModule: {},
  attempts: [],
  reviewQueue: [],
  dailyLogs: {},
  journeyState: null
};

export const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authNotice, setAuthNotice] = useState<{ text: string; showOpenInBrowser?: boolean } | null>(null);

  const [bundle, setBundle] = useState<UserDataBundle>(EMPTY_BUNDLE);
  const [previewJourney, setPreviewJourney] = useState<JourneyState>(() =>
    createDefaultJourneyState('preview')
  );
  const [roleMode, setRoleMode] = useState<'student' | 'parent'>('student');
  const [activeTab, setActiveTab] = useState<NavTab>('today');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('all');
  const [selectedMonth, setSelectedMonth] = useState<number>(1);
  const [activeModuleId, setActiveModuleId] = useState<string>('M1');
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceSubTab>('lesson');
  const [breakTimerSec, setBreakTimerSec] = useState<number | null>(null);
  const [activePack, setActivePack] = useState<ModuleContentPack | null>(() =>
    getCachedModuleContent('M1')
  );
  const [packLoading, setPackLoading] = useState<boolean>(false);

  // Lazy-load the selected module's content pack chunk on demand
  useEffect(() => {
    let cancelled = false;
    const cached = getCachedModuleContent(activeModuleId);
    if (cached) {
      setActivePack(cached);
      setPackLoading(false);
      return;
    }
    if (!isModulePlayable(activeModuleId)) {
      setActivePack(null);
      setPackLoading(false);
      return;
    }
    setPackLoading(true);
    loadModuleContent(activeModuleId)
      .then((pack) => {
        if (!cancelled) {
          setActivePack(pack);
          setPackLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setActivePack(null);
          setPackLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [activeModuleId]);

  // Normalize 127.0.0.1 -> localhost on load for Firebase Auth compatibility
  useEffect(() => {
    if (window.location.hostname === '127.0.0.1') {
      window.location.replace(getStandaloneUrl());
    }
  }, []);

  // Auth listener + owner-scoped Firestore subscriptions only when signed in
  useEffect(() => {
    let unsubData: (() => void) | null = null;
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      unsubData?.();
      unsubData = null;
      setUser(u);
      setAuthReady(true);

      if (!u) {
        setBundle(EMPTY_BUNDLE);
        return;
      }

      unsubData = subscribeUserData(u.uid, (updater) => {
        setBundle((prev) => updater(prev));
      });
    });

    return () => {
      unsubData?.();
      unsubAuth();
    };
  }, []);

  // Optional 10-minute brain break countdown timer
  useEffect(() => {
    if (breakTimerSec === null || breakTimerSec <= 0) return;
    const t = window.setInterval(() => {
      setBreakTimerSec((s) => (s !== null && s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [breakTimerSec]);

  const effectiveProfile: LearnerProfile = useMemo(() => {
    if (bundle.profile) return bundle.profile;
    return createDefaultProfile(user?.uid || 'preview');
  }, [bundle.profile, user]);

  const todayIso = getTodayIso();
  const todayLog = bundle.dailyLogs[todayIso];
  const currentWeekNum = getCurrentWeekNumber(effectiveProfile.startDate);
  const currentWeekPlan = STUDY_WEEKS[Math.min(STUDY_WEEKS.length - 1, Math.max(0, currentWeekNum - 1))];
  const daysRemaining = getDaysRemaining(effectiveProfile.examDate);
  const todayRoutine = useMemo(
    () => getTodayRoutine(currentWeekPlan, new Date().getDay()),
    [currentWeekPlan]
  );

  const diagnostics = useMemo(() => computeDiagnostics(bundle), [bundle]);

  const ensureSignedInForSave = async (): Promise<User | null> => {
    if (auth.currentUser) return auth.currentUser;
    const res = await signInWithGooglePopup();
    if (!res.user) {
      setAuthNotice({
        text:
          res.errorMessage ||
          'กรุณาเข้าสู่ระบบด้วยบัญชี Google เพื่อบันทึกความคืบหน้าและประวัติการเรียน 6 เดือน',
        showOpenInBrowser: Boolean(res.needsStandaloneBrowser || isEmbeddedPreview())
      });
      return null;
    }
    setAuthNotice(null);
    return res.user;
  };

  const handleSignInButton = async () => {
    const res = await signInWithGooglePopup();
    if (!res.user) {
      setAuthNotice({
        text: res.errorMessage || 'ไม่สามารถเข้าสู่ระบบด้วย Google ได้',
        showOpenInBrowser: Boolean(res.needsStandaloneBrowser || isEmbeddedPreview())
      });
    } else {
      setAuthNotice(null);
    }
  };

  const openModule = (moduleId: string, subTab: WorkspaceSubTab = 'lesson') => {
    setActiveModuleId(moduleId);
    setWorkspaceTab(subTab);
    setRoleMode('student');
    setActiveTab('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handlers that persist to Firestore (deferred sign-in on first save)
  const handleCompleteLesson = async (moduleId: string, cardsCount: number) => {
    const u = await ensureSignedInForSave();
    if (!u) return;
    const mod = MODULE_MAP[moduleId];
    const prev =
      bundle.progressByModule[moduleId] ?? createEmptyModuleProgress(u.uid, moduleId, mod.subjectId);
    await saveModuleProgress({
      ...prev,
      ownerId: u.uid,
      lessonCompleted: true,
      cardsRead: Math.max(prev.cardsRead, cardsCount)
    });
    await awardStudyActivity({
      uid: u.uid,
      currentProfile: bundle.profile,
      currentDailyLog: todayLog,
      minutesDelta: 15,
      xpDelta: 30,
      moduleId
    });
  };

  const handleStageCleared = async (moduleId: string, stageNum: number, scorePercent: number) => {
    const u = await ensureSignedInForSave();
    if (!u) return;
    const mod = MODULE_MAP[moduleId];
    const prev =
      bundle.progressByModule[moduleId] ?? createEmptyModuleProgress(u.uid, moduleId, mod.subjectId);
    const nextStages = Array.from(new Set([...prev.completedGameStages, stageNum])).sort((a, b) => a - b);
    const prevScores = prev.gameStageBestScores ?? {};
    const nextScores = {
      ...prevScores,
      [String(stageNum)]: Math.max(prevScores[String(stageNum)] ?? 0, scorePercent)
    };
    const testsUnlocked = [1, 2, 3, 4, 5].every((n) => nextStages.includes(n));

    await saveModuleProgress({
      ...prev,
      ownerId: u.uid,
      completedGameStages: nextStages,
      gameStageBestScores: nextScores,
      testsUnlocked
    });
    await awardStudyActivity({
      uid: u.uid,
      currentProfile: bundle.profile,
      currentDailyLog: todayLog,
      minutesDelta: 8,
      xpDelta: stageNum === 5 ? 50 : 25,
      moduleId
    });
  };

  const handleFinishExamAttempt = async (
    moduleId: string,
    result: {
      tier: DifficultyTier;
      mode: ExamMode;
      attempt: Omit<TestAttempt, 'id' | 'ownerId'>;
      answeredIds: string[];
      wrongQuestions: ExamQuestion[];
    }
  ) => {
    const u = await ensureSignedInForSave();
    if (!u) return;
    const mod = MODULE_MAP[moduleId];
    const prev =
      bundle.progressByModule[moduleId] ?? createEmptyModuleProgress(u.uid, moduleId, mod.subjectId);

    const score = result.attempt.scorePercent;
    const passed = result.attempt.passed;
    const mergedAnswered = Array.from(new Set([...(prev.answeredQuestionIds ?? []), ...result.answeredIds]));

    await saveModuleProgress({
      ...prev,
      ownerId: u.uid,
      easyBestScore: result.tier === 'easy' ? Math.max(prev.easyBestScore, score) : prev.easyBestScore,
      easyPassed: result.tier === 'easy' ? prev.easyPassed || passed : prev.easyPassed,
      mediumBestScore: result.tier === 'medium' ? Math.max(prev.mediumBestScore, score) : prev.mediumBestScore,
      mediumPassed: result.tier === 'medium' ? prev.mediumPassed || passed : prev.mediumPassed,
      hardBestScore: result.tier === 'hard' ? Math.max(prev.hardBestScore, score) : prev.hardBestScore,
      hardPassed: result.tier === 'hard' ? prev.hardPassed || passed : prev.hardPassed,
      answeredQuestionIds: mergedAnswered
    });

    await recordTestAttempt({
      ...result.attempt,
      ownerId: u.uid
    });

    // Add wrong questions into Spaced Repetition reviewQueue
    const tomorrow = addDaysIso(todayIso, 1);
    for (const wq of result.wrongQuestions) {
      const existing = bundle.reviewQueue.find((r) => r.questionId === wq.id);
      await upsertReviewQueueItem({
        ownerId: u.uid,
        questionId: wq.id,
        moduleId: wq.moduleId,
        subjectId: wq.subjectId,
        subSkill: wq.subSkill,
        difficulty: wq.difficulty,
        wrongCount: (existing?.wrongCount ?? 0) + 1,
        correctStreak: 0,
        status: 'due',
        nextReviewDate: tomorrow,
        lastSeenAt: new Date().toISOString()
      });
    }

    const mins = Math.max(10, Math.round(result.attempt.durationSeconds / 60));
    await awardStudyActivity({
      uid: u.uid,
      currentProfile: bundle.profile,
      currentDailyLog: todayLog,
      minutesDelta: mins,
      xpDelta: passed ? 80 : 35,
      moduleId,
      questionsAnsweredDelta: result.attempt.totalQuestions,
      questionsCorrectDelta: result.attempt.correctCount
    });
  };

  const handleCompleteWarmupItem = async (
    item: ReviewQueueItem | null,
    question: ExamQuestion,
    isCorrect: boolean
  ) => {
    const u = await ensureSignedInForSave();
    if (!u) return;

    if (item) {
      const nextStreak = isCorrect ? item.correctStreak + 1 : 0;
      const mastered = nextStreak >= 2;
      const intervalDays = nextStreak === 1 ? 3 : 1;
      await upsertReviewQueueItem({
        ...item,
        ownerId: u.uid,
        wrongCount: isCorrect ? item.wrongCount : item.wrongCount + 1,
        correctStreak: nextStreak,
        status: mastered ? 'mastered' : 'due',
        nextReviewDate: addDaysIso(todayIso, intervalDays),
        lastSeenAt: new Date().toISOString()
      });
    } else if (!isCorrect) {
      await upsertReviewQueueItem({
        ownerId: u.uid,
        questionId: question.id,
        moduleId: question.moduleId,
        subjectId: question.subjectId,
        subSkill: question.subSkill,
        difficulty: question.difficulty,
        wrongCount: 1,
        correctStreak: 0,
        status: 'due',
        nextReviewDate: addDaysIso(todayIso, 1),
        lastSeenAt: new Date().toISOString()
      });
    }
  };

  const handleMarkWarmupDone = async () => {
    const u = await ensureSignedInForSave();
    if (!u) return;
    await awardStudyActivity({
      uid: u.uid,
      currentProfile: bundle.profile,
      currentDailyLog: todayLog,
      minutesDelta: 15,
      xpDelta: 40,
      warmupDone: true
    });
  };

  const handleFinishMockExam = async (payload: MockExamFinishPayload) => {
    const u = await ensureSignedInForSave();
    if (!u) return;

    // Persist per-module attempts so AnalyticsView strengths/weaknesses & Bloom stats update accurately
    for (const att of payload.moduleAttempts) {
      await recordTestAttempt({
        ...att,
        ownerId: u.uid
      });
    }

    // Queue all missed questions for tomorrow's 15-min Spaced Repetition Warm-up
    const tomorrow = addDaysIso(todayIso, 1);
    for (const wq of payload.wrongQuestions) {
      const existing = bundle.reviewQueue.find((r) => r.questionId === wq.id);
      await upsertReviewQueueItem({
        ownerId: u.uid,
        questionId: wq.id,
        moduleId: wq.moduleId,
        subjectId: wq.subjectId,
        subSkill: wq.subSkill,
        difficulty: wq.difficulty,
        wrongCount: (existing?.wrongCount ?? 0) + 1,
        correctStreak: 0,
        status: 'due',
        nextReviewDate: tomorrow,
        lastSeenAt: new Date().toISOString()
      });
    }

    const mins = Math.max(15, Math.round(payload.durationSeconds / 60));
    await awardStudyActivity({
      uid: u.uid,
      currentProfile: bundle.profile,
      currentDailyLog: todayLog,
      minutesDelta: mins,
      xpDelta: payload.scorePercent >= 80 ? 150 : 75,
      questionsAnsweredDelta: payload.totalQuestions,
      questionsCorrectDelta: payload.correctCount
    });
  };

  const effectiveJourneyState: JourneyState = useMemo(() => {
    if (user && bundle.journeyState) return bundle.journeyState;
    if (user) return createDefaultJourneyState(user.uid);
    return previewJourney;
  }, [user, bundle.journeyState, previewJourney]);

  const persistJourneyUpdate = async (updater: (current: JourneyState) => JourneyState) => {
    if (auth.currentUser) {
      const uid = auth.currentUser.uid;
      const base = bundle.journeyState ?? createDefaultJourneyState(uid);
      const next = {
        ...updater(base),
        ownerId: uid,
        updatedAt: new Date().toISOString()
      };
      await saveJourneyState(next);
    } else {
      setPreviewJourney((prev) => ({
        ...updater(prev),
        updatedAt: new Date().toISOString()
      }));
    }
  };

  const handleToggleJourneyTask = (dayNumber: number, taskId: string) => {
    const key = `day_${dayNumber}`;
    void persistJourneyUpdate((curr) => {
      const prevTasks = curr.dayTaskChecks[key] ?? [];
      const nextTasks = prevTasks.includes(taskId)
        ? prevTasks.filter((id) => id !== taskId)
        : [...prevTasks, taskId];
      return {
        ...curr,
        dayTaskChecks: {
          ...curr.dayTaskChecks,
          [key]: nextTasks
        }
      };
    });
  };

  const handleToggleJourneyDayCleared = (dayNumber: number) => {
    void persistJourneyUpdate((curr) => {
      const exists = curr.completedDayNumbers.includes(dayNumber);
      const nextDays = exists
        ? curr.completedDayNumbers.filter((d) => d !== dayNumber)
        : [...curr.completedDayNumbers, dayNumber].sort((a, b) => a - b);
      return {
        ...curr,
        completedDayNumbers: nextDays
      };
    });
  };

  const handleClaimJourneyReward = (milestoneId: string) => {
    void persistJourneyUpdate((curr) => ({
      ...curr,
      rewardClaims: {
        ...curr.rewardClaims,
        [milestoneId]: 'requested'
      }
    }));
  };

  const handleSaveCustomRewards = async (customRewards: Record<string, CustomRewardOverride>) => {
    if (auth.currentUser) {
      await persistJourneyUpdate((curr) => ({
        ...curr,
        customRewards
      }));
    } else {
      const u = await ensureSignedInForSave();
      if (!u) {
        // Also update local preview so Mom sees immediate feedback even before sign-in
        setPreviewJourney((prev) => ({
          ...prev,
          customRewards,
          updatedAt: new Date().toISOString()
        }));
        return;
      }
      const base = bundle.journeyState ?? createDefaultJourneyState(u.uid);
      await saveJourneyState({
        ...base,
        ownerId: u.uid,
        customRewards,
        updatedAt: new Date().toISOString()
      });
    }
  };

  const handleFulfillJourneyReward = async (milestoneId: string) => {
    await persistJourneyUpdate((curr) => ({
      ...curr,
      rewardClaims: {
        ...curr.rewardClaims,
        [milestoneId]: 'fulfilled'
      }
    }));
  };

  const handleLaunchJourneyTask = (task: JourneyDailyTask) => {
    if (task.actionType === 'warmup') {
      setActiveTab('warmup');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (task.actionType === 'mock') {
      setActiveTab('mock');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (task.actionType === 'analytics' || task.actionType === 'break') {
      setActiveTab('analytics');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (task.moduleId) {
      const subTab: WorkspaceSubTab =
        task.actionType === 'lesson'
          ? 'lesson'
          : task.actionType === 'games'
            ? 'games'
            : 'exams';
      openModule(task.moduleId, subTab);
      return;
    }
    setActiveTab('curriculum');
  };

  const handleSaveParentSettings = async (updates: Partial<LearnerProfile>) => {
    const u = await ensureSignedInForSave();
    if (!u) return;
    const base = bundle.profile ?? createDefaultProfile(u.uid);
    await saveLearnerProfile({
      ...base,
      ...updates,
      ownerId: u.uid,
      updatedAt: new Date().toISOString()
    });
  };

  const todayMinutes = todayLog?.minutesStudied ?? 0;
  const todayGoalPct = Math.min(
    100,
    Math.round((todayMinutes / Math.max(1, effectiveProfile.dailyGoalMinutes)) * 100)
  );

  const activeModuleInfo = MODULE_MAP[activeModuleId] || MODULES[0];
  const activeSubjectInfo = SUBJECT_MAP[activeModuleInfo.subjectId];
  const activeProgress = bundle.progressByModule[activeModuleInfo.id];

  return (
    <div className="app-shell">
      {/* Top Bar */}
      <header className="top-header">
        <div className="top-header-inner">
          <div
            className="brand-lockup"
            onClick={() => {
              setRoleMode('student');
              setActiveTab('today');
            }}
          >
            <div className="brand-mark">
              <GraduationCap size={23} />
            </div>
            <div>
              <div className="brand-title">Tutor for {effectiveProfile.studentName}</div>
              <div className="brand-sub">แผนสอบเข้า ม.1 · {effectiveProfile.targetSchools}</div>
            </div>
          </div>

          <div className="header-actions">
            <div className="mode-switch" role="tablist" aria-label="เลือกโหมดการใช้งาน">
              <button
                type="button"
                className={`mode-switch-btn ${roleMode === 'student' ? 'active' : ''}`}
                onClick={() => setRoleMode('student')}
              >
                <Sparkles size={15} /> โหมดน้อง
              </button>
              <button
                type="button"
                className={`mode-switch-btn ${roleMode === 'parent' ? 'active' : ''}`}
                onClick={() => setRoleMode('parent')}
              >
                <UserCheck size={15} /> โหมดคุณแม่
              </button>
            </div>

            {authReady &&
              (user ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    {user.displayName || user.email}
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => signOutUser()}
                    title="ออกจากระบบ"
                  >
                    <LogOut size={15} /> ออก
                  </button>
                </div>
              ) : (
                <button type="button" className="btn btn-primary btn-sm" onClick={handleSignInButton}>
                  <LogIn size={15} /> Sign in with Google
                </button>
              ))}
          </div>
        </div>
      </header>

      {/* Primary Navigation (Student Mode) */}
      {roleMode === 'student' && (
        <nav className="primary-nav" aria-label="เมนูหลัก">
          <div className="primary-nav-inner">
            <button
              type="button"
              className={`nav-tab ${activeTab === 'today' ? 'active' : ''}`}
              onClick={() => setActiveTab('today')}
            >
              <CalendarDays size={17} /> แผนวันนี้ (6 เดือน)
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'journey' ? 'active' : ''}`}
              onClick={() => setActiveTab('journey')}
            >
              <Compass size={17} /> แผนที่ความสำเร็จ (182 วัน)
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'curriculum' ? 'active' : ''}`}
              onClick={() => setActiveTab('curriculum')}
            >
              <BookOpen size={17} /> บทเรียน 5 วิชา (30 บท)
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'workspace' ? 'active' : ''}`}
              onClick={() => setActiveTab('workspace')}
            >
              <Gamepad2 size={17} /> ห้องเรียน: {activeModuleInfo.id}
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'warmup' ? 'active' : ''}`}
              onClick={() => setActiveTab('warmup')}
            >
              <RefreshCw size={17} /> คลินิกทวนความจำ
              {diagnostics.dueReviewCount > 0 && (
                <span className="nav-badge">{diagnostics.dueReviewCount}</span>
              )}
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'mock' ? 'active' : ''}`}
              onClick={() => setActiveTab('mock')}
            >
              <Trophy size={17} /> สนามสอบ Mock Exam
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveTab('analytics')}
            >
              <BarChart3 size={17} /> จุดเด่น–จุดด้อย
            </button>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="main-container">
        {authNotice && (
          <div className="alert-banner alert-warning" role="alert">
            <div>{authNotice.text}</div>
            {authNotice.showOpenInBrowser && (
              <a
                href={getStandaloneUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
                style={{ textDecoration: 'none' }}
              >
                <ExternalLink size={14} /> Open in Browser to Sign In
              </a>
            )}
          </div>
        )}

        {!user && authReady && (
          <div className="alert-banner alert-info">
            <div>
              <strong>โหมดทดลองเรียน:</strong> น้องสามารถเปิดดูบทเรียน เล่นเกม และลองปั๊มตราแผนที่ความสำเร็จได้เลย — เมื่อเข้าสู่ระบบด้วย Google ระบบจะบันทึกสถิติและคูปองรางวัลตลอด 6 เดือนให้อัตโนมัติครับ
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleSignInButton}>
              <LogIn size={14} /> Sign in with Google
            </button>
          </div>
        )}

        {/* PARENT MODE */}
        {roleMode === 'parent' ? (
          <ParentDashboard
            profile={effectiveProfile}
            dailyLogs={bundle.dailyLogs}
            diagnostics={diagnostics}
            journeyState={effectiveJourneyState}
            onSaveSettings={handleSaveParentSettings}
            onSaveCustomRewards={handleSaveCustomRewards}
            onFulfillReward={handleFulfillJourneyReward}
            onOpenModule={(id) => openModule(id, 'lesson')}
          />
        ) : (
          <>
            {/* TAB 1: TODAY'S 2-HOUR MISSION & 6-MONTH PLANNER */}
            {activeTab === 'today' && (
              <div>
                <section className="hero-banner">
                  <div>
                    <span className="hero-kicker">
                      <Flame size={14} /> สัปดาห์ที่ {currentWeekNum}/26 · {currentWeekPlan.themeTh}
                    </span>
                    <h1 className="hero-title">ภารกิจติวสนุกวันนี้ของ{effectiveProfile.studentName}</h1>
                    <p className="hero-desc">
                      เป้าหมายสัปดาห์นี้: {currentWeekPlan.goalTh}
                    </p>
                    <div style={{ maxWidth: 420 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: 6 }}>
                        <span>ความคืบหน้าเวลาเรียนวันนี้</span>
                        <strong>
                          {todayMinutes} / {effectiveProfile.dailyGoalMinutes} นาที ({todayGoalPct}%)
                        </strong>
                      </div>
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: `${todayGoalPct}%`, background: 'var(--brand-rose)' }}
                        />
                      </div>
                    </div>
                    <div style={{ marginTop: 14 }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setActiveTab('journey')}
                      >
                        <Compass size={15} /> เปิดแผนที่การเดินทางสู่ความสำเร็จ (Day 1–182) &amp; หีบสมบัติรางวัล 🎁
                      </button>
                    </div>
                  </div>

                  <div className="stat-strip">
                    <div className="stat-tile">
                      <div className="stat-value" style={{ color: '#E11D48' }}>
                        {effectiveProfile.streakDays} 🔥
                      </div>
                      <div className="stat-label">Streak ต่อเนื่อง</div>
                    </div>
                    <div className="stat-tile">
                      <div className="stat-value" style={{ color: '#D97706' }}>
                        Lv.{effectiveProfile.level}
                      </div>
                      <div className="stat-label">{effectiveProfile.xp} XP สะสม</div>
                    </div>
                    <div className="stat-tile">
                      <div className="stat-value" style={{ color: '#2563EB' }}>
                        {daysRemaining} วัน
                      </div>
                      <div className="stat-label">นับถอยหลังวันสอบ</div>
                    </div>
                  </div>
                </section>

                {/* Daily 120-min routine */}
                <section style={{ marginBottom: 28 }}>
                  <div className="section-header">
                    <div>
                      <h2 className="section-title">ตารางเรียน 2 ชั่วโมงประจำวันนี้ (แบ่ง 5 ช่วงสั้นไม่น่าเบื่อ)</h2>
                      <p className="section-sub">
                        เริ่มด้วยทบทวนความจำ 15 นาที เพื่อกันลืมเนื้อหาเก่า แล้วค่อยลุยวิชาหลัก Gifted และสาธิตฯ
                      </p>
                    </div>
                  </div>

                  <div className="routine-list">
                    {todayRoutine.map((block) => {
                      const isWarmupDone = block.actionType === 'warmup' && Boolean(todayLog?.warmupDone);
                      return (
                        <div key={block.id} className="routine-item">
                          <div className="routine-left">
                            <span className="routine-time-badge">
                              <Clock size={12} style={{ display: 'inline', marginRight: 4 }} />
                              {block.minutes} นาที
                            </span>
                            <div>
                              <div style={{ fontWeight: 700, fontSize: '0.98rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span>{block.titleTh}</span>
                                {isWarmupDone && (
                                  <span className="pipeline-chip done">
                                    <CheckCircle2 size={12} /> เสร็จแล้ว
                                  </span>
                                )}
                              </div>
                              <p className="section-sub">{block.descTh}</p>
                            </div>
                          </div>

                          <div>
                            {block.actionType === 'warmup' && (
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() => setActiveTab('warmup')}
                              >
                                <Play size={14} /> เริ่ม Warm-up
                              </button>
                            )}
                            {(block.actionType === 'moduleA' || block.actionType === 'moduleB') &&
                              block.suggestedModuleId && (
                                <button
                                  type="button"
                                  className="btn btn-primary btn-sm"
                                  onClick={() => openModule(block.suggestedModuleId!, 'lesson')}
                                >
                                  <BookOpen size={14} /> เข้าเรียน {block.suggestedModuleId}
                                </button>
                              )}
                            {block.actionType === 'break' && (
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() =>
                                  setBreakTimerSec((cur) => (cur && cur > 0 ? null : 600))
                                }
                              >
                                {breakTimerSec !== null && breakTimerSec > 0
                                  ? `กำลังพัก ${Math.floor(breakTimerSec / 60)}:${String(breakTimerSec % 60).padStart(2, '0')}`
                                  : 'จับเวลาพัก 10 นาที'}
                              </button>
                            )}
                            {block.actionType === 'recap' && (
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => setActiveTab('analytics')}
                              >
                                <BarChart3 size={14} /> ดูกราฟพัฒนาการ
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Quick Playable Modules */}
                <section style={{ marginBottom: 28 }}>
                  <div className="section-header">
                    <div>
                      <h2 className="section-title">
                        บทเรียนพร้อมเรียนทันที {PLAYABLE_MODULE_IDS.length} บท ({getTotalAvailableQuestions().toLocaleString()} ข้อสอบเต็มคลัง)
                      </h2>
                      <p className="section-sub">
                        ครบหลักสูตร 6 เดือน 100% ทั้ง 5 วิชา! ทุกบทมีการ์ดสรุปสไตล์โซเชียล เกมทบทวน 5 ด่าน และข้อสอบ 150 ข้อ (50/50/50) พร้อมเฉลยละเอียด
                      </p>
                    </div>
                  </div>
                  <div className="grid-3">
                    {PLAYABLE_MODULE_IDS.map((mid) => {
                      const m = MODULE_MAP[mid];
                      const s = SUBJECT_MAP[m.subjectId];
                      const p = bundle.progressByModule[mid];
                      const stages = p?.completedGameStages?.length ?? 0;
                      return (
                        <div key={mid} className="module-card">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span
                              className="module-code-tag"
                              style={{ background: s.softBg, color: s.color }}
                            >
                              {m.id} · {s.shortTh}
                            </span>
                            {p?.testsUnlocked ? (
                              <KeyRound size={15} color="#059669" />
                            ) : (
                              <Lock size={14} color="#7A8698" />
                            )}
                          </div>
                          <div style={{ fontWeight: 700, fontSize: '0.94rem', lineHeight: 1.35 }}>
                            {m.shortTitleTh}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                            เกม {stages}/5 ด่าน · คลัง 150 ข้อ · {p?.testsUnlocked ? 'ข้อสอบเปิดแล้ว' : 'ล็อคข้อสอบ'}
                          </div>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ marginTop: 'auto' }}
                            onClick={() => openModule(mid, 'lesson')}
                          >
                            เข้าห้องเรียน
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* 6-Month Roadmap */}
                <section className="surface-card">
                  <div className="section-header">
                    <div>
                      <h2 className="section-title">แผนแม่บท 6 เดือน (26 สัปดาห์ / 360 ชั่วโมง)</h2>
                      <p className="section-sub">คลิกดูรายละเอียดรายเดือนและกดเข้าบทเรียนเป้าหมายได้ทันที</p>
                    </div>
                  </div>

                  <div className="pill-row">
                    {[1, 2, 3, 4, 5, 6].map((month) => (
                      <button
                        key={month}
                        type="button"
                        className={`filter-pill ${selectedMonth === month ? 'active' : ''}`}
                        onClick={() => setSelectedMonth(month)}
                      >
                        เดือนที่ {month}
                      </button>
                    ))}
                  </div>

                  <div className="grid-2">
                    {STUDY_WEEKS.filter((w) => w.month === selectedMonth).map((w) => (
                      <div
                        key={w.week}
                        className="module-card"
                        style={{
                          borderColor: w.week === currentWeekNum ? 'var(--brand-rose)' : undefined
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--brand-rose)' }}>
                            สัปดาห์ที่ {w.week}
                          </strong>
                          {w.week === currentWeekNum && (
                            <span className="pipeline-chip active">สัปดาห์ปัจจุบัน</span>
                          )}
                          {w.isReviewSprint && <span className="pipeline-chip done">โค้งสุดท้าย Mock</span>}
                        </div>
                        <div style={{ fontWeight: 700 }}>{w.themeTh}</div>
                        <p className="section-sub">{w.goalTh}</p>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
                          {w.focusModules.map((fid) => (
                            <button
                              key={fid}
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => openModule(fid, 'lesson')}
                            >
                              {fid}: {MODULE_MAP[fid]?.shortTitleTh}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* TAB 1.5: 182-DAY SUCCESS JOURNEY MAP & MILESTONE REWARDS */}
            {activeTab === 'journey' && (
              <JourneyMapView
                profile={effectiveProfile}
                todayIso={todayIso}
                dailyLogs={bundle.dailyLogs}
                progressByModule={bundle.progressByModule}
                journeyState={effectiveJourneyState}
                onToggleTaskCheck={handleToggleJourneyTask}
                onToggleDayCleared={handleToggleJourneyDayCleared}
                onClaimReward={handleClaimJourneyReward}
                onLaunchTask={handleLaunchJourneyTask}
                onOpenParentRewards={() => {
                  setRoleMode('parent');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {/* TAB 2: 30-MODULE CURRICULUM HUB */}
            {activeTab === 'curriculum' && (
              <div>
                <div className="section-header">
                  <div>
                    <h2 className="section-title">หลักสูตร 5 วิชา (30 บทเรียนหลักสอบเข้า ม.1)</h2>
                    <p className="section-sub">
                      ครบทุกเนื้อหาทั้งแนว Gifted วิทย์–คณิต และ รร.สาธิตฯ พร้อมเส้นทางปลดล็อค บทเรียน → เกม 5 ด่าน → ข้อสอบ 3 ระดับ
                    </p>
                  </div>
                </div>

                <div className="pill-row">
                  <button
                    type="button"
                    className={`filter-pill ${selectedSubject === 'all' ? 'active' : ''}`}
                    onClick={() => setSelectedSubject('all')}
                  >
                    ทั้งหมด (30 บท)
                  </button>
                  {SUBJECTS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`filter-pill ${selectedSubject === s.id ? 'active' : ''}`}
                      onClick={() => setSelectedSubject(s.id)}
                    >
                      {s.nameTh} ({s.moduleCount})
                    </button>
                  ))}
                </div>

                <div className="grid-3">
                  {MODULES.filter(
                    (m) => selectedSubject === 'all' || m.subjectId === selectedSubject
                  ).map((mod) => {
                    const subj = SUBJECT_MAP[mod.subjectId];
                    const p = bundle.progressByModule[mod.id];
                    const playable = isModulePlayable(mod.id);
                    const stages = p?.completedGameStages?.length ?? 0;

                    return (
                      <div key={mod.id} className="module-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span
                            className="module-code-tag"
                            style={{ background: subj.softBg, color: subj.color }}
                          >
                            {mod.id} · {subj.shortTh}
                          </span>
                          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                            สัปดาห์ที่ {mod.scheduledWeek} · {mod.estimatedHours} ชม.
                          </span>
                        </div>

                        <h3 style={{ fontSize: '1.02rem' }}>{mod.titleTh}</h3>
                        <p className="section-sub" style={{ fontSize: '0.84rem' }}>
                          {mod.summaryTh}
                        </p>

                        <div className="pipeline-row">
                          <span className={`pipeline-chip ${p?.lessonCompleted ? 'done' : ''}`}>
                            บทเรียน
                          </span>
                          <span className={`pipeline-chip ${stages >= 5 ? 'done' : stages > 0 ? 'active' : ''}`}>
                            เกม {stages}/5
                          </span>
                          <span className={`pipeline-chip ${p?.easyPassed ? 'done' : ''}`}>
                            ง่าย {p?.easyBestScore ? `${p.easyBestScore}%` : ''}
                          </span>
                          <span className={`pipeline-chip ${p?.mediumPassed ? 'done' : ''}`}>
                            กลาง {p?.mediumBestScore ? `${p.mediumBestScore}%` : ''}
                          </span>
                          <span className={`pipeline-chip ${p?.hardPassed ? 'done' : ''}`}>
                            ยาก {p?.hardBestScore ? `${p.hardBestScore}%` : ''}
                          </span>
                        </div>

                        <div style={{ marginTop: 'auto', paddingTop: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.76rem', color: playable ? '#059669' : '#7A8698', fontWeight: 600 }}>
                            {playable
                              ? `● คลังเต็ม ${getQuestionCountByModule(mod.id).total} ข้อ (50/50/50)`
                              : '○ รอเติมคลังข้อสอบในเฟส 4'}
                          </span>
                          <button
                            type="button"
                            className={`btn btn-sm ${playable ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => openModule(mod.id, 'lesson')}
                          >
                            เปิดบทเรียน
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 3: MODULE WORKSPACE (Lesson -> 5 Games -> 3-Tier Exam) */}
            {activeTab === 'workspace' && (
              <div>
                <div style={{ marginBottom: 16 }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setActiveTab('curriculum')}
                  >
                    <ArrowLeft size={15} /> กลับไปดูบทเรียนทั้งหมด
                  </button>
                </div>

                <div className="surface-card" style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
                    <div>
                      <span
                        className="module-code-tag"
                        style={{
                          background: activeSubjectInfo.softBg,
                          color: activeSubjectInfo.color,
                          marginBottom: 8
                        }}
                      >
                        {activeModuleInfo.id} · วิชา{activeSubjectInfo.nameTh} · สัปดาห์ที่ {activeModuleInfo.scheduledWeek}
                      </span>
                      <h1 style={{ fontSize: '1.45rem', marginBottom: 6 }}>{activeModuleInfo.titleTh}</h1>
                      <p className="section-sub">{activeModuleInfo.summaryTh}</p>
                    </div>
                    <div className="pipeline-row">
                      <span className={`pipeline-chip ${activeProgress?.lessonCompleted ? 'done' : ''}`}>
                        1. บทเรียน
                      </span>
                      <span className={`pipeline-chip ${activeProgress?.testsUnlocked ? 'done' : 'active'}`}>
                        2. เกม {activeProgress?.completedGameStages?.length ?? 0}/5 ด่าน
                      </span>
                      <span className={`pipeline-chip ${activeProgress?.hardPassed ? 'done' : ''}`}>
                        3. สอบ 3 ระดับ
                      </span>
                    </div>
                  </div>

                  {/* Workspace 3-Step Tabs */}
                  <div className="pill-row" style={{ marginTop: 18, marginBottom: 0 }}>
                    <button
                      type="button"
                      className={`filter-pill ${workspaceTab === 'lesson' ? 'active' : ''}`}
                      onClick={() => setWorkspaceTab('lesson')}
                    >
                      <BookOpen size={15} style={{ display: 'inline', marginRight: 6 }} />
                      1. การ์ดบทเรียนสไตล์โซเชียล
                    </button>
                    <button
                      type="button"
                      className={`filter-pill ${workspaceTab === 'games' ? 'active' : ''}`}
                      onClick={() => setWorkspaceTab('games')}
                    >
                      <Gamepad2 size={15} style={{ display: 'inline', marginRight: 6 }} />
                      2. เกมทบทวน 5 ด่าน ({activeProgress?.completedGameStages?.length ?? 0}/5)
                    </button>
                    <button
                      type="button"
                      className={`filter-pill ${workspaceTab === 'exams' ? 'active' : ''}`}
                      onClick={() => setWorkspaceTab('exams')}
                    >
                      {activeProgress?.testsUnlocked ? (
                        <ShieldCheck size={15} style={{ display: 'inline', marginRight: 6 }} />
                      ) : (
                        <Lock size={15} style={{ display: 'inline', marginRight: 6 }} />
                      )}
                      3. แบบทดสอบไล่ระดับ (เกณฑ์ 80%)
                    </button>
                  </div>
                </div>

                {packLoading ? (
                  <div className="game-arena" style={{ textAlign: 'center', padding: '42px 24px' }}>
                    <RefreshCw size={32} color="#E11D48" />
                    <p className="section-sub" style={{ marginTop: 10 }}>
                      กำลังโหลดบทเรียน เกม 5 ด่าน และคลังข้อสอบ 150 ข้อของบท {activeModuleInfo.id}...
                    </p>
                  </div>
                ) : !activePack ? (
                  <div className="game-arena" style={{ textAlign: 'center' }}>
                    <Trophy size={42} color="#D97706" />
                    <h3 style={{ marginTop: 10 }}>บทเรียน {activeModuleInfo.id} อยู่ในคิวจัดทำเนื้อหาเฟสถัดไป</h3>
                    <p className="section-sub" style={{ maxWidth: 540, margin: '8px auto 18px' }}>
                      โครงสร้างทักษะย่อยของบทนี้พร้อมแล้ว: {activeModuleInfo.subSkills.join(' · ')} — ตอนนี้มีบทเรียนเต็มคลัง 150 ข้อพร้อมเรียนแล้วทั้งหมด <strong>{PLAYABLE_MODULE_IDS.length} บท ({getTotalAvailableQuestions().toLocaleString()} ข้อ)</strong>:
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
                      {PLAYABLE_MODULE_IDS.map((pid) => (
                        <button
                          key={pid}
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => openModule(pid, 'lesson')}
                        >
                          เรียนบท {pid}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    {workspaceTab === 'lesson' && (
                      <LessonCarousel
                        cards={activePack.lessonCards}
                        subjectColor={activeSubjectInfo.color}
                        isCompleted={Boolean(activeProgress?.lessonCompleted)}
                        onCompleteLesson={(cnt) => handleCompleteLesson(activeModuleInfo.id, cnt)}
                        onGoToGames={() => setWorkspaceTab('games')}
                      />
                    )}
                    {workspaceTab === 'games' && (
                      <GameArcade
                        games={activePack.games}
                        completedStages={activeProgress?.completedGameStages ?? []}
                        onStageCleared={(stageNum, score) =>
                          handleStageCleared(activeModuleInfo.id, stageNum, score)
                        }
                        onGoToExams={() => setWorkspaceTab('exams')}
                      />
                    )}
                    {workspaceTab === 'exams' && (
                      <TieredExamRunner
                        moduleId={activeModuleInfo.id}
                        questionsByTier={activePack.questions}
                        progress={activeProgress}
                        examMode={effectiveProfile.examMode}
                        onGoToGames={() => setWorkspaceTab('games')}
                        onFinishAttempt={(res) => handleFinishExamAttempt(activeModuleInfo.id, res)}
                      />
                    )}
                  </>
                )}
              </div>
            )}

            {/* TAB 4: WARMUP CLINIC */}
            {activeTab === 'warmup' && (
              <WarmupClinic
                reviewQueue={bundle.reviewQueue}
                warmupDoneToday={Boolean(todayLog?.warmupDone)}
                onCompleteItem={handleCompleteWarmupItem}
                onMarkWarmupDone={handleMarkWarmupDone}
              />
            )}

            {/* TAB 5: TIMED MOCK EXAM SIMULATOR */}
            {activeTab === 'mock' && (
              <MockExamSimulator
                onFinishMockExam={handleFinishMockExam}
                onOpenModule={(id) => openModule(id, 'lesson')}
              />
            )}

            {/* TAB 6: DIAGNOSTICS & STRENGTHS/WEAKNESSES */}
            {activeTab === 'analytics' && (
              <AnalyticsView
                diagnostics={diagnostics}
                progressByModule={bundle.progressByModule}
                attempts={bundle.attempts}
                onOpenModule={(id) => openModule(id, 'lesson')}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default App;
