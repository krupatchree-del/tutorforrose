import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RefreshCw, Sparkles } from 'lucide-react';
import { loadQuestionsForModules } from '../data/contentRegistry';
import { getTodayIso, SUBJECT_MAP } from '../data/curriculum';
import type { ExamQuestion, ReviewQueueItem } from '../types';

interface WarmupClinicProps {
  reviewQueue: ReviewQueueItem[];
  warmupDoneToday: boolean;
  onCompleteItem: (item: ReviewQueueItem | null, question: ExamQuestion, isCorrect: boolean) => Promise<void>;
  onMarkWarmupDone: () => Promise<void>;
}

const FALLBACK_MODULES = ['M1', 'S1', 'E1', 'T1', 'C1'];
const FALLBACK_IDS = ['M1-E-01', 'S1-E-01', 'E1-E-01', 'T1-E-01', 'C1-E-01'];

export const WarmupClinic: React.FC<WarmupClinicProps> = ({
  reviewQueue,
  warmupDoneToday,
  onCompleteItem,
  onMarkWarmupDone
}) => {
  const today = getTodayIso();
  const [questionsMap, setQuestionsMap] = useState<Record<string, ExamQuestion>>({});
  const [loading, setLoading] = useState(true);

  const dueQueueItems = useMemo(
    () => reviewQueue.filter((r) => r.status === 'due' && r.nextReviewDate <= today),
    [reviewQueue, today]
  );

  const moduleIdsKey = useMemo(() => {
    const ids =
      dueQueueItems.length > 0
        ? Array.from(new Set(dueQueueItems.map((r) => r.moduleId)))
        : FALLBACK_MODULES;
    return ids.sort().join(',');
  }, [dueQueueItems]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const ids = moduleIdsKey ? moduleIdsKey.split(',') : FALLBACK_MODULES;
    loadQuestionsForModules(ids)
      .then((map) => {
        if (!cancelled) {
          setQuestionsMap(map);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [moduleIdsKey]);

  const dueEntries = useMemo(() => {
    const due = dueQueueItems
      .filter((r) => Boolean(questionsMap[r.questionId]))
      .map((r) => ({ queueItem: r, question: questionsMap[r.questionId] }));

    if (due.length > 0) return due;

    return FALLBACK_IDS.filter((id) => Boolean(questionsMap[id])).map((id) => ({
      queueItem: null as ReviewQueueItem | null,
      question: questionsMap[id]
    }));
  }, [dueQueueItems, questionsMap]);

  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = dueEntries[idx];
  const isFromQueue = dueEntries.some((d) => d.queueItem !== null);

  const handlePick = async (optIdx: number) => {
    if (selected !== null || !current) return;
    setSelected(optIdx);
    const ok = optIdx === current.question.correctIndex;
    if (ok) setCorrectCount((c) => c + 1);
    await onCompleteItem(current.queueItem, current.question, ok);
  };

  const handleNext = async () => {
    if (idx + 1 < dueEntries.length) {
      setIdx(idx + 1);
      setSelected(null);
    } else {
      setFinished(true);
      await onMarkWarmupDone();
    }
  };

  const restart = () => {
    setIdx(0);
    setSelected(null);
    setCorrectCount(0);
    setFinished(false);
  };

  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <div className="section-header">
        <div>
          <h2 className="section-title">คลินิก Warm-up ทวนความจำ 15 นาทีแรก</h2>
          <p className="section-sub">
            {isFromQueue
              ? `ระบบดึงข้อที่น้องเคยพลาดจำนวน ${dueEntries.length} ข้อ มาทวนซ้ำตามหลัก Spaced Repetition (ตอบถูก 2 รอบติดจะอัปเกรดเป็นจำแม่นแล้ว!)`
              : 'ยังไม่มีข้อผิดค้างในคิว! มาอุ่นเครื่องทวนความจำ 5 วิชา (5 ข้อไว) ก่อนเริ่มเรียนกันเลย'}
          </p>
        </div>
        {warmupDoneToday && (
          <span className="pipeline-chip done">
            <CheckCircle2 size={14} /> ทำ Warm-up วันนี้แล้ว
          </span>
        )}
      </div>

      {loading ? (
        <div className="game-arena" style={{ textAlign: 'center', padding: '42px 24px' }}>
          <RefreshCw size={32} color="#E11D48" />
          <p className="section-sub" style={{ marginTop: 10 }}>
            กำลังเตรียมชุดข้อสอบ Warm-up ทบทวนความจำ...
          </p>
        </div>
      ) : finished || !current ? (
        <div className="game-arena" style={{ textAlign: 'center' }}>
          <Sparkles size={44} color="#059669" />
          <h3 style={{ marginTop: 10 }}>อุ่นเครื่อง Warm-up เสร็จแล้ว! (+40 XP)</h3>
          <p className="section-sub" style={{ margin: '8px 0 18px' }}>
            ตอบถูก {correctCount}/{dueEntries.length} ข้อ · สมองพร้อมรับบทเรียนใหม่ของวันนี้เต็มที่แล้ว!
          </p>
          <button type="button" className="btn btn-secondary" onClick={restart}>
            <RefreshCw size={16} /> ทบทวนอีกรอบ
          </button>
        </div>
      ) : (
        <div className="game-arena">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span
              className="module-code-tag"
              style={{
                background: SUBJECT_MAP[current.question.subjectId].softBg,
                color: SUBJECT_MAP[current.question.subjectId].color
              }}
            >
              {current.question.moduleId} · {SUBJECT_MAP[current.question.subjectId].nameTh}
            </span>
            <span className="routine-time-badge">
              ข้อ {idx + 1} / {dueEntries.length}
            </span>
          </div>

          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 6 }}>
            ทักษะย่อย: {current.question.subSkill}
          </div>
          <div
            style={{
              background: 'var(--bg-subtle)',
              borderRadius: 14,
              padding: 18,
              fontWeight: 600,
              fontSize: '1.02rem',
              marginBottom: 16
            }}
          >
            {current.question.prompt}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {current.question.options.map((opt, oIdx) => {
              let cls = 'choice-btn';
              if (selected !== null) {
                if (oIdx === current.question.correctIndex) cls += ' correct';
                else if (oIdx === selected) cls += ' wrong';
              }
              return (
                <button key={oIdx} type="button" className={cls} onClick={() => handlePick(oIdx)}>
                  <strong>{['ก.', 'ข.', 'ค.', 'ง.'][oIdx]}</strong>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div style={{ marginTop: 14 }}>
              <div
                className={`alert-banner ${selected === current.question.correctIndex ? 'alert-success' : 'alert-danger'}`}
              >
                <div>
                  <strong>{selected === current.question.correctIndex ? 'จำแม่นขึ้นแล้ว!' : 'เก็บไว้ทวนพรุ่งนี้อีกรอบนะ:'}</strong>{' '}
                  {current.question.explanation}
                </div>
              </div>
              <button type="button" className="btn btn-primary" onClick={handleNext}>
                {idx + 1 < dueEntries.length ? 'ข้อถัดไป' : 'เสร็จสิ้น Warm-up วันนี้'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
