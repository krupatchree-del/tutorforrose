import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  Play,
  RefreshCw,
  RotateCcw,
  Send,
  Trophy,
  Wrench
} from 'lucide-react';
import { loadModuleContent } from '../data/contentRegistry';
import { MODULES, SUBJECT_MAP, SUBJECTS } from '../data/curriculum';
import type {
  DifficultyTier,
  ExamQuestion,
  SubjectId,
  SubSkillStat,
  TestAttempt
} from '../types';

export interface MockExamFinishPayload {
  presetId: string;
  presetTitle: string;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  durationSeconds: number;
  moduleAttempts: Array<Omit<TestAttempt, 'id' | 'ownerId'>>;
  wrongQuestions: ExamQuestion[];
}

interface MockExamSimulatorProps {
  onFinishMockExam: (payload: MockExamFinishPayload) => Promise<void>;
  onOpenModule: (moduleId: string) => void;
}

interface MockPreset {
  id: 'gifted_60' | 'satit_50' | 'weekly_mini_25';
  title: string;
  badge: string;
  description: string;
  durationMinutes: number;
  targetPercent: number;
  accentColor: string;
  blueprint: Array<{
    subjectId: SubjectId;
    counts: Partial<Record<DifficultyTier, number>>;
  }>;
}

const MOCK_PRESETS: MockPreset[] = [
  {
    id: 'gifted_60',
    title: 'สนามจำลอง: ห้องเรียนพิเศษ Gifted วิทย์–คณิต',
    badge: '60 ข้อ · 90 นาที · แนว สสวท./Gifted',
    description:
      'เน้นหนักคณิต 25 ข้อ + วิทย์ 25 ข้อ + อังกฤษ 10 ข้อ (ระดับกลางและยาก) สุ่มสดจากทุกบทเพื่อวัดความพร้อมเข้าห้องพิเศษ',
    durationMinutes: 90,
    targetPercent: 80,
    accentColor: '#2563EB',
    blueprint: [
      { subjectId: 'math', counts: { medium: 10, hard: 15 } },
      { subjectId: 'science', counts: { medium: 10, hard: 15 } },
      { subjectId: 'english', counts: { medium: 5, hard: 5 } }
    ]
  },
  {
    id: 'satit_50',
    title: 'สนามจำลอง: โรงเรียนสาธิตฯ ครบ 5 วิชา',
    badge: '50 ข้อ · 75 นาที · สมดุลทั้ง 5 วิชา',
    description:
      'คณิต 12 + วิทย์ 12 + อังกฤษ 10 + ไทย 8 + สังคม 8 (ผสมระดับกลางและยาก) ฝึกบริหารเวลาทำข้อสอบ 5 วิชาต่อเนื่อง',
    durationMinutes: 75,
    targetPercent: 80,
    accentColor: '#0D9488',
    blueprint: [
      { subjectId: 'math', counts: { medium: 7, hard: 5 } },
      { subjectId: 'science', counts: { medium: 7, hard: 5 } },
      { subjectId: 'english', counts: { medium: 6, hard: 4 } },
      { subjectId: 'thai', counts: { medium: 5, hard: 3 } },
      { subjectId: 'social', counts: { medium: 5, hard: 3 } }
    ]
  },
  {
    id: 'weekly_mini_25',
    title: 'Mini Mock ประจำสัปดาห์ (แผนวันอาทิตย์)',
    badge: '25 ข้อ · 35 นาที · ครบ 5 วิชา',
    description:
      'ทบทวนรอบด้าน 5 วิชา วิชาละ 5 ข้อ (ผสมง่าย–กลาง–ยาก) สำหรับฝึกจับเวลาทุกวันอาทิตย์ตามแผน 6 เดือน',
    durationMinutes: 35,
    targetPercent: 80,
    accentColor: '#E11D48',
    blueprint: [
      { subjectId: 'math', counts: { easy: 1, medium: 2, hard: 2 } },
      { subjectId: 'science', counts: { easy: 1, medium: 2, hard: 2 } },
      { subjectId: 'english', counts: { easy: 1, medium: 2, hard: 2 } },
      { subjectId: 'thai', counts: { easy: 2, medium: 2, hard: 1 } },
      { subjectId: 'social', counts: { easy: 2, medium: 2, hard: 1 } }
    ]
  }
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MockExamSimulator: React.FC<MockExamSimulatorProps> = ({
  onFinishMockExam,
  onOpenModule
}) => {
  const [activePreset, setActivePreset] = useState<MockPreset | null>(null);
  const [loadingPaper, setLoadingPaper] = useState(false);
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [remainingSec, setRemainingSec] = useState(0);
  const [startedAtMs, setStartedAtMs] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'wrong' | 'all'>('wrong');

  // Countdown timer while exam is active
  useEffect(() => {
    if (!activePreset || submitted || loadingPaper || remainingSec <= 0) return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activePreset, submitted, loadingPaper, remainingSec > 0]);

  // Auto-submit when timer hits 0
  useEffect(() => {
    if (activePreset && !submitted && !loadingPaper && questions.length > 0 && remainingSec === 0) {
      void finalizeExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSec]);

  const startMockExam = async (preset: MockPreset) => {
    setActivePreset(preset);
    setLoadingPaper(true);
    setSubmitted(false);
    setConfirmSubmit(false);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);

    try {
      const neededSubjects = preset.blueprint.map((b) => b.subjectId);
      const targetModules = MODULES.filter((m) => neededSubjects.includes(m.subjectId));
      const packs = await Promise.all(targetModules.map((m) => loadModuleContent(m.id)));

      const poolBySubjectTier: Record<string, ExamQuestion[]> = {};
      for (const pack of packs) {
        if (!pack) continue;
        for (const tier of ['easy', 'medium', 'hard'] as const) {
          for (const q of pack.questions[tier]) {
            const key = `${q.subjectId}:${tier}`;
            if (!poolBySubjectTier[key]) poolBySubjectTier[key] = [];
            poolBySubjectTier[key].push(q);
          }
        }
      }

      const assembled: ExamQuestion[] = [];
      for (const spec of preset.blueprint) {
        for (const tier of ['easy', 'medium', 'hard'] as const) {
          const want = spec.counts[tier] ?? 0;
          if (want <= 0) continue;
          const pool = shuffle(poolBySubjectTier[`${spec.subjectId}:${tier}`] || []);
          assembled.push(...pool.slice(0, want));
        }
      }

      setQuestions(assembled);
      setRemainingSec(preset.durationMinutes * 60);
      setStartedAtMs(Date.now());
    } finally {
      setLoadingPaper(false);
    }
  };

  const finalizeExam = async () => {
    if (!activePreset || submitted || questions.length === 0) return;
    setSubmitted(true);
    setConfirmSubmit(false);

    const durationSeconds = Math.max(
      10,
      Math.min(activePreset.durationMinutes * 60, Math.round((Date.now() - startedAtMs) / 1000))
    );
    const avgSecPerQ = Math.max(1, Math.round(durationSeconds / questions.length));

    let correctCount = 0;
    const wrongQuestions: ExamQuestion[] = [];

    // Group diagnostics per moduleId so every attempt matches Firestore rules & updates module analytics accurately
    const byModule: Record<
      string,
      {
        subjectId: SubjectId;
        total: number;
        correct: number;
        subSkills: Record<string, SubSkillStat>;
        bloom: Record<'recall' | 'comprehension' | 'application', { correct: number; total: number }>;
      }
    > = {};

    for (const q of questions) {
      const chosen = answers[q.id];
      const isCorrect = chosen === q.correctIndex;
      if (isCorrect) correctCount += 1;
      else wrongQuestions.push(q);

      if (!byModule[q.moduleId]) {
        byModule[q.moduleId] = {
          subjectId: q.subjectId,
          total: 0,
          correct: 0,
          subSkills: {},
          bloom: {
            recall: { correct: 0, total: 0 },
            comprehension: { correct: 0, total: 0 },
            application: { correct: 0, total: 0 }
          }
        };
      }
      const bucket = byModule[q.moduleId];
      bucket.total += 1;
      if (isCorrect) bucket.correct += 1;

      if (!bucket.subSkills[q.subSkill]) {
        bucket.subSkills[q.subSkill] = { correct: 0, total: 0, avgSec: avgSecPerQ };
      }
      bucket.subSkills[q.subSkill].total += 1;
      if (isCorrect) bucket.subSkills[q.subSkill].correct += 1;

      bucket.bloom[q.bloom].total += 1;
      if (isCorrect) bucket.bloom[q.bloom].correct += 1;
    }

    const nowIso = new Date().toISOString();
    const moduleAttempts: Array<Omit<TestAttempt, 'id' | 'ownerId'>> = Object.entries(byModule).map(
      ([moduleId, b]) => {
        const pct = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
        return {
          moduleId,
          subjectId: b.subjectId,
          difficulty: 'clinic',
          mode: 'clinic',
          totalQuestions: b.total,
          correctCount: b.correct,
          scorePercent: pct,
          passed: pct >= 80,
          durationSeconds: Math.max(1, Math.round((durationSeconds * b.total) / questions.length)),
          subSkillBreakdown: b.subSkills,
          bloomBreakdown: b.bloom,
          errorPatterns: {
            careless: 0,
            conceptGap: b.total - b.correct
          },
          createdAt: nowIso
        };
      }
    );

    const scorePercent = Math.round((correctCount / questions.length) * 100);
    setSaving(true);
    try {
      await onFinishMockExam({
        presetId: activePreset.id,
        presetTitle: activePreset.title,
        totalQuestions: questions.length,
        correctCount,
        scorePercent,
        durationSeconds,
        moduleAttempts,
        wrongQuestions
      });
    } finally {
      setSaving(false);
    }
  };

  const resultsBreakdown = useMemo(() => {
    if (!submitted || questions.length === 0) return null;
    let totalCorrect = 0;
    const bySubject: Record<SubjectId, { correct: number; total: number }> = {
      math: { correct: 0, total: 0 },
      science: { correct: 0, total: 0 },
      english: { correct: 0, total: 0 },
      thai: { correct: 0, total: 0 },
      social: { correct: 0, total: 0 }
    };
    const byModule: Record<string, { moduleId: string; subjectId: SubjectId; correct: number; total: number }> = {};

    for (const q of questions) {
      const ok = answers[q.id] === q.correctIndex;
      if (ok) totalCorrect += 1;
      bySubject[q.subjectId].total += 1;
      if (ok) bySubject[q.subjectId].correct += 1;

      if (!byModule[q.moduleId]) {
        byModule[q.moduleId] = { moduleId: q.moduleId, subjectId: q.subjectId, correct: 0, total: 0 };
      }
      byModule[q.moduleId].total += 1;
      if (ok) byModule[q.moduleId].correct += 1;
    }

    const scorePercent = Math.round((totalCorrect / questions.length) * 100);
    const weakModules = Object.values(byModule)
      .map((m) => ({ ...m, pct: Math.round((m.correct / m.total) * 100) }))
      .filter((m) => m.pct < 80)
      .sort((a, b) => a.pct - b.pct)
      .slice(0, 5);

    return { totalCorrect, scorePercent, bySubject, weakModules };
  }, [submitted, questions, answers]);

  const formatClock = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Preset Selection Lobby
  if (!activePreset) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="hero-banner" style={{ marginBottom: 0 }}>
          <div>
            <span className="hero-kicker">
              <Trophy size={14} /> สนามสอบจำลองเสมือนจริง · โค้งสุดท้ายเดือนที่ 6
            </span>
            <h1 className="hero-title">Mock Exam จับเวลาจริง สุ่มสดจากคลัง 4,500 ข้อ</h1>
            <p className="hero-desc">
              ฝึกทำข้อสอบข้ามทุกบทเรียนแบบจับเวลาจริง พร้อมกระดาษคำตอบข้ามข้อ–ติดธงทบทวน และวิเคราะห์จุดอ่อนรายวิชาทันทีหลังส่งคำตอบ
            </p>
          </div>
          <div className="stat-strip">
            <div className="stat-tile">
              <div className="stat-value" style={{ color: '#2563EB' }}>4,500</div>
              <div className="stat-label">คลังข้อสอบสุ่มสด</div>
            </div>
            <div className="stat-tile">
              <div className="stat-value" style={{ color: '#0D9488' }}>5 วิชา</div>
              <div className="stat-label">ครบทั้ง 30 บทเรียน</div>
            </div>
            <div className="stat-tile">
              <div className="stat-value" style={{ color: '#E11D48' }}>≥ 80%</div>
              <div className="stat-label">เกณฑ์ลุ้นสอบติด</div>
            </div>
          </div>
        </div>

        <div className="grid-3">
          {MOCK_PRESETS.map((preset) => (
            <div key={preset.id} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span
                className="module-code-tag"
                style={{
                  background: `${preset.accentColor}16`,
                  color: preset.accentColor,
                  alignSelf: 'flex-start'
                }}
              >
                {preset.badge}
              </span>
              <h3 style={{ fontSize: '1.12rem' }}>{preset.title}</h3>
              <p className="section-sub">{preset.description}</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
                {preset.blueprint.map((b) => {
                  const totalSubj =
                    (b.counts.easy ?? 0) + (b.counts.medium ?? 0) + (b.counts.hard ?? 0);
                  const s = SUBJECT_MAP[b.subjectId];
                  return (
                    <span
                      key={b.subjectId}
                      className="pipeline-chip"
                      style={{ background: s.softBg, color: s.color }}
                    >
                      {s.shortTh} {totalSubj} ข้อ
                    </span>
                  );
                })}
              </div>
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: 'auto', background: preset.accentColor }}
                onClick={() => void startMockExam(preset)}
              >
                <Play size={16} /> เริ่มจับเวลาสอบจำลอง
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Loading assembled exam paper
  if (loadingPaper) {
    return (
      <div className="game-arena" style={{ textAlign: 'center', padding: '48px 24px' }}>
        <RefreshCw size={36} color={activePreset.accentColor} />
        <h3 style={{ marginTop: 12 }}>กำลังสุ่มข้อสอบชุดใหม่จากคลัง 4,500 ข้อ...</h3>
        <p className="section-sub" style={{ marginTop: 6 }}>
          กำลังจัดเตรียมกระดาษคำตอบสำหรับ {activePreset.title}
        </p>
      </div>
    );
  }

  // Scorecard & Answer Review
  if (submitted && resultsBreakdown) {
    const passed = resultsBreakdown.scorePercent >= activePreset.targetPercent;
    const reviewList =
      reviewFilter === 'wrong'
        ? questions.filter((q) => answers[q.id] !== q.correctIndex)
        : questions;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="surface-card" style={{ textAlign: 'center' }}>
          <Award size={52} color={passed ? '#059669' : '#D97706'} />
          <h2 style={{ fontSize: '1.6rem', marginTop: 8 }}>
            {passed
              ? `ยอดเยี่ยมมาก! ได้ ${resultsBreakdown.scorePercent}% ผ่านเกณฑ์สอบติด!`
              : `ได้ ${resultsBreakdown.scorePercent}% — ใกล้ถึงเป้า ${activePreset.targetPercent}% แล้ว!`}
          </h2>
          <p className="section-sub" style={{ marginTop: 6 }}>
            {activePreset.title} · ตอบถูก <strong>{resultsBreakdown.totalCorrect}/{questions.length} ข้อ</strong> ·{' '}
            {saving
              ? 'กำลังบันทึกผลเข้ากราฟจุดเด่น–จุดด้อยและส่งข้อผิดเข้าคลินิกทวนความจำ...'
              : 'อัปเดตกราฟจุดเด่น–จุดด้อยและส่งข้อที่พลาดเข้าคลินิกทวนความจำเรียบร้อยแล้ว'}
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setActivePreset(null)}>
              เลือกสนามสอบอื่น
            </button>
            <button type="button" className="btn btn-primary" onClick={() => void startMockExam(activePreset)}>
              <RotateCcw size={16} /> สุ่มข้อสอบชุดใหม่ในสนามนี้
            </button>
          </div>
        </div>

        {/* Per-Subject & Weak Module Diagnostics */}
        <div className="grid-2">
          <div className="surface-card">
            <h3 style={{ marginBottom: 14 }}>คะแนนแยกตามรายวิชา</h3>
            {SUBJECTS.filter((s) => resultsBreakdown.bySubject[s.id].total > 0).map((s) => {
              const st = resultsBreakdown.bySubject[s.id];
              const pct = Math.round((st.correct / st.total) * 100);
              return (
                <div key={s.id} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: 5 }}>
                    <strong style={{ color: s.color }}>{s.nameTh}</strong>
                    <strong>
                      {st.correct}/{st.total} ข้อ ({pct}%)
                    </strong>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%`, background: s.color }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="surface-card">
            <h3 style={{ marginBottom: 12 }}>บทเรียนที่ควรซ่อมด่วนจากการสอบครั้งนี้</h3>
            {resultsBreakdown.weakModules.length === 0 ? (
              <div className="alert-banner alert-success" style={{ marginBottom: 0 }}>
                <div>
                  <CheckCircle2 size={18} style={{ display: 'inline', marginRight: 6 }} />
                  สุดยอดมาก! ทำได้ ≥ 80% ทุกบทเรียนในการสอบจำลองชุดนี้เลยครับ
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {resultsBreakdown.weakModules.map((wm) => {
                  const s = SUBJECT_MAP[wm.subjectId];
                  return (
                    <div
                      key={wm.moduleId}
                      style={{
                        background: 'var(--brand-rose-soft)',
                        borderRadius: 12,
                        padding: '10px 14px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                        flexWrap: 'wrap'
                      }}
                    >
                      <div>
                        <strong style={{ color: '#9f1239' }}>
                          {wm.moduleId} ({s.shortTh}) — ถูก {wm.correct}/{wm.total} ข้อ ({wm.pct}%)
                        </strong>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onOpenModule(wm.moduleId)}
                      >
                        <Wrench size={14} /> ไปทวนบทนี้
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Full Explanation Review */}
        <div className="surface-card">
          <div className="section-header">
            <div>
              <h3>เฉลยละเอียดทุกข้อหลังสอบ</h3>
              <p className="section-sub">ตรวจดูวิธีคิดทีละข้อเพื่อเปลี่ยนจุดพลาดเป็นคะแนนจริงในห้องสอบ</p>
            </div>
            <div className="pill-row" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`filter-pill ${reviewFilter === 'wrong' ? 'active' : ''}`}
                onClick={() => setReviewFilter('wrong')}
              >
                เฉพาะข้อที่พลาด ({questions.length - resultsBreakdown.totalCorrect} ข้อ)
              </button>
              <button
                type="button"
                className={`filter-pill ${reviewFilter === 'all' ? 'active' : ''}`}
                onClick={() => setReviewFilter('all')}
              >
                ดูทั้งหมด ({questions.length} ข้อ)
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {reviewList.map((q) => {
              const qNum = questions.findIndex((item) => item.id === q.id) + 1;
              const chosen = answers[q.id];
              const isCorrect = chosen === q.correctIndex;
              const subj = SUBJECT_MAP[q.subjectId];
              return (
                <div
                  key={q.id}
                  style={{
                    background: 'var(--bg-canvas)',
                    border: `1px solid ${isCorrect ? '#a7f3d0' : '#fecdd3'}`,
                    borderRadius: 14,
                    padding: 16
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, flexWrap: 'wrap', gap: 6 }}>
                    <span className="module-code-tag" style={{ background: subj.softBg, color: subj.color }}>
                      ข้อที่ {qNum} · {q.moduleId} ({subj.shortTh}) · {q.difficulty.toUpperCase()}
                    </span>
                    <span className={`pipeline-chip ${isCorrect ? 'done' : ''}`}>
                      {isCorrect ? 'ตอบถูก' : chosen === undefined ? 'ไม่ได้ตอบ' : `ตอบ ${['ก.', 'ข.', 'ค.', 'ง.'][chosen]} (ผิด)`}
                    </span>
                  </div>
                  <div style={{ fontWeight: 600, marginBottom: 10 }}>{q.prompt}</div>
                  <div style={{ fontSize: '0.88rem', color: '#065f46', background: 'var(--accent-emerald-soft)', padding: '10px 12px', borderRadius: 10 }}>
                    <strong>เฉลย ({['ก.', 'ข.', 'ค.', 'ง.'][q.correctIndex]}): {q.options[q.correctIndex]}</strong>
                    <div style={{ marginTop: 4 }}>{q.explanation}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Active Timed Exam Hall View
  const currentQ = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;
  const isLowTime = remainingSec <= 300;
  const subjInfo = currentQ ? SUBJECT_MAP[currentQ.subjectId] : SUBJECTS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Exam Header Bar */}
      <div className="surface-card" style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{activePreset.title}</div>
            <div className="section-sub">
              ทำไปแล้ว <strong>{answeredCount}/{questions.length} ข้อ</strong> · ติดธง{' '}
              <strong>{Object.values(flagged).filter(Boolean).length} ข้อ</strong>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span
              className="routine-time-badge"
              style={{
                fontSize: '1rem',
                padding: '8px 14px',
                background: isLowTime ? 'var(--brand-rose-soft)' : 'var(--bg-subtle)',
                color: isLowTime ? 'var(--brand-rose)' : 'var(--text-primary)'
              }}
            >
              <Clock size={15} style={{ display: 'inline', marginRight: 6 }} />
              {formatClock(remainingSec)}
            </span>

            <button
              type="button"
              className="btn btn-emerald btn-sm"
              onClick={() => setConfirmSubmit(true)}
            >
              <Send size={15} /> ส่งกระดาษคำตอบ
            </button>
          </div>
        </div>
      </div>

      {confirmSubmit && (
        <div className="alert-banner alert-warning">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlertCircle size={18} />
            <span>
              {unansweredCount > 0
                ? `ยังมีข้อที่ไม่ได้ตอบอีก ${unansweredCount} ข้อ ต้องการส่งกระดาษคำตอบเลยไหมครับ?`
                : 'ตอบครบทุกข้อแล้ว! พร้อมส่งกระดาษคำตอบเพื่อตรวจคะแนนทันทีไหมครับ?'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setConfirmSubmit(false)}>
              กลับไปตรวจต่อ
            </button>
            <button type="button" className="btn btn-emerald btn-sm" onClick={() => void finalizeExam()}>
              ยืนยันส่งกระดาษคำตอบ
            </button>
          </div>
        </div>
      )}

      {/* Main Question + Answer Sheet Palette */}
      <div className="mock-exam-grid">
        {currentQ && (
          <div className="surface-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
              <span className="module-code-tag" style={{ background: subjInfo.softBg, color: subjInfo.color }}>
                ข้อ {currentIdx + 1}/{questions.length} · {subjInfo.nameTh} ({currentQ.moduleId}) · แนว {currentQ.sourceStyle}
              </span>
              <button
                type="button"
                className={`btn btn-sm ${flagged[currentQ.id] ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() =>
                  setFlagged((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                }
              >
                <Flag size={14} /> {flagged[currentQ.id] ? 'ติดธงทบทวนแล้ว' : 'ติดธงไว้กลับมาดู'}
              </button>
            </div>

            <div
              style={{
                background: 'var(--bg-subtle)',
                borderRadius: 14,
                padding: 18,
                fontWeight: 600,
                fontSize: '1.03rem',
                marginBottom: 16
              }}
            >
              {currentQ.prompt}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {currentQ.options.map((opt, oIdx) => {
                const isSelected = answers[currentQ.id] === oIdx;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    className="choice-btn"
                    style={
                      isSelected
                        ? {
                            borderColor: activePreset.accentColor,
                            background: `${activePreset.accentColor}12`,
                            fontWeight: 700
                          }
                        : undefined
                    }
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: oIdx }))}
                  >
                    <strong>{['ก.', 'ข.', 'ค.', 'ง.'][oIdx]}</strong>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20, gap: 10 }}>
              <button
                type="button"
                className="btn btn-secondary"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              >
                ข้อก่อนหน้า
              </button>
              {currentIdx + 1 < questions.length ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                >
                  ข้อถัดไป
                </button>
              ) : (
                <button type="button" className="btn btn-emerald" onClick={() => setConfirmSubmit(true)}>
                  ส่งกระดาษคำตอบ
                </button>
              )}
            </div>
          </div>
        )}

        {/* Interactive Question Navigator */}
        <div className="surface-card" style={{ padding: 16 }}>
          <h4 style={{ marginBottom: 10 }}>กระดาษคำตอบ (แตะข้ามข้อได้)</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = answers[q.id] !== undefined;
              const isFlagged = Boolean(flagged[q.id]);
              let bg = 'var(--bg-subtle)';
              let color = 'var(--text-secondary)';
              if (isFlagged) {
                bg = '#FEF3C7';
                color = '#92400E';
              } else if (isAnswered) {
                bg = '#ECFDF5';
                color = '#065F46';
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  style={{
                    padding: '8px 4px',
                    borderRadius: 8,
                    border: isCurrent ? `2px solid ${activePreset.accentColor}` : '1px solid var(--border-soft)',
                    background: bg,
                    color,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    fontWeight: 700
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <span>🟢 ตอบแล้ว</span>
            <span>🟡 ติดธง</span>
            <span>⚪ ยังไม่ตอบ</span>
          </div>
        </div>
      </div>
    </div>
  );
};
