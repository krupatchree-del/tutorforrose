import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Heart,
  KeyRound,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Swords,
  Zap
} from 'lucide-react';
import type { ModuleGames } from '../types';

interface GameArcadeProps {
  games: ModuleGames;
  completedStages: number[];
  onStageCleared: (stageNum: number, scorePercent: number) => Promise<void>;
  onGoToExams: () => void;
}

const STAGE_META = [
  { num: 1, name: 'Swipe & Sort', desc: 'ใช่หรือมั่ว?' },
  { num: 2, name: 'Speed Match', desc: 'จับคู่สายฟ้า' },
  { num: 3, name: 'Step Builder', desc: 'เรียงวิธีคิด' },
  { num: 4, name: 'Spot the Trap', desc: 'จับโป๊ะจุดหลอก' },
  { num: 5, name: 'Boss Battle', desc: 'ด่านบอสปลดล็อค' }
];

export const GameArcade: React.FC<GameArcadeProps> = ({
  games,
  completedStages,
  onStageCleared,
  onGoToExams
}) => {
  const [activeStage, setActiveStage] = useState<number>(() => {
    for (let s = 1; s <= 5; s++) {
      if (!completedStages.includes(s)) return s;
    }
    return 1;
  });

  const allCleared = STAGE_META.every((s) => completedStages.includes(s.num));

  return (
    <div>
      {allCleared && (
        <div className="alert-banner alert-success">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <KeyRound size={20} />
            <div>
              <strong>ปลดล็อคแบบทดสอบสำเร็จแล้ว!</strong> น้องผ่านเกมทบทวนครบทั้ง 5 ด่านแล้ว สามารถเข้าไปสอบไล่ระดับ ง่าย → กลาง → ยาก ได้เลย!
            </div>
          </div>
          <button type="button" className="btn btn-emerald btn-sm" onClick={onGoToExams}>
            ไปทำแบบทดสอบทันที
          </button>
        </div>
      )}

      <div className="stage-map">
        {STAGE_META.map((s) => {
          const cleared = completedStages.includes(s.num);
          return (
            <button
              key={s.num}
              type="button"
              className={`stage-tile ${cleared ? 'cleared' : ''} ${activeStage === s.num ? 'selected' : ''}`}
              onClick={() => setActiveStage(s.num)}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 5,
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  marginBottom: 4,
                  color: cleared ? 'var(--accent-emerald)' : 'var(--text-primary)'
                }}
              >
                {cleared ? <CheckCircle2 size={15} /> : <span>ด่าน {s.num}</span>}
                <span>{s.name}</span>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{s.desc}</div>
            </button>
          );
        })}
      </div>

      {activeStage === 1 && (
        <Stage1SwipeGame
          data={games.stage1Swipe}
          onClear={async (score) => {
            await onStageCleared(1, score);
          }}
          onNext={() => setActiveStage(2)}
        />
      )}
      {activeStage === 2 && (
        <Stage2MatchGame
          data={games.stage2Match}
          onClear={async (score) => {
            await onStageCleared(2, score);
          }}
          onNext={() => setActiveStage(3)}
        />
      )}
      {activeStage === 3 && (
        <Stage3StepsGame
          data={games.stage3Steps}
          onClear={async (score) => {
            await onStageCleared(3, score);
          }}
          onNext={() => setActiveStage(4)}
        />
      )}
      {activeStage === 4 && (
        <Stage4TrapGame
          data={games.stage4Trap}
          onClear={async (score) => {
            await onStageCleared(4, score);
          }}
          onNext={() => setActiveStage(5)}
        />
      )}
      {activeStage === 5 && (
        <Stage5BossGame
          data={games.stage5Boss}
          onClear={async (score) => {
            await onStageCleared(5, score);
          }}
          onGoToExams={onGoToExams}
        />
      )}
    </div>
  );
};

