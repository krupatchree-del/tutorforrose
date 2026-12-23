import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Eye,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import { MODULE_MAP } from '../data/curriculum';
import { getRequiredQuestionCount, isTierUnlocked } from '../services/firestoreService';
import type {
  DifficultyTier,
  ExamMode,
  ExamQuestion,
  ModuleProgress,
  SubSkillStat,
  TestAttempt
} from '../types';
import { QuestionBankPreview } from './QuestionBankPreview';

interface TieredExamRunnerProps {
  moduleId: string;
  questionsByTier: Record<DifficultyTier, ExamQuestion[]>;
  progress: ModuleProgress | undefined;
  examMode: ExamMode;
  onGoToGames: () => void;
  onFinishAttempt: (result: {
    tier: DifficultyTier;
    mode: ExamMode;
    attempt: Omit<TestAttempt, 'id' | 'ownerId'>;
    answeredIds: string[];
    wrongQuestions: ExamQuestion[];
  }) => Promise<void>;
}

const TIER_INFO: Record<
  DifficultyTier,
  { label: string; subtitle: string; badgeColor: string }
> = {
  easy: {
    label: 'ระดับ 1: พื้นฐานมั่นใจ (Easy)',
    subtitle: 'แนว O-NET ป.6 และพื้นฐานแน่น · ผ่าน ≥ 80% เพื่อปลดล็อคระดับปานกลาง',
    badgeColor: '#059669'
  },
  medium: {
    label: 'ระดับ 2: ประยุกต์สอบเข้า (Medium)',
    subtitle: 'แนวสอบเข้า ม.1 ห้องแข่งขันสูง & รร.สาธิตฯ · ผ่าน ≥ 80% เพื่อปลดล็อคระดับยาก',
    badgeColor: '#D97706'
  },
  hard: {
    label: 'ระดับ 3: พิชิต Gifted & สาธิตฯ (Hard)',
    subtitle: 'โจทย์หลายขั้นตอน แนว สสวท. และห้องเรียนพิเศษ วิทย์–คณิต · ผ่าน ≥ 80% รับ Mastery Crown',
    badgeColor: '#E11D48'
  }
};

