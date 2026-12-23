import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, Sparkles, Lightbulb } from 'lucide-react';
import type { LessonCard } from '../types';

interface LessonCarouselProps {
  cards: LessonCard[];
  subjectColor: string;
  isCompleted: boolean;
  onCompleteLesson: (cardsCount: number) => Promise<void>;
  onGoToGames: () => void;
}

export const LessonCarousel: React.FC<LessonCarouselProps> = ({
  cards,
  subjectColor,
  isCompleted,
  onCompleteLesson,
  onGoToGames
}) => {
  const [index, setIndex] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [saving, setSaving] = useState(false);

  const card = cards[index];
  const isLast = index === cards.length - 1;

  const go = (next: number) => {
    setIndex(next);
    setShowSolution(false);
  };

  const handleFinish = async () => {
    setSaving(true);
    try {
      await onCompleteLesson(cards.length);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="social-card-frame">
      <div className="story-bars" aria-label="ความคืบหน้าการ์ดบทเรียน">
        {cards.map((c, idx) => (
          <div key={c.id} className={`story-bar ${idx <= index ? 'seen' : ''}`} />
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span
          style={{
            fontSize: '0.8rem',
            fontWeight: 700,
            padding: '4px 12px',
            borderRadius: 99,
            background: `${subjectColor}18`,
            color: subjectColor
          }}
        >
          {card.tag}
        </span>
        {isCompleted && (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: '0.82rem',
              fontWeight: 700,
              color: 'var(--accent-emerald)'
            }}
          >
            <CheckCircle2 size={16} /> อ่านครบแล้ว
          </span>
        )}
      </div>

      <h3 style={{ fontSize: '1.35rem', marginBottom: 12 }}>{card.title}</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem' }}>{card.body}</p>

      <div className="highlight-callout">{card.highlight}</div>

      {card.example && (
        <div className="example-box">
          <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 6 }}>
            ตัวอย่างโจทย์เร็ว:
          </div>
          <p style={{ fontSize: '0.94rem', marginBottom: 10 }}>{card.example.prompt}</p>
          {showSolution ? (
            <div
              style={{
                background: '#fff',
                border: '1px solid var(--border-soft)',
                borderRadius: 10,
                padding: '10px 12px',
                fontSize: '0.92rem',
                color: '#065f46',
                fontWeight: 600
              }}
            >
              เฉลย: {card.example.solution}
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowSolution(true)}
            >
              <Sparkles size={15} /> แตะเพื่อดูวิธีคิดลัด
            </button>
          )}
        </div>
      )}

      {card.tip && (
        <div className="tip-box">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
            <Lightbulb size={16} /> ทริคจำแม่น:
          </span>{' '}
          {card.tip}
        </div>
      )}

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 24,
          gap: 12,
          flexWrap: 'wrap'
        }}
      >
        <button
          type="button"
          className="btn btn-secondary"
          disabled={index === 0}
          onClick={() => go(index - 1)}
        >
          <ChevronLeft size={18} /> การ์ดก่อนหน้า
        </button>

        {!isLast ? (
          <button type="button" className="btn btn-primary" onClick={() => go(index + 1)}>
            การ์ดถัดไป <ChevronRight size={18} />
          </button>
        ) : (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {!isCompleted && (
              <button
                type="button"
                className="btn btn-emerald"
                disabled={saving}
                onClick={handleFinish}
              >
                <CheckCircle2 size={18} />
                {saving ? 'กำลังบันทึก...' : 'จบการอ่านบทเรียน (+30 XP)'}
              </button>
            )}
            <button type="button" className="btn btn-primary" onClick={onGoToGames}>
              ลุยเกมทบทวน 5 ด่าน <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