/* ---------------- STAGE 1: SWIPE & SORT ---------------- */
const Stage1SwipeGame: React.FC<{
  data: ModuleGames['stage1Swipe'];
  onClear: (score: number) => Promise<void>;
  onNext: () => void;
}> = ({ data, onClear, onNext }) => {
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const item = data.items[idx];

  const handleAnswer = (guess: boolean) => {
    if (feedback) return;
    const ok = guess === item.isTrue;
    if (ok) {
      setCorrect((c) => c + 1);
      setCombo((k) => k + 1);
    } else {
      setCombo(0);
    }
    setFeedback({ ok, text: item.explanation });
  };

  const handleNext = async () => {
    if (idx + 1 < data.items.length) {
      setIdx(idx + 1);
      setFeedback(null);
    } else {
      const pct = Math.round((correct / data.items.length) * 100);
      setFinished(true);
      if (pct >= 75) {
        await onClear(pct);
      }
    }
  };

  const reset = () => {
    setIdx(0);
    setCorrect(0);
    setCombo(0);
    setFeedback(null);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((correct / data.items.length) * 100);
    const passed = pct >= 75;
    return (
      <div className="game-arena" style={{ textAlign: 'center' }}>
        <Sparkles size={40} color={passed ? '#059669' : '#D97706'} />
        <h3 style={{ marginTop: 10 }}>
          {passed ? 'ผ่านด่าน 1 แล้ว! (+25 XP)' : 'อีกนิดเดียว! ลองเล่นด่าน 1 อีกรอบนะ'}
        </h3>
        <p style={{ color: 'var(--text-secondary)', margin: '8px 0 18px' }}>
          ได้คะแนน {correct}/{data.items.length} ({pct}%) · เกณฑ์ผ่านด่าน 75%
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          <button type="button" className="btn btn-secondary" onClick={reset}>
            <RotateCcw size={16} /> เล่นอีกครั้ง
          </button>
          {passed && (
            <button type="button" className="btn btn-primary" onClick={onNext}>
              ลุยด่าน 2 ต่อเลย
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="game-arena">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div>
          <h3>{data.title}</h3>
          <p className="section-sub">{data.subtitle}</p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {combo >= 2 && (
            <span className="pipeline-chip active">
              <Flame size={13} /> Combo ×{combo}
            </span>
          )}
          <span className="routine-time-badge">
            {idx + 1} / {data.items.length}
          </span>
        </div>
      </div>

      <div
        style={{
          background: 'var(--bg-subtle)',
          borderRadius: 18,
          padding: '28px 22px',
          textAlign: 'center',
          fontSize: '1.12rem',
          fontWeight: 600,
          marginBottom: 18
        }}
      >
        “{item.statement}”
      </div>

      {!feedback ? (
        <div className="grid-2">
          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: 16, borderColor: '#fda4af', color: '#be123c' }}
            onClick={() => handleAnswer(false)}
          >
            ❌ มั่ว / ไม่จริง
          </button>
          <button
            type="button"
            className="btn btn-emerald"
            style={{ padding: 16 }}
            onClick={() => handleAnswer(true)}
          >
            ✅ ใช่เลย / ถูกต้อง
          </button>
        </div>
      ) : (
        <div>
          <div className={`alert-banner ${feedback.ok ? 'alert-success' : 'alert-danger'}`}>
            <div>
              <strong>{feedback.ok ? 'เยี่ยมมาก! ตอบถูก!' : 'โดนตัวลวงแล้ว!'}</strong> {feedback.text}
            </div>
          </div>
          <button type="button" className="btn btn-primary" onClick={handleNext}>
            {idx + 1 < data.items.length ? 'ข้อถัดไป' : 'สรุปคะแนนด่าน 1'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- STAGE 2: SPEED MATCH ---------------- */
const Stage2MatchGame: React.FC<{
  data: ModuleGames['stage2Match'];
  onClear: (score: number) => Promise<void>;
  onNext: () => void;
}> = ({ data, onClear, onNext }) => {
  const shuffledRight = useMemo(() => {
    return [...data.pairs].sort((a, b) => a.right.localeCompare(b.right));
  }, [data.pairs]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [flashErr, setFlashErr] = useState<string | null>(null);
  const [cleared, setCleared] = useState(false);

  const handleRightClick = async (pairId: string) => {
    if (!selectedLeft || matchedIds.includes(pairId)) return;
    if (selectedLeft === pairId) {
      const next = [...matchedIds, pairId];
      setMatchedIds(next);
      setSelectedLeft(null);
      setFlashErr(null);
      if (next.length === data.pairs.length) {
        const score = Math.max(70, 100 - mistakes * 10);
        setCleared(true);
        await onClear(score);
      }
    } else {
      setMistakes((m) => m + 1);
      setFlashErr('คู่นี้ยังไม่ตรงกันนะ ลองดูคีย์เวิร์ดอีกที!');
    }
  };

  const reset = () => {
    setSelectedLeft(null);
    setMatchedIds([]);
    setMistakes(0);
    setFlashErr(null);
    setCleared(false);
  };

  return (
    <div className="game-arena">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div>
          <h3>{data.title}</h3>
          <p className="section-sub">{data.subtitle} (แตะฝั่งซ้ายแล้วแตะคำตอบฝั่งขวา)</p>
        </div>
        <span className="routine-time-badge">
          <Zap size={13} style={{ display: 'inline' }} /> {matchedIds.length}/{data.pairs.length} คู่
        </span>
      </div>

      {flashErr && <div className="alert-banner alert-warning">{flashErr}</div>}

      {cleared ? (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <Sparkles size={40} color="#059669" />
          <h3 style={{ marginTop: 10 }}>ผ่านด่าน 2 แล้ว! (+25 XP)</h3>
          <p className="section-sub" style={{ margin: '8px 0 18px' }}>
            จับคู่ครบทุกข้อ (พลาด {mistakes} ครั้ง)
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={reset}>
              <RotateCcw size={16} /> เล่นอีกครั้ง
            </button>
            <button type="button" className="btn btn-primary" onClick={onNext}>
              ลุยด่าน 3 ต่อเลย
            </button>
          </div>
        </div>
      ) : (
        <div className="match-grid">
          <div className="match-col">
            {data.pairs.map((p) => {
              const isMatched = matchedIds.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={isMatched}
                  className={`match-card ${selectedLeft === p.id ? 'selected' : ''} ${isMatched ? 'matched' : ''}`}
                  onClick={() => setSelectedLeft(p.id)}
                >
                  {p.left}
                </button>
              );
            })}
          </div>
          <div className="match-col">
            {shuffledRight.map((p) => {
              const isMatched = matchedIds.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={isMatched}
                  className={`match-card ${isMatched ? 'matched' : ''}`}
                  onClick={() => handleRightClick(p.id)}
                >
                  {p.right}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------- STAGE 3: STEP BUILDER ---------------- */
const Stage3StepsGame: React.FC<{
  data: ModuleGames['stage3Steps'];
  onClear: (score: number) => Promise<void>;
  onNext: () => void;
}> = ({ data, onClear, onNext }) => {
  const item = data.items[0];
  const scrambled = useMemo(() => {
    const arr = item.stepsInOrder.map((text, idx) => ({ text, correctIdx: idx }));
    // Deterministic shuffle distinct from sorted order
    return [...arr].sort((a, b) => ((a.correctIdx * 3 + 1) % 4) - ((b.correctIdx * 3 + 1) % 4));
  }, [item.stepsInOrder]);

  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState<'idle' | 'pass' | 'fail'>('idle');

  const toggleStep = (correctIdx: number) => {
    if (checked === 'pass') return;
    setChecked('idle');
    if (picked.includes(correctIdx)) {
      setPicked(picked.filter((x) => x !== correctIdx));
    } else {
      setPicked([...picked, correctIdx]);
    }
  };

  const checkOrder = async () => {
    const isPerfect =
      picked.length === item.stepsInOrder.length &&
      picked.every((val, position) => val === position);
    if (isPerfect) {
      setChecked('pass');
      await onClear(100);
    } else {
      setChecked('fail');
    }
  };

  return (
    <div className="game-arena">
      <h3>{data.title}</h3>
      <p className="section-sub" style={{ marginBottom: 14 }}>
        {item.prompt} (แตะเรียงจากขั้นที่ 1 → {item.stepsInOrder.length})
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
        {scrambled.map((st) => {
          const orderPos = picked.indexOf(st.correctIdx);
          return (
            <button
              key={st.correctIdx}
              type="button"
              className={`choice-btn ${orderPos >= 0 ? 'correct' : ''}`}
              onClick={() => toggleStep(st.correctIdx)}
            >
              <span
                style={{
                  minWidth: 28,
                  height: 28,
                  borderRadius: 99,
                  background: orderPos >= 0 ? 'var(--accent-emerald)' : 'var(--bg-subtle)',
                  color: orderPos >= 0 ? '#fff' : 'var(--text-secondary)',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 700,
                  fontSize: '0.82rem'
                }}
              >
                {orderPos >= 0 ? orderPos + 1 : '?'}
              </span>
              <span>{st.text}</span>
            </button>
          );
        })}
      </div>

      {checked === 'fail' && (
        <div className="alert-banner alert-warning">
          ลำดับยังไม่เป๊ะนะ! แตะยกเลิกแล้วลองเรียงใหม่ตั้งแต่เหตุไปหาผลดูอีกที
        </div>
      )}

      {checked === 'pass' ? (
        <div>
          <div className="alert-banner alert-success">
            <div>
              <strong>ถูกต้องเป๊ะ 100%! ผ่านด่าน 3 แล้ว (+25 XP)</strong> {item.explanation}
            </div>
          </div>
          <button type="button" className="btn btn-primary" onClick={onNext}>
            ลุยด่าน 4 (จับโป๊ะจุดหลอก)
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setPicked([]);
              setChecked('idle');
            }}
          >
            ล้างลำดับ
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={picked.length < item.stepsInOrder.length}
            onClick={checkOrder}
          >
            ตรวจลำดับวิธีคิด
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- STAGE 4: SPOT THE TRAP ---------------- */
const Stage4TrapGame: React.FC<{
  data: ModuleGames['stage4Trap'];
  onClear: (score: number) => Promise<void>;
  onNext: () => void;
}> = ({ data, onClear, onNext }) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const item = data.items[idx];

  const pick = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === item.correctIndex) {
      setCorrect((c) => c + 1);
    }
  };

  const next = async () => {
    if (idx + 1 < data.items.length) {
      setIdx(idx + 1);
      setSelected(null);
    } else {
      const pct = Math.round((correct / data.items.length) * 100);
      setDone(true);
      if (pct >= 80) {
        await onClear(pct);
      }
    }
  };

  const reset = () => {
    setIdx(0);
    setSelected(null);
    setCorrect(0);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((correct / data.items.length) * 100);
    const passed = pct >= 80;
    return (
      <div className="game-arena" style={{ textAlign: 'center' }}>
        <ShieldAlert size={40} color={passed ? '#059669' : '#D97706'} />
        <h3 style={{ marginTop: 10 }}>
          {passed ? 'จับโป๊ะจุดหลอกสำเร็จ! ผ่านด่าน 4 (+30 XP)' : 'ลองจับโป๊ะใหม่อีกรอบนะ!'}
        </h3>
        <p className="section-sub" style={{ margin: '8px 0 18px' }}>
          จับผิดถูก {correct}/{data.items.length} ข้อ ({pct}%)
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          <button type="button" className="btn btn-secondary" onClick={reset}>
            <RotateCcw size={16} /> เล่นอีกครั้ง
          </button>
          {passed && (
            <button type="button" className="btn btn-primary" onClick={onNext}>
              เข้าสู่ด่าน 5: Boss Battle!
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="game-arena">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <div>
          <h3>{data.title}</h3>
          <p className="section-sub">{data.subtitle}</p>
        </div>
        <span className="routine-time-badge">
          {idx + 1}/{data.items.length}
        </span>
      </div>

      <div style={{ background: 'var(--bg-subtle)', padding: 16, borderRadius: 14, marginBottom: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 6 }}>{item.scenario}</div>
        <div style={{ color: '#9f1239', fontWeight: 600 }}>คำอ้างที่น่าสงสัย: “{item.flawedClaim}”</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {item.options.map((opt, oIdx) => {
          let cls = 'choice-btn';
          if (selected !== null) {
            if (oIdx === item.correctIndex) cls += ' correct';
            else if (oIdx === selected) cls += ' wrong';
          }
          return (
            <button key={oIdx} type="button" className={cls} onClick={() => pick(oIdx)}>
              <strong>{['ก.', 'ข.', 'ค.', 'ง.'][oIdx]}</strong>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div style={{ marginTop: 14 }}>
          <div className={`alert-banner ${selected === item.correctIndex ? 'alert-success' : 'alert-danger'}`}>
            <div>
              <strong>{selected === item.correctIndex ? 'ตาไวมาก!' : 'ยังไม่ตรงจุดหลอก!'}</strong> {item.explanation}
            </div>
          </div>
          <button type="button" className="btn btn-primary" onClick={next}>
            {idx + 1 < data.items.length ? 'ข้อถัดไป' : 'สรุปผลด่าน 4'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- STAGE 5: BOSS BATTLE ---------------- */
const Stage5BossGame: React.FC<{
  data: ModuleGames['stage5Boss'];
  onClear: (score: number) => Promise<void>;
  onGoToExams: () => void;
}> = ({ data, onClear, onGoToExams }) => {
  const [idx, setIdx] = useState(0);
  const [hp, setHp] = useState(3);
  const [correct, setCorrect] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const q = data.questions[idx];
  const bossHpPct = Math.max(0, Math.round(((data.questions.length - correct) / data.questions.length) * 100));

  const pick = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === q.correctIndex) {
      setCorrect((c) => c + 1);
    } else {
      setHp((h) => Math.max(0, h - 1));
    }
  };

  const next = async () => {
    if (hp <= 0) {
      setStatus('lost');
      return;
    }
    if (idx + 1 < data.questions.length) {
      setIdx(idx + 1);
      setSelected(null);
    } else {
      const pct = Math.round((correct / data.questions.length) * 100);
      if (pct >= 75) {
        setStatus('won');
        await onClear(pct);
      } else {
        setStatus('lost');
      }
    }
  };

  const reset = () => {
    setIdx(0);
    setHp(3);
    setCorrect(0);
    setSelected(null);
    setStatus('playing');
  };

  if (status === 'won') {
    return (
      <div className="game-arena" style={{ textAlign: 'center' }}>
        <KeyRound size={44} color="#059669" />
        <h3 style={{ marginTop: 10 }}>โค่นบอส “{data.bossName}” สำเร็จ! (+50 XP)</h3>
        <p className="section-sub" style={{ margin: '8px 0 18px' }}>
          ตอบถูก {correct}/{data.questions.length} ข้อ · เหลือหัวใจ {hp}/3 ดวง
        </p>
        <button type="button" className="btn btn-emerald" onClick={onGoToExams}>
          เปิดประตูสู่แบบทดสอบไล่ระดับ (ง่าย → กลาง → ยาก)
        </button>
      </div>
    );
  }

  if (status === 'lost') {
    return (
      <div className="game-arena" style={{ textAlign: 'center' }}>
        <Swords size={42} color="#E11D48" />
        <h3 style={{ marginTop: 10 }}>พลังหัวใจหมดก่อน! ลองท้าสู้บอสอีกรอบนะ</h3>
        <p className="section-sub" style={{ margin: '8px 0 18px' }}>
          บอสแพ้ทางคนรอบคอบ — อ่านการ์ดสรุปทวนแป๊บเดียวแล้วมาสู้ใหม่ได้เลย!
        </p>
        <button type="button" className="btn btn-primary" onClick={reset}>
          <RotateCcw size={16} /> ท้าสู้บอสอีกครั้ง
        </button>
      </div>
    );
  }

  return (
    <div className="game-arena">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Swords size={20} color="#E11D48" /> {data.bossName}
          </h3>
          <p className="section-sub">{data.subtitle}</p>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {[1, 2, 3].map((n) => (
            <Heart
              key={n}
              size={22}
              fill={n <= hp ? '#E11D48' : 'none'}
              color={n <= hp ? '#E11D48' : '#CBD5E1'}
            />
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 4 }}>
          <span>พลังชีวิตบอส (Boss HP)</span>
          <span>{bossHpPct}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${bossHpPct}%`, background: '#E11D48' }} />
        </div>
      </div>

      <div style={{ background: 'var(--bg-subtle)', padding: 18, borderRadius: 14, fontWeight: 600, marginBottom: 14 }}>
        ข้อ {idx + 1}/{data.questions.length}: {q.prompt}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {q.options.map((opt, oIdx) => {
          let cls = 'choice-btn';
          if (selected !== null) {
            if (oIdx === q.correctIndex) cls += ' correct';
            else if (oIdx === selected) cls += ' wrong';
          }
          return (
            <button key={oIdx} type="button" className={cls} onClick={() => pick(oIdx)}>
              <strong>{['ก.', 'ข.', 'ค.', 'ง.'][oIdx]}</strong>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div style={{ marginTop: 14 }}>
          <div className={`alert-banner ${selected === q.correctIndex ? 'alert-success' : 'alert-danger'}`}>
            <div>
              <strong>{selected === q.correctIndex ? 'โจมตีบอสเข้าเป้า!' : 'โดนบอสสวนกลับ (-1 หัวใจ)!'}</strong>{' '}
              {q.explanation}
            </div>
          </div>
          <button type="button" className="btn btn-primary" onClick={next}>
            {idx + 1 < data.questions.length && hp > 0 ? 'โจมตีรอบถัดไป' : 'ดูผล Boss Battle'}
          </button>
        </div>
      )}
    </div>
  );
};
