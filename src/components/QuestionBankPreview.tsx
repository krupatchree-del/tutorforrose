import React, { useMemo, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Play, Search, X } from 'lucide-react';
import type { DifficultyTier, ExamQuestion } from '../types';

interface QuestionBankPreviewProps {
  moduleId: string;
  moduleTitle: string;
  questionsByTier: Record<DifficultyTier, ExamQuestion[]>;
  initialTier?: DifficultyTier;
  onClose?: () => void;
}

const TIER_LABELS: Record<DifficultyTier, { label: string; color: string }> = {
  easy: { label: 'ง่าย (Easy)', color: '#059669' },
  medium: { label: 'ปานกลาง (Medium)', color: '#D97706' },
  hard: { label: 'ยาก Gifted/สาธิตฯ (Hard)', color: '#E11D48' }
};

export const QuestionBankPreview: React.FC<QuestionBankPreviewProps> = ({
  moduleId,
  moduleTitle,
  questionsByTier,
  initialTier = 'easy',
  onClose
}) => {
  const [tier, setTier] = useState<DifficultyTier>(initialTier);
  const [showAnswers, setShowAnswers] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [subSkillFilter, setSubSkillFilter] = useState<string>('all');
  const [interactiveMode, setInteractiveMode] = useState(false);
  const [pickedByQId, setPickedByQId] = useState<Record<string, number>>({});

  const currentList = questionsByTier[tier] || [];

  const subSkills = useMemo(() => {
    return Array.from(new Set(currentList.map((q) => q.subSkill)));
  }, [currentList]);

  const filtered = useMemo(() => {
    const qLower = searchText.trim().toLowerCase();
    return currentList.filter((q) => {
      if (subSkillFilter !== 'all' && q.subSkill !== subSkillFilter) return false;
      if (!qLower) return true;
      return (
        q.prompt.toLowerCase().includes(qLower) ||
        q.id.toLowerCase().includes(qLower) ||
        q.subSkill.toLowerCase().includes(qLower) ||
        q.sourceStyle.toLowerCase().includes(qLower)
      );
    });
  }, [currentList, searchText, subSkillFilter]);

  return (
    <div className="surface-card" style={{ borderColor: '#fda4af' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 12,
          marginBottom: 14,
          flexWrap: 'wrap'
        }}
      >
        <div>
          <span className="hero-kicker" style={{ marginBottom: 6 }}>
            <Eye size={14} /> โหมดผู้ปกครอง: ตรวจดูตัวอย่างข้อสอบ (ไม่ปลดล็อค/ไม่บันทึกคะแนนของน้อง)
          </span>
          <h3 style={{ fontSize: '1.18rem' }}>
            {moduleId}: {moduleTitle}
          </h3>
        </div>
        {onClose && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            <X size={15} /> ปิดหน้าตัวอย่าง
          </button>
        )}
      </div>

      {/* Tier tabs */}
      <div className="pill-row" style={{ marginBottom: 12 }}>
        {(['easy', 'medium', 'hard'] as DifficultyTier[]).map((t) => {
          const count = questionsByTier[t]?.length ?? 0;
          return (
            <button
              key={t}
              type="button"
              className={`filter-pill ${tier === t ? 'active' : ''}`}
              onClick={() => {
                setTier(t);
                setSubSkillFilter('all');
              }}
            >
              {TIER_LABELS[t].label} ({count} ข้อ)
            </button>
          );
        })}
      </div>

      {/* Controls row */}
      <div
        style={{
          display: 'flex',
          gap: 10,
          flexWrap: 'wrap',
          alignItems: 'center',
          marginBottom: 16
        }}
      >
        <div style={{ position: 'relative', flex: '1 1 220px' }}>
          <Search
            size={15}
            style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
          />
          <input
            type="text"
            className="form-input"
            style={{ width: '100%', paddingLeft: 34 }}
            placeholder="ค้นหาคำในโจทย์ หรือแนวข้อสอบ (เช่น สสวท., สาธิต)..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        <select
          className="form-input"
          value={subSkillFilter}
          onChange={(e) => setSubSkillFilter(e.target.value)}
        >
          <option value="all">ทุกทักษะย่อย ({currentList.length} ข้อ)</option>
          {subSkills.map((sk) => (
            <option key={sk} value={sk}>
              {sk}
            </option>
          ))}
        </select>

        <button
          type="button"
          className={`btn btn-sm ${interactiveMode ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => {
            setInteractiveMode((v) => !v);
            if (!interactiveMode) {
              setShowAnswers(false);
              setPickedByQId({});
            }
          }}
        >
          <Play size={14} /> {interactiveMode ? 'กำลังทดลองกดตอบ' : 'โหมดทดลองกดตอบ'}
        </button>

        {!interactiveMode && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowAnswers((v) => !v)}
          >
            {showAnswers ? <EyeOff size={14} /> : <Eye size={14} />}
            {showAnswers ? 'ซ่อนเฉลย' : 'แสดงเฉลยทุกข้อ'}
          </button>
        )}
      </div>

      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
        แสดง <strong>{filtered.length}</strong> จาก {currentList.length} ข้อ ในระดับ{' '}
        <strong style={{ color: TIER_LABELS[tier].color }}>{TIER_LABELS[tier].label}</strong>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxHeight: 620, overflowY: 'auto', paddingRight: 4 }}>
        {filtered.map((q, idx) => {
          const picked = pickedByQId[q.id];
          const revealAnswer = interactiveMode ? picked !== undefined : showAnswers;
          return (
            <div
              key={q.id}
              style={{
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-soft)',
                borderRadius: 14,
                padding: 16
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 8,
                  flexWrap: 'wrap'
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 700, color: TIER_LABELS[tier].color }}>
                  #{idx + 1} · {q.id} · แนว {q.sourceStyle}
                </span>
                <span className="pipeline-chip">{q.subSkill}</span>
              </div>

              <div style={{ fontWeight: 600, fontSize: '0.97rem', marginBottom: 10 }}>{q.prompt}</div>

              <div className="grid-2" style={{ gap: 8, marginBottom: revealAnswer ? 10 : 0 }}>
                {q.options.map((opt, oIdx) => {
                  const isCorrect = oIdx === q.correctIndex;
                  const isPicked = picked === oIdx;
                  let cls = 'choice-btn';
                  if (revealAnswer && isCorrect) cls += ' correct';
                  else if (interactiveMode && isPicked && !isCorrect) cls += ' wrong';

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      className={cls}
                      style={{ padding: '9px 12px', fontSize: '0.88rem' }}
                      disabled={!interactiveMode}
                      onClick={() => {
                        if (!interactiveMode) return;
                        setPickedByQId((prev) => ({ ...prev, [q.id]: oIdx }));
                      }}
                    >
                      <strong>{['ก.', 'ข.', 'ค.', 'ง.'][oIdx]}</strong>
                      <span style={{ flex: 1 }}>{opt}</span>
                      {revealAnswer && isCorrect && <CheckCircle2 size={15} color="#059669" />}
                    </button>
                  );
                })}
              </div>

              {revealAnswer && (
                <div
                  style={{
                    background: 'var(--accent-emerald-soft)',
                    color: '#065f46',
                    borderRadius: 10,
                    padding: '9px 12px',
                    fontSize: '0.86rem'
                  }}
                >
                  <strong>เฉลย ({['ก.', 'ข.', 'ค.', 'ง.'][q.correctIndex]}):</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
