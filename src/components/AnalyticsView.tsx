import React from 'react';
import {
  AlertTriangle,
  Award,
  Brain,
  CheckCircle2,
  Target,
  TrendingUp,
  Wrench
} from 'lucide-react';
import { MODULES, SUBJECT_MAP, SUBJECTS } from '../data/curriculum';
import type { DiagnosticSummary } from '../services/firestoreService';
import type { ModuleProgress, TestAttempt } from '../types';
import { RadarChart } from './RadarChart';

interface AnalyticsViewProps {
  diagnostics: DiagnosticSummary;
  progressByModule: Record<string, ModuleProgress>;
  attempts: TestAttempt[];
  onOpenModule: (moduleId: string) => void;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  diagnostics,
  progressByModule,
  attempts,
  onOpenModule
}) => {
  const getHeatColor = (p: ModuleProgress | undefined) => {
    if (!p) return { bg: '#F3EFE8', border: '#E6DFD5', text: '#7A8698', label: 'ยังไม่เริ่ม' };
    if (p.hardPassed) return { bg: '#ECFDF5', border: '#A7F3D0', text: '#047857', label: 'เชี่ยวชาญ 3 ระดับ' };
    if (p.mediumPassed || p.easyPassed) {
      return { bg: '#FFFBEB', border: '#FDE68A', text: '#B45309', label: 'กำลังไต่ระดับ' };
    }
    if (p.testsUnlocked || p.completedGameStages.length > 0 || p.lessonCompleted) {
      return { bg: '#EFF6FF', border: '#BFDBFE', text: '#1D4ED8', label: 'กำลังเรียน' };
    }
    return { bg: '#F3EFE8', border: '#E6DFD5', text: '#7A8698', label: 'ยังไม่เริ่ม' };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <h2 className="section-title">วิเคราะห์พัฒนาการรอบด้าน &amp; จุดเด่น–จุดด้อย</h2>
          <p className="section-sub">
            วัดความพร้อมแยกสนามสอบ <strong>ห้อง Gifted วิทย์–คณิต</strong> และ <strong>รร.สาธิตฯ</strong> ครบ 5 มิติ
          </p>
        </div>
      </div>

      {/* Top readiness + Radar */}
      <div className="grid-2">
        <div className="surface-card">
          <h3 style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Target size={19} color="#E11D48" /> เรดาร์ความพร้อม 5 วิชา
          </h3>
          <RadarChart values={diagnostics.subjectReadiness} />
        </div>

        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <h3 style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              <TrendingUp size={19} color="#2563EB" /> ดัชนีความพร้อมแยกเป้าหมายสอบ
            </h3>

            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <strong>เป้าหมาย 1: ห้อง Gifted วิทย์–คณิต</strong>
                <strong style={{ color: '#2563EB' }}>{diagnostics.giftedReadiness}%</strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${diagnostics.giftedReadiness}%`, background: '#2563EB' }}
                />
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                ถ่วงน้ำหนัก วิทย์ 35% + คณิต 35% + อังกฤษ 20% + ไทย/สังคม 10%
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <strong>เป้าหมาย 2: โรงเรียนสาธิตฯ (ครบ 5 วิชา)</strong>
                <strong style={{ color: '#0D9488' }}>{diagnostics.satitReadiness}%</strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${diagnostics.satitReadiness}%`, background: '#0D9488' }}
                />
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                ถ่วงน้ำหนักสมดุลทั้ง 5 วิชา (คณิต 25% วิทย์ 25% อังกฤษ 20% ไทย 15% สังคม 15%)
              </div>
            </div>
          </div>

          <div className="stat-strip">
            <div className="stat-tile">
              <div className="stat-value">{diagnostics.unlockedTestsCount}/30</div>
              <div className="stat-label">ปลดล็อคข้อสอบ</div>
            </div>
            <div className="stat-tile">
              <div className="stat-value">{diagnostics.completedModulesCount}/30</div>
              <div className="stat-label">เชี่ยวชาญครบ 3 ระดับ</div>
            </div>
            <div className="stat-tile">
              <div className="stat-value">{attempts.length}</div>
              <div className="stat-label">ครั้งที่สอบทั้งหมด</div>
            </div>
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid-2">
        <div className="surface-card">
          <h3 style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-emerald)' }}>
            <Award size={20} /> จุดเด่นที่ทำได้ดี (≥ 80%)
          </h3>
          {diagnostics.strengths.length === 0 ? (
            <p className="section-sub">
              เริ่มทำแบบทดสอบในบทเรียนเพื่อเก็บข้อมูลจุดเด่นรายทักษะย่อยของน้องครับ
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {diagnostics.strengths.map((s) => (
                <div
                  key={`${s.moduleId}-${s.subSkill}`}
                  style={{
                    background: 'var(--accent-emerald-soft)',
                    borderRadius: 12,
                    padding: '12px 14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                      [{s.moduleId}] {s.subSkill}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#047857' }}>
                      {SUBJECT_MAP[s.subjectId].nameTh} · ฝึกแล้ว {s.total} ข้อ · เฉลี่ย {s.avgSec} วิ/ข้อ
                    </div>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#047857' }}>
                    {s.accuracy}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="surface-card">
          <h3 style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--brand-rose)' }}>
            <AlertTriangle size={20} /> จุดด้อยที่ต้องซ่อมด่วน (&lt; 80%)
          </h3>
          {diagnostics.weaknesses.length === 0 ? (
            <p className="section-sub">
              {attempts.length === 0
                ? 'เมื่อน้องเริ่มทำแบบทดสอบ ระบบจะระบุจุดด้อยระดับทักษะย่อยพร้อมปุ่มซ่อมทันทีตรงนี้ครับ'
                : 'ยอดเยี่ยมมาก! ยังไม่พบทักษะย่อยที่ต่ำกว่า 80% เลยครับ'}
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {diagnostics.weaknesses.map((w) => (
                <div
                  key={`${w.moduleId}-${w.subSkill}`}
                  style={{
                    background: 'var(--brand-rose-soft)',
                    borderRadius: 12,
                    padding: '12px 14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    flexWrap: 'wrap'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#9f1239' }}>
                      [{w.moduleId}] {w.subSkill}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#be123c' }}>
                      แม่นยำ {w.accuracy}% ({w.total} ข้อ) · เฉลี่ย {w.avgSec} วิ/ข้อ
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onOpenModule(w.moduleId)}
                  >
                    <Wrench size={14} /> ซ่อมบทนี้ทันที
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bloom & Mistake Patterns */}
      <div className="grid-2">
        <div className="surface-card">
          <h3 style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Brain size={19} color="#4F46E5" /> ระดับทักษะการคิด (Cognitive Profile)
          </h3>
          {[
            { key: 'recall' as const, label: '1. ความจำพื้นฐาน (Recall)', color: '#0D9488' },
            { key: 'comprehension' as const, label: '2. ความเข้าใจหลักการ (Comprehension)', color: '#2563EB' },
            { key: 'application' as const, label: '3. การประยุกต์–วิเคราะห์แนว Gifted (Application)', color: '#E11D48' }
          ].map((row) => {
            const st = diagnostics.bloomStats[row.key];
            return (
              <div key={row.key} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: 5 }}>
                  <span>{row.label}</span>
                  <strong>
                    {st.total > 0 ? `${st.pct}% (${st.correct}/${st.total})` : 'ยังไม่มีข้อมูล'}
                  </strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${st.pct}%`, background: row.color }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="surface-card">
          <h3 style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <CheckCircle2 size={19} color="#D97706" /> วินิจฉัยสาเหตุการทำผิด
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ background: 'var(--accent-amber-soft)', padding: 14, borderRadius: 12 }}>
              <div style={{ fontWeight: 700, color: '#92400e' }}>
                Careless Error (ตอบไว &lt; 8 วิ แล้วพลาด): {diagnostics.errorPatterns.careless} ข้อ
              </div>
              <div style={{ fontSize: '0.82rem', color: '#92400e' }}>
                คำแนะนำ: ฝึกอ่านคำถามให้จบประโยคและเช็กตัวลวง (เช่น "ข้อใดไม่ถูกต้อง") ก่อนกดตอบ
              </div>
            </div>
            <div style={{ background: 'var(--accent-blue-soft)', padding: 14, borderRadius: 12 }}>
              <div style={{ fontWeight: 700, color: '#1e40af' }}>
                Concept Gap (คิดนานแล้วยังพลาด): {diagnostics.errorPatterns.conceptGap} ข้อ
              </div>
              <div style={{ fontSize: '0.82rem', color: '#1e40af' }}>
                คำแนะนำ: กลับไปอ่านการ์ดสรุป + ทบทวนข้อที่พลาดในคลินิก Warm-up 15 นาทีทุกวัน
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 30-Module Mastery Heatmap */}
      <div className="surface-card">
        <div className="section-header">
          <div>
            <h3>แผนที่ความร้อน 30 บทเรียนหลัก (คลิกเพื่อเปิดบทเรียน)</h3>
            <p className="section-sub">ติดตามสถานะครบทั้ง 5 วิชาในแผน 6 เดือน</p>
          </div>
          <div style={{ display: 'flex', gap: 10, fontSize: '0.78rem', flexWrap: 'wrap' }}>
            {SUBJECTS.map((s) => (
              <span key={s.id} style={{ color: s.color, fontWeight: 700 }}>
                ● {s.shortTh} ({s.moduleCount})
              </span>
            ))}
          </div>
        </div>

        <div className="heatmap-grid">
          {MODULES.map((m) => {
            const p = progressByModule[m.id];
            const heat = getHeatColor(p);
            const subj = SUBJECT_MAP[m.subjectId];
            return (
              <button
                key={m.id}
                type="button"
                className="heat-cell"
                style={{
                  background: heat.bg,
                  borderColor: heat.border,
                  textAlign: 'left'
                }}
                onClick={() => onOpenModule(m.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: subj.color, fontSize: '0.82rem' }}>
                    {m.id}
                  </span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, color: heat.text }}>
                    {p ? `เกม ${p.completedGameStages.length}/5` : 'W' + m.scheduledWeek}
                  </span>
                </div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                  {m.shortTitleTh}
                </div>
                <div style={{ fontSize: '0.72rem', color: heat.text, marginTop: 4 }}>{heat.label}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
