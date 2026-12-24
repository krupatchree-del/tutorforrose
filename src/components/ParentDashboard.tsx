import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Eye,
  Gift,
  HeartHandshake,
  RefreshCw,
  Save,
  Settings,
  Sparkles,
  Ticket,
  Trophy
} from 'lucide-react';
import { loadModuleContent, PLAYABLE_MODULE_IDS } from '../data/contentRegistry';
import { addDaysIso, getCurrentWeekNumber, getDaysRemaining, getTodayIso, MODULE_MAP, SUBJECT_MAP } from '../data/curriculum';
import { JOURNEY_MILESTONES } from '../data/journeyMap';
import type { DiagnosticSummary } from '../services/firestoreService';
import type {
  CustomRewardOverride,
  DailyLog,
  ExamMode,
  JourneyState,
  LearnerProfile,
  ModuleContentPack
} from '../types';
import { QuestionBankPreview } from './QuestionBankPreview';

interface ParentDashboardProps {
  profile: LearnerProfile;
  dailyLogs: Record<string, DailyLog>;
  diagnostics: DiagnosticSummary;
  journeyState: JourneyState;
  onSaveSettings: (updates: Partial<LearnerProfile>) => Promise<void>;
  onSaveCustomRewards: (customRewards: Record<string, CustomRewardOverride>) => Promise<void>;
  onFulfillReward: (milestoneId: string) => Promise<void>;
  onOpenModule: (moduleId: string) => void;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  profile,
  dailyLogs,
  diagnostics,
  journeyState,
  onSaveSettings,
  onSaveCustomRewards,
  onFulfillReward,
  onOpenModule
}) => {
  const [studentName, setStudentName] = useState(profile.studentName);
  const [targetSchools, setTargetSchools] = useState(profile.targetSchools);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(profile.dailyGoalMinutes);
  const [examMode, setExamMode] = useState<ExamMode>(profile.examMode);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const [rewardDrafts, setRewardDrafts] = useState<Record<string, CustomRewardOverride>>({});
  const [rewardsEditorOpen, setRewardsEditorOpen] = useState<boolean>(true);
  const [savingRewards, setSavingRewards] = useState(false);
  const [rewardsSavedNotice, setRewardsSavedNotice] = useState(false);

  const [previewModuleId, setPreviewModuleId] = useState<string>('M1');
  const [previewOpen, setPreviewOpen] = useState<boolean>(true);
  const [previewPack, setPreviewPack] = useState<ModuleContentPack | null>(null);
  const [previewLoading, setPreviewLoading] = useState<boolean>(false);

  useEffect(() => {
    setStudentName(profile.studentName);
    setTargetSchools(profile.targetSchools);
    setDailyGoalMinutes(profile.dailyGoalMinutes);
    setExamMode(profile.examMode);
  }, [profile]);

  useEffect(() => {
    const next: Record<string, CustomRewardOverride> = {};
    for (const m of JOURNEY_MILESTONES) {
      const ov = journeyState.customRewards[m.id];
      next[m.id] = {
        rewardTitle: ov?.rewardTitle || m.defaultRewardTitle,
        wishRight: ov?.wishRight || m.defaultWishRight
      };
    }
    setRewardDrafts(next);
  }, [journeyState.customRewards]);

  useEffect(() => {
    if (!previewOpen) return;
    let cancelled = false;
    setPreviewLoading(true);
    loadModuleContent(previewModuleId)
      .then((pack) => {
        if (!cancelled) {
          setPreviewPack(pack);
          setPreviewLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setPreviewLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [previewModuleId, previewOpen]);

  const last14Days = useMemo(() => {
    const today = getTodayIso();
    const list: Array<{ date: string; shortLabel: string; minutes: number }> = [];
    for (let i = 13; i >= 0; i--) {
      const d = addDaysIso(today, -i);
      const log = dailyLogs[d];
      list.push({
        date: d,
        shortLabel: d.slice(5),
        minutes: log?.minutesStudied ?? 0
      });
    }
    return list;
  }, [dailyLogs]);

  const avgDailyMinutes = Math.round(
    last14Days.reduce((s, x) => s + x.minutes, 0) / last14Days.length
  );
  const currentWeek = getCurrentWeekNumber(profile.startDate);
  const daysLeft = getDaysRemaining(profile.examDate);

  const pendingClaims = useMemo(
    () =>
      JOURNEY_MILESTONES.filter(
        (m) => journeyState.rewardClaims[m.id] === 'requested'
      ),
    [journeyState.rewardClaims]
  );

  const handleSaveRewards = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingRewards(true);
    setRewardsSavedNotice(false);
    try {
      await onSaveCustomRewards(rewardDrafts);
      setRewardsSavedNotice(true);
    } finally {
      setSavingRewards(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice(false);
    try {
      await onSaveSettings({
        studentName: studentName.trim() || 'น้องโรส',
        targetSchools: targetSchools.trim() || 'ห้อง Gifted วิทย์–คณิต และ รร.สาธิตฯ',
        dailyGoalMinutes: Math.max(30, Math.min(300, Number(dailyGoalMinutes) || 120)),
        examMode
      });
      setSavedNotice(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="hero-banner">
        <div>
          <span className="hero-kicker">
            <HeartHandshake size={14} /> โหมดผู้ปกครอง · สรุปผลใน 1 นาที &amp; ตรวจคลังข้อสอบ
          </span>
          <h1 className="hero-title">รายงานพัฒนาการของ{profile.studentName}</h1>
          <p className="hero-desc">
            คุณแม่สามารถติดตามวินัยการเรียนวันละ {profile.dailyGoalMinutes} นาที ตั้งรางวัลและสิทธิ์ขอพรบนแผนที่ความสำเร็จ และเปิดตรวจดูตัวอย่างข้อสอบทุกระดับพร้อมเฉลยได้ทันทีครับ
          </p>
        </div>

        <div className="stat-strip">
          <div className="stat-tile">
            <div className="stat-value">W{currentWeek}/26</div>
            <div className="stat-label">สัปดาห์ในแผน 6 เดือน</div>
          </div>
          <div className="stat-tile">
            <div className="stat-value">{daysLeft} วัน</div>
            <div className="stat-label">เหลือเวลาก่อนสอบ</div>
          </div>
          <div className="stat-tile">
            <div className="stat-value">{avgDailyMinutes} นาที</div>
            <div className="stat-label">เฉลี่ย 14 วันล่าสุด</div>
          </div>
        </div>
      </div>

      {/* Parent Milestone Rewards & Wish-Voucher Manager */}
      <section className="surface-card" id="parent-rewards-manager">
        <div className="section-header" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Gift size={20} color="#D97706" /> จัดการรางวัล &amp; คูปองสิทธิ์ขอพรบนแผนที่ความสำเร็จ (12 เป้าหมาย)
            </h2>
            <p className="section-sub">
              คุณแม่สามารถปรับแก้ของรางวัลและสิทธิ์ขอพรพิเศษของแต่ละเป้าหมายให้ตรงใจ{profile.studentName} และกดยืนยันเมื่อมอบรางวัลแล้วได้เลยครับ
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setRewardsEditorOpen((v) => !v)}
          >
            <Trophy size={15} /> {rewardsEditorOpen ? 'ซ่อนรายการรางวัล' : 'เปิดแก้ไขรางวัล 12 เป้าหมาย'}
          </button>
        </div>

        {/* Pending Voucher Requests from Rose */}
        {pendingClaims.length > 0 && (
          <div
            style={{
              background: '#FFFBEB',
              border: '1.5px solid #F59E0B',
              borderRadius: 14,
              padding: 14,
              marginBottom: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 10
            }}
          >
            <strong style={{ color: '#92400E', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Ticket size={16} /> คูปองที่{profile.studentName}กดขอรับรางวัล ({pendingClaims.length} รายการ)
            </strong>
            {pendingClaims.map((m) => {
              const draft = rewardDrafts[m.id];
              return (
                <div
                  key={m.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    flexWrap: 'wrap',
                    background: '#fff',
                    padding: '10px 12px',
                    borderRadius: 12,
                    border: '1px solid #FDE68A'
                  }}
                >
                  <div>
                    <strong>
                      {m.emoji} Day {m.dayNumber}: {m.titleTh}
                    </strong>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      🎁 {draft?.rewardTitle || m.defaultRewardTitle} · ✨ {draft?.wishRight || m.defaultWishRight}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onFulfillReward(m.id)}
                  >
                    <CheckCircle2 size={14} /> คุณแม่มอบรางวัลแล้ว
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {rewardsEditorOpen && (
          <form onSubmit={handleSaveRewards} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="grid-2">
              {JOURNEY_MILESTONES.map((m) => {
                const draft = rewardDrafts[m.id] || {
                  rewardTitle: m.defaultRewardTitle,
                  wishRight: m.defaultWishRight
                };
                const claimStatus = journeyState.rewardClaims[m.id];
                return (
                  <div
                    key={m.id}
                    style={{
                      border: '1px solid var(--border-soft)',
                      borderRadius: 14,
                      padding: 14,
                      background: 'var(--bg-canvas)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <strong style={{ fontSize: '0.92rem' }}>
                        {m.emoji} Day {m.dayNumber} · {m.titleTh}
                      </strong>
                      {claimStatus === 'fulfilled' && (
                        <span className="badge" style={{ background: '#ECFDF5', color: '#065F46' }}>
                          มอบแล้ว ✅
                        </span>
                      )}
                      {claimStatus === 'requested' && (
                        <span className="badge" style={{ background: '#FEF3C7', color: '#92400E' }}>
                          น้องขอรับรางวัล 🎟️
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label className="form-label" htmlFor={`reward_${m.id}`}>
                        🎁 สิ่งที่จะได้รับทันที
                      </label>
                      <input
                        id={`reward_${m.id}`}
                        className="form-input"
                        maxLength={140}
                        value={draft.rewardTitle}
                        onChange={(e) =>
                          setRewardDrafts((prev) => ({
                            ...prev,
                            [m.id]: { ...draft, rewardTitle: e.target.value }
                          }))
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label className="form-label" htmlFor={`wish_${m.id}`}>
                        ✨ สิทธิ์ขอพรพิเศษจากคุณแม่
                      </label>
                      <input
                        id={`wish_${m.id}`}
                        className="form-input"
                        maxLength={140}
                        value={draft.wishRight}
                        onChange={(e) =>
                          setRewardDrafts((prev) => ({
                            ...prev,
                            [m.id]: { ...draft, wishRight: e.target.value }
                          }))
                        }
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginTop: 4 }}>
              <button type="submit" className="btn btn-primary" disabled={savingRewards}>
                <Save size={16} /> {savingRewards ? 'กำลังบันทึกรางวัล...' : 'บันทึกรายการรางวัลทั้ง 12 เป้าหมาย'}
              </button>
              {rewardsSavedNotice && (
                <span style={{ color: 'var(--accent-emerald)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={16} /> อัปเดตรางวัลบนแผนที่ความสำเร็จเรียบร้อยแล้ว!
                </span>
              )}
            </div>
          </form>
        )}
      </section>

      {/* Parent Direct Question Bank Inspector */}
      <section className="surface-card">
        <div className="section-header">
          <div>
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <BookOpen size={20} color="#E11D48" /> ตรวจดูตัวอย่างข้อสอบและเฉลยทั้งหมด ({PLAYABLE_MODULE_IDS.length} บท · {(PLAYABLE_MODULE_IDS.length * 150).toLocaleString()} ข้อ)
            </h2>
            <p className="section-sub">
              คุณแม่เลือกบทเรียนเพื่อเปิดดูข้อสอบระดับ ง่าย / ปานกลาง / ยาก ได้ทันทีโดยไม่ต้องเล่นเกม 5 ด่านก่อน (ไม่กระทบสถานะล็อคจริงของน้อง)
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setPreviewOpen((v) => !v)}
          >
            <Eye size={15} /> {previewOpen ? 'ซ่อนคลังข้อสอบ' : 'เปิดตรวจคลังข้อสอบ'}
          </button>
        </div>

        <div className="pill-row">
          {PLAYABLE_MODULE_IDS.map((mid) => {
            const mod = MODULE_MAP[mid];
            const subj = mod ? SUBJECT_MAP[mod.subjectId] : null;
            return (
              <button
                key={mid}
                type="button"
                className={`filter-pill ${previewModuleId === mid && previewOpen ? 'active' : ''}`}
                onClick={() => {
                  setPreviewModuleId(mid);
                  setPreviewOpen(true);
                }}
              >
                {mid} · {subj?.shortTh} ({mod?.shortTitleTh})
              </button>
            );
          })}
        </div>

        {previewOpen &&
          (previewLoading ? (
            <div style={{ textAlign: 'center', padding: 28 }}>
              <RefreshCw size={24} color="#E11D48" />
              <p className="section-sub" style={{ marginTop: 8 }}>
                กำลังโหลดข้อสอบ 150 ข้อของบท {previewModuleId}...
              </p>
            </div>
          ) : (
            previewPack && (
              <QuestionBankPreview
                key={previewModuleId}
                moduleId={previewModuleId}
                moduleTitle={MODULE_MAP[previewModuleId]?.titleTh || previewModuleId}
                questionsByTier={previewPack.questions}
              />
            )
          ))}
      </section>

      {/* 14-day study consistency chart + Quick parent talking points */}
      <div className="grid-2">
        <div className="surface-card">
          <h3 style={{ marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Calendar size={18} color="#E11D48" /> วินัยการเรียน 14 วันล่าสุด (เป้า {profile.dailyGoalMinutes} นาที/วัน)
          </h3>
          <p className="section-sub" style={{ marginBottom: 12 }}>
            Streak ปัจจุบัน: <strong>{profile.streakDays} วันติด</strong> · สะสมทั้งหมด{' '}
            <strong>{(profile.totalMinutesStudied / 60).toFixed(1)} ชม.</strong> / 360 ชม.
          </p>
          <div className="bar-chart-row">
            {last14Days.map((day) => {
              const pct = Math.min(100, Math.round((day.minutes / Math.max(1, profile.dailyGoalMinutes)) * 100));
              const metGoal = day.minutes >= profile.dailyGoalMinutes;
              return (
                <div key={day.date} className="bar-col" title={`${day.date}: ${day.minutes} นาที`}>
                  <div
                    className="bar-fill"
                    style={{
                      height: `${Math.max(4, pct)}%`,
                      background: metGoal ? '#059669' : day.minutes > 0 ? '#E11D48' : '#E6DFD5'
                    }}
                  />
                  <span className="bar-label">{day.shortLabel.slice(3)}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="surface-card">
          <h3 style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={18} color="#D97706" /> คำแนะนำสำหรับคุณแม่สัปดาห์นี้
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ background: 'var(--accent-emerald-soft)', padding: 14, borderRadius: 12 }}>
              <strong style={{ color: '#065f46' }}>จุดเด่นที่ควรชมเชยน้อง:</strong>
              {diagnostics.strengths.length > 0 ? (
                <ul style={{ margin: '6px 0 0 18px', padding: 0, fontSize: '0.88rem', color: '#047857' }}>
                  {diagnostics.strengths.slice(0, 3).map((s) => (
                    <li key={s.subSkill}>
                      [{s.moduleId}] {s.subSkill} ({s.accuracy}%)
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ fontSize: '0.86rem', color: '#047857', marginTop: 4 }}>
                  ชมเชยความตั้งใจเริ่มต้นแผน 6 เดือน! เมื่อน้องทำแบบทดสอบชุดแรกเสร็จ จุดเด่นรายบทจะขึ้นตรงนี้ทันที
                </p>
              )}
            </div>

            <div style={{ background: 'var(--brand-rose-soft)', padding: 14, borderRadius: 12 }}>
              <strong style={{ color: '#9f1239' }}>จุดด้อยที่ระบบกำลังซ่อมให้อัตโนมัติ:</strong>
              {diagnostics.weaknesses.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 6 }}>
                  {diagnostics.weaknesses.slice(0, 3).map((w) => (
                    <div
                      key={w.subSkill}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.86rem',
                        color: '#9f1239'
                      }}
                    >
                      <span>
                        [{w.moduleId}] {w.subSkill} ({w.accuracy}%)
                      </span>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onOpenModule(w.moduleId)}
                      >
                        ดูบทนี้
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '0.86rem', color: '#9f1239', marginTop: 4 }}>
                  ขณะนี้มีโจทย์รอทบทวนในคิว Warm-up จำนวน <strong>{diagnostics.dueReviewCount} ข้อ</strong>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Parent Settings Form */}
      <form className="surface-card" onSubmit={handleSave}>
        <h3 style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Settings size={18} color="#4F46E5" /> ตั้งค่าแผนการเรียนและเกณฑ์การสอบปลดล็อค
        </h3>

        <div className="grid-2" style={{ marginBottom: 16 }}>
          <div className="form-field">
            <label className="form-label" htmlFor="studentNameInput">ชื่อนักเรียน</label>
            <input
              id="studentNameInput"
              className="form-input"
              maxLength={80}
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="targetSchoolsInput">เป้าหมายการสอบเข้า ม.1</label>
            <input
              id="targetSchoolsInput"
              className="form-input"
              maxLength={200}
              value={targetSchools}
              onChange={(e) => setTargetSchools(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="dailyGoalInput">เป้าหมายเวลาเรียนต่อวัน (นาที)</label>
            <input
              id="dailyGoalInput"
              type="number"
              min={30}
              max={300}
              step={15}
              className="form-input"
              value={dailyGoalMinutes}
              onChange={(e) => setDailyGoalMinutes(Number(e.target.value))}
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="examModeSelect">เกณฑ์จำนวนข้อสอบปลดล็อค 80%</label>
            <select
              id="examModeSelect"
              className="form-input"
              value={examMode}
              onChange={(e) => setExamMode(e.target.value as ExamMode)}
            >
              <option value="unlock_20">แบบ A (แนะนำ): สอบปลดล็อคครั้งละ 20 ข้อ + โหมดมาราธอน 50 ข้อ</option>
              <option value="full_50">แบบ B: บังคับทำครบ 50 ข้อ/ระดับ ผ่าน ≥ 80%</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Save size={16} /> {saving ? 'กำลังบันทึก...' : 'บันทึกการตั้งค่า'}
          </button>
          {savedNotice && (
            <span style={{ color: 'var(--accent-emerald)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={16} /> บันทึกการตั้งค่าเรียบร้อยแล้ว
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