export const TieredExamRunner: React.FC<TieredExamRunnerProps> = ({
  moduleId,
  questionsByTier,
  progress,
  examMode,
  onGoToGames,
  onFinishAttempt
}) => {
  const [activeTier, setActiveTier] = useState<DifficultyTier | null>(null);
  const [activeMode, setActiveMode] = useState<ExamMode>(examMode);
  const [sessionQuestions, setSessionQuestions] = useState<ExamQuestion[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [questionStartMs, setQuestionStartMs] = useState<number>(Date.now());
  const [records, setRecords] = useState<
    Array<{ q: ExamQuestion; chosen: number; correct: boolean; sec: number }>
  >([]);
  const [summary, setSummary] = useState<{
    scorePercent: number;
    passed: boolean;
    correctCount: number;
    total: number;
    careless: number;
    conceptGap: number;
    subSkills: Record<string, SubSkillStat>;
  } | null>(null);
  const [saving, setSaving] = useState(false);
  const [parentPreviewTier, setParentPreviewTier] = useState<DifficultyTier | null>(null);

  const testsUnlocked = Boolean(progress?.testsUnlocked);
  const stagesDone = progress?.completedGameStages?.length ?? 0;
  const answeredSet = useMemo(
    () => new Set(progress?.answeredQuestionIds ?? []),
    [progress?.answeredQuestionIds]
  );

  // Prioritize unseen questions first so Rose covers the full 50-question bank naturally
  const startSession = (tier: DifficultyTier, chosenMode: ExamMode) => {
    const bank = questionsByTier[tier] || [];
    const count = getRequiredQuestionCount(chosenMode, bank.length);
    const unseen = bank.filter((q) => !answeredSet.has(q.id)).sort(() => Math.random() - 0.5);
    const seen = bank.filter((q) => answeredSet.has(q.id)).sort(() => Math.random() - 0.5);
    const picked = [...unseen, ...seen].slice(0, count);

    setActiveTier(tier);
    setActiveMode(chosenMode);
    setSessionQuestions(picked);
    setQIdx(0);
    setSelectedOpt(null);
    setRecords([]);
    setSummary(null);
    setQuestionStartMs(Date.now());
  };

  const currentQ = sessionQuestions[qIdx];

  const handleChoose = (optIdx: number) => {
    if (selectedOpt !== null || !currentQ) return;
    const elapsedSec = Math.max(1, Math.round((Date.now() - questionStartMs) / 1000));
    setSelectedOpt(optIdx);
    setRecords((prev) => [
      ...prev,
      {
        q: currentQ,
        chosen: optIdx,
        correct: optIdx === currentQ.correctIndex,
        sec: elapsedSec
      }
    ]);
  };

  const handleNextOrFinish = async () => {
    if (!activeTier) return;
    if (qIdx + 1 < sessionQuestions.length) {
      setQIdx(qIdx + 1);
      setSelectedOpt(null);
      setQuestionStartMs(Date.now());
      return;
    }

    const total = records.length;
    const correctCount = records.filter((r) => r.correct).length;
    const scorePercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passed = scorePercent >= 80;
    const durationSeconds = records.reduce((sum, r) => sum + r.sec, 0);

    const subSkills: Record<string, SubSkillStat> = {};
    const bloomBreakdown: Record<string, { correct: number; total: number }> = {
      recall: { correct: 0, total: 0 },
      comprehension: { correct: 0, total: 0 },
      application: { correct: 0, total: 0 }
    };

    let careless = 0;
    let conceptGap = 0;
    const wrongQuestions: ExamQuestion[] = [];

    for (const rec of records) {
      const sk = rec.q.subSkill;
      if (!subSkills[sk]) {
        subSkills[sk] = { correct: 0, total: 0, avgSec: 0 };
      }
      const prevTotal = subSkills[sk].total;
      subSkills[sk].total += 1;
      if (rec.correct) subSkills[sk].correct += 1;
      subSkills[sk].avgSec = Math.round(
        (subSkills[sk].avgSec * prevTotal + rec.sec) / subSkills[sk].total
      );

      bloomBreakdown[rec.q.bloom].total += 1;
      if (rec.correct) bloomBreakdown[rec.q.bloom].correct += 1;

      if (!rec.correct) {
        wrongQuestions.push(rec.q);
        if (rec.sec < 8) careless += 1;
        else conceptGap += 1;
      }
    }

    setSummary({
      scorePercent,
      passed,
      correctCount,
      total,
      careless,
      conceptGap,
      subSkills
    });

    setSaving(true);
    try {
      await onFinishAttempt({
        tier: activeTier,
        mode: activeMode,
        attempt: {
          moduleId,
          subjectId: sessionQuestions[0]?.subjectId ?? 'math',
          difficulty: activeTier,
          mode: activeMode,
          totalQuestions: total,
          correctCount,
          scorePercent,
          passed,
          durationSeconds,
          subSkillBreakdown: subSkills,
          bloomBreakdown,
          errorPatterns: { careless, conceptGap },
          createdAt: new Date().toISOString()
        },
        answeredIds: records.map((r) => r.q.id),
        wrongQuestions
      });
    } finally {
      setSaving(false);
    }
  };

  const tierStatus = useMemo(() => {
    return {
      easy: {
        unlocked: isTierUnlocked(progress, 'easy'),
        best: progress?.easyBestScore ?? 0,
        passed: Boolean(progress?.easyPassed)
      },
      medium: {
        unlocked: isTierUnlocked(progress, 'medium'),
        best: progress?.mediumBestScore ?? 0,
        passed: Boolean(progress?.mediumPassed)
      },
      hard: {
        unlocked: isTierUnlocked(progress, 'hard'),
        best: progress?.hardBestScore ?? 0,
        passed: Boolean(progress?.hardPassed)
      }
    };
  }, [progress]);

  if (parentPreviewTier) {
    return (
      <QuestionBankPreview
        moduleId={moduleId}
        moduleTitle={MODULE_MAP[moduleId]?.titleTh || moduleId}
        questionsByTier={questionsByTier}
        initialTier={parentPreviewTier}
        onClose={() => setParentPreviewTier(null)}
      />
    );
  }

  if (!testsUnlocked) {
    const totalCount =
      (questionsByTier.easy?.length ?? 0) +
      (questionsByTier.medium?.length ?? 0) +
      (questionsByTier.hard?.length ?? 0);
    return (
      <div className="game-arena" style={{ textAlign: 'center' }}>
        <Lock size={44} color="#D97706" />
        <h3 style={{ marginTop: 12 }}>แบบทดสอบยังล็อคอยู่!</h3>
        <p className="section-sub" style={{ maxWidth: 520, margin: '8px auto 18px' }}>
          ตามกติกาการเรียนรู้ น้องต้องเล่นเกมทบทวนให้ผ่านครบทั้ง <strong>5 ด่าน</strong> ก่อน จึงจะปลดล็อคแบบทดสอบไล่ระดับ (ง่าย → กลาง → ยาก) ได้ครับ
        </p>
        <div style={{ maxWidth: 360, margin: '0 auto 18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: 6 }}>
            <span>ความคืบหน้าเกมทบทวน</span>
            <strong>{stagesDone} / 5 ด่าน</strong>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${(stagesDone / 5) * 100}%`, background: 'var(--accent-amber)' }}
            />
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary" onClick={onGoToGames}>
            กลับไปเล่นเกมทบทวนให้ครบ 5 ด่าน
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setParentPreviewTier('easy')}
          >
            <Eye size={16} /> โหมดคุณแม่: ดูตัวอย่างข้อสอบ &amp; เฉลย ({totalCount} ข้อ)
          </button>
        </div>
      </div>
    );
  }

  if (activeTier && summary) {
    return (
      <div className="game-arena">
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          {summary.passed ? (
            <Award size={48} color="#059669" />
          ) : (
            <TrendingUp size={44} color="#D97706" />
          )}
          <h3 style={{ marginTop: 8 }}>
            {summary.passed
              ? `ผ่านเกณฑ์ 80% แล้ว! (${summary.scorePercent}%)`
              : `ได้ ${summary.scorePercent}% — อีกนิดเดียวจะผ่าน 80%!`}
          </h3>
          <p className="section-sub">
            ตอบถูก {summary.correctCount}/{summary.total} ข้อ ·{' '}
            {saving ? 'กำลังบันทึกผลและอัปเดตจุดเด่น–จุดด้อย...' : 'บันทึกผลลงแดชบอร์ดและส่งข้อที่พลาดเข้าคลินิกทบทวนแล้ว'}
          </p>
        </div>

        <div className="grid-2" style={{ marginBottom: 18 }}>
          <div className="surface-card" style={{ padding: 14 }}>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 8 }}>
              ผลวิเคราะห์ตามทักษะย่อย
            </div>
            {Object.entries(summary.subSkills).map(([skill, st]) => {
              const pct = Math.round((st.correct / st.total) * 100);
              return (
                <div key={skill} style={{ marginBottom: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
                    <span>{skill}</span>
                    <strong style={{ color: pct >= 80 ? 'var(--accent-emerald)' : 'var(--brand-rose)' }}>
                      {pct}% ({st.correct}/{st.total})
                    </strong>
                  </div>
                  <div className="progress-track" style={{ height: 7, marginTop: 4 }}>
                    <div
                      className="progress-fill"
                      style={{
                        width: `${pct}%`,
                        background: pct >= 80 ? 'var(--accent-emerald)' : 'var(--brand-rose)'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="surface-card" style={{ padding: 14 }}>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 8 }}>
              วินิจฉัยลักษณะการทำผิด
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
              • <strong>Careless Error (รีบตอบ &lt; 8 วิ แล้วพลาด):</strong> {summary.careless} ข้อ
            </p>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              • <strong>Concept Gap (ยังไม่แม่นคอนเซ็ปต์):</strong> {summary.conceptGap} ข้อ
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setActiveTier(null);
              setSummary(null);
            }}
          >
            กลับไปหน้าเลือกระดับ
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => startSession(activeTier, activeMode)}
          >
            <RotateCcw size={16} /> สุ่มชุดใหม่จากคลัง 50 ข้อ
          </button>
        </div>
      </div>
    );
  }

  if (activeTier && currentQ) {
    return (
      <div className="game-arena">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
          <span
            style={{
              fontSize: '0.82rem',
              fontWeight: 700,
              color: TIER_INFO[activeTier].badgeColor,
              background: `${TIER_INFO[activeTier].badgeColor}15`,
              padding: '4px 12px',
              borderRadius: 99
            }}
          >
            {TIER_INFO[activeTier].label} · แนว {currentQ.sourceStyle}
          </span>
          <span className="routine-time-badge">
            <Clock size={13} style={{ display: 'inline' }} /> ข้อ {qIdx + 1} / {sessionQuestions.length}
          </span>
        </div>

        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6 }}>
          ทักษะย่อย: {currentQ.subSkill} · รหัส {currentQ.id}
        </div>
        <div
          style={{
            background: 'var(--bg-subtle)',
            borderRadius: 14,
            padding: 18,
            fontSize: '1.03rem',
            fontWeight: 600,
            marginBottom: 16
          }}
        >
          {currentQ.prompt}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {currentQ.options.map((opt, oIdx) => {
            let cls = 'choice-btn';
            if (selectedOpt !== null) {
              if (oIdx === currentQ.correctIndex) cls += ' correct';
              else if (oIdx === selectedOpt) cls += ' wrong';
            }
            return (
              <button key={oIdx} type="button" className={cls} onClick={() => handleChoose(oIdx)}>
                <strong>{['ก.', 'ข.', 'ค.', 'ง.'][oIdx]}</strong>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {selectedOpt !== null && (
          <div style={{ marginTop: 16 }}>
            <div
              className={`alert-banner ${selectedOpt === currentQ.correctIndex ? 'alert-success' : 'alert-danger'}`}
            >
              <div>
                <strong>{selectedOpt === currentQ.correctIndex ? 'ถูกต้อง!' : 'ยังไม่ถูก — ดูเฉลยละเอียด:'}</strong>{' '}
                {currentQ.explanation}
              </div>
            </div>
            <button type="button" className="btn btn-primary" onClick={handleNextOrFinish}>
              {qIdx + 1 < sessionQuestions.length ? 'ข้อถัดไป' : 'ส่งคำตอบและวิเคราะห์จุดเด่น–จุดด้อย'}
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="alert-banner alert-info">
        <div>
          <strong>กติกาปลดล็อคระดับข้อสอบ:</strong> ต้องทำได้ <strong>≥ 80%</strong> ในแต่ละระดับจึงจะขึ้นระดับถัดไปได้ · ระบบสุ่มข้อที่ยังไม่เคยทำก่อนเพื่อให้ฝึกครบทั้งคลัง <strong>50 ข้อ/ระดับ</strong>
        </div>
      </div>

      {(['easy', 'medium', 'hard'] as DifficultyTier[]).map((tier) => {
        const info = TIER_INFO[tier];
        const st = tierStatus[tier];
        const tierList = questionsByTier[tier] || [];
        const bankSize = tierList.length;
        const doneInTier = tierList.filter((q) => answeredSet.has(q.id)).length;
        const coveragePct = bankSize > 0 ? Math.round((doneInTier / bankSize) * 100) : 0;

        return (
          <div key={tier} className="surface-card" style={{ opacity: st.unlocked ? 1 : 0.72 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 320px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 99,
                      background: info.badgeColor
                    }}
                  />
                  <h3>{info.label}</h3>
                  {st.passed && (
                    <span className="pipeline-chip done">
                      <CheckCircle2 size={13} /> ผ่านแล้ว ({st.best}%)
                    </span>
                  )}
                  {!st.unlocked && (
                    <span className="pipeline-chip">
                      <Lock size={13} /> ล็อคอยู่
                    </span>
                  )}
                  {bankSize >= 50 && (
                    <span className="pipeline-chip active">คลังเต็ม {bankSize} ข้อ</span>
                  )}
                </div>
                <p className="section-sub">{info.subtitle}</p>
                <div style={{ marginTop: 10, maxWidth: 380 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>
                    <span>ฝึกไปแล้วในคลัง: {doneInTier}/{bankSize} ข้อ ({coveragePct}%)</span>
                    <span>คะแนนสูงสุด: <strong>{st.best}%</strong></span>
                  </div>
                  <div className="progress-track" style={{ height: 7 }}>
                    <div
                      className="progress-fill"
                      style={{ width: `${coveragePct}%`, background: info.badgeColor }}
                    />
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!st.unlocked || bankSize === 0}
                  onClick={() => startSession(tier, examMode)}
                >
                  <Play size={16} />
                  {st.unlocked
                    ? examMode === 'full_50'
                      ? `เริ่มสอบเต็มคลัง (${Math.min(50, bankSize)} ข้อ)`
                      : `สอบปลดล็อค (${Math.min(20, bankSize)} ข้อ)`
                    : 'ผ่านระดับก่อนหน้า 80%'}
                </button>
                {st.unlocked && examMode === 'unlock_20' && bankSize > 20 && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => startSession(tier, 'full_50')}
                  >
                    <ShieldCheck size={16} /> มาราธอนครบ {bankSize} ข้อ
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setParentPreviewTier(tier)}
                >
                  <Eye size={15} /> ดูตัวอย่างข้อสอบ (คุณแม่)
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
