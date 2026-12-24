import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Crown,
  Gift,
  Lock,
  MapPin,
  Play,
  Settings,
  Sparkles,
  Star,
  Ticket,
  Trophy
} from 'lucide-react';
import { MODULE_MAP, STUDY_WEEKS, SUBJECT_MAP } from '../data/curriculum';
import {
  buildJourneyDays,
  getCurrentJourneyDayNumber,
  JOURNEY_KINGDOMS,
  JOURNEY_MILESTONES,
  MILESTONE_BY_DAY,
  type JourneyDailyTask,
  type JourneyDayPlan,
  type JourneyMilestone
} from '../data/journeyMap';
import type { DailyLog, JourneyState, LearnerProfile, ModuleProgress } from '../types';
import { PirateTreasureMap } from './PirateTreasureMap';

export interface JourneyMapViewProps {
  profile: LearnerProfile;
  todayIso: string;
  dailyLogs: Record<string, DailyLog>;
  progressByModule: Record<string, ModuleProgress>;
  journeyState: JourneyState;
  onToggleTaskCheck: (dayNumber: number, taskId: string) => void;
  onToggleDayCleared: (dayNumber: number) => void;
  onClaimReward: (milestoneId: string) => void;
  onLaunchTask: (task: JourneyDailyTask) => void;
  onOpenParentRewards: () => void;
}

const TIER_LABELS: Record<JourneyMilestone['tier'], { label: string; bg: string; color: string }> = {
  bronze: { label: 'หีบสัมฤทธิ์', bg: '#FEF3C7', color: '#92400E' },
  silver: { label: 'หีบเงิน', bg: '#E0E7FF', color: '#3730A3' },
  gold: { label: 'หีบทองคำ', bg: '#FEF08A', color: '#854D0E' },
  diamond: { label: 'GRAND FINALE', bg: '#FFE4E6', color: '#9F1239' }
};

export const JourneyMapView: React.FC<JourneyMapViewProps> = ({
  profile,
  todayIso,
  dailyLogs,
  progressByModule,
  journeyState,
  onToggleTaskCheck,
  onToggleDayCleared,
  onClaimReward,
  onLaunchTask,
  onOpenParentRewards
}) => {
  const allDays = useMemo(() => buildJourneyDays(profile.startDate), [profile.startDate]);
  const currentDayNum = useMemo(
    () => getCurrentJourneyDayNumber(profile.startDate, todayIso),
    [profile.startDate, todayIso]
  );

  const initialKingdom = useMemo(() => {
    const todayPlan = allDays[currentDayNum - 1];
    return todayPlan ? todayPlan.kingdomId : 1;
  }, [allDays, currentDayNum]);

  const [selectedKingdomId, setSelectedKingdomId] = useState<number>(initialKingdom);
  const [selectedDayNum, setSelectedDayNum] = useState<number>(currentDayNum);
  const [mapStyle, setMapStyle] = useState<'pirate' | 'grid'>('pirate');
  const [rewardFilter, setRewardFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [celebrationMsg, setCelebrationMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!celebrationMsg) return;
    const t = window.setTimeout(() => setCelebrationMsg(null), 4500);
    return () => window.clearTimeout(t);
  }, [celebrationMsg]);

  const manualClearedSet = useMemo(
    () => new Set(journeyState.completedDayNumbers),
    [journeyState.completedDayNumbers]
  );

  // Determine which days are cleared (either stamped manually OR met daily goal in dailyLogs)
  const dayStatusMap = useMemo(() => {
    const map: Record<
      number,
      {
        cleared: boolean;
        autoCleared: boolean;
        manualCleared: boolean;
        inProgress: boolean;
        minutesLogged: number;
        checkedCount: number;
        totalTasks: number;
      }
    > = {};

    for (const day of allDays) {
      const log = dailyLogs[day.dateIso];
      const minutesLogged = log?.minutesStudied ?? 0;
      const checked = journeyState.dayTaskChecks[`day_${day.dayNumber}`] ?? [];
      const autoCleared = minutesLogged >= Math.max(30, profile.dailyGoalMinutes);
      const manualCleared = manualClearedSet.has(day.dayNumber);
      const allTasksChecked = day.tasks.length > 0 && checked.length >= day.tasks.length;
      const cleared = autoCleared || manualCleared || allTasksChecked;
      const inProgress = !cleared && (minutesLogged > 0 || checked.length > 0);

      map[day.dayNumber] = {
        cleared,
        autoCleared,
        manualCleared,
        inProgress,
        minutesLogged,
        checkedCount: checked.length,
        totalTasks: day.tasks.length
      };
    }
    return map;
  }, [allDays, dailyLogs, journeyState.dayTaskChecks, manualClearedSet, profile.dailyGoalMinutes]);

  const totalClearedDays = useMemo(
    () => Object.values(dayStatusMap).filter((s) => s.cleared).length,
    [dayStatusMap]
  );

  const overallPct = Math.round((totalClearedDays / 182) * 100);

  const nextMilestone = useMemo(
    () => JOURNEY_MILESTONES.find((m) => totalClearedDays < m.requiredClearedDays) || null,
    [totalClearedDays]
  );

  const selectedKingdom =
    JOURNEY_KINGDOMS.find((k) => k.id === selectedKingdomId) || JOURNEY_KINGDOMS[0];

  const kingdomDays = useMemo(
    () => allDays.filter((d) => d.kingdomId === selectedKingdom.id),
    [allDays, selectedKingdom.id]
  );

  // Group kingdomDays by week number for clean winding S-curve rows
  const kingdomWeeks = useMemo(() => {
    const grouped: Array<{ weekNumber: number; themeTh: string; goalTh: string; days: JourneyDayPlan[] }> = [];
    const map = new Map<number, JourneyDayPlan[]>();
    for (const d of kingdomDays) {
      const arr = map.get(d.weekNumber) || [];
      arr.push(d);
      map.set(d.weekNumber, arr);
    }
    for (const [weekNumber, days] of map.entries()) {
      const wp = STUDY_WEEKS[weekNumber - 1];
      grouped.push({
        weekNumber,
        themeTh: wp?.themeTh || `สัปดาห์ที่ ${weekNumber}`,
        goalTh: wp?.goalTh || '',
        days
      });
    }
    return grouped;
  }, [kingdomDays]);

  const selectedDay = allDays[selectedDayNum - 1] || allDays[0];
  const selectedDayStatus = dayStatusMap[selectedDay.dayNumber];
  const selectedDayChecked = journeyState.dayTaskChecks[`day_${selectedDay.dayNumber}`] ?? [];
  const selectedDayMilestone = MILESTONE_BY_DAY[selectedDay.dayNumber] || null;

  const unlockedMilestonesCount = useMemo(
    () => JOURNEY_MILESTONES.filter((m) => totalClearedDays >= m.requiredClearedDays).length,
    [totalClearedDays]
  );

  const visibleMilestones = useMemo(() => {
    if (rewardFilter === 'unlocked') {
      return JOURNEY_MILESTONES.filter((m) => totalClearedDays >= m.requiredClearedDays);
    }
    if (rewardFilter === 'locked') {
      return JOURNEY_MILESTONES.filter((m) => totalClearedDays < m.requiredClearedDays);
    }
    return JOURNEY_MILESTONES;
  }, [rewardFilter, totalClearedDays]);

  const jumpToToday = () => {
    const todayPlan = allDays[currentDayNum - 1];
    if (todayPlan) {
      setSelectedKingdomId(todayPlan.kingdomId);
      setSelectedDayNum(todayPlan.dayNumber);
    }
  };

  const handleStampDay = (dayNumber: number) => {
    const wasCleared = dayStatusMap[dayNumber]?.cleared;
    onToggleDayCleared(dayNumber);
    if (!wasCleared) {
      const nextCount = totalClearedDays + 1;
      const justUnlocked = JOURNEY_MILESTONES.find((m) => m.requiredClearedDays === nextCount);
      if (justUnlocked) {
        setCelebrationMsg(
          `🎉 สุดยอดมาก ${profile.studentName}! ปั๊มตราผ่าน Day ${dayNumber} และปลดล็อคหีบสมบัติ "${justUnlocked.titleTh}" แล้ว!`
        );
      } else {
        setCelebrationMsg(
          `⭐ เยี่ยมมาก! ปั๊มตราผ่านด่าน Day ${dayNumber} เรียบร้อย (สะสมแล้ว ${nextCount}/182 วัน)`
        );
      }
    }
  };

  const getRewardCopy = (m: JourneyMilestone) => {
    const override = journeyState.customRewards[m.id];
    return {
      rewardTitle: override?.rewardTitle?.trim() || m.defaultRewardTitle,
      wishRight: override?.wishRight?.trim() || m.defaultWishRight
    };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Celebration Toast Banner */}
      {celebrationMsg && (
        <div
          className="journey-toast"
          role="status"
          aria-live="polite"
        >
          <Sparkles size={18} />
          <span>{celebrationMsg}</span>
        </div>
      )}

      {/* Hero Banner */}
      <section className="journey-hero">
        <div className="journey-hero-top">
          <div style={{ maxWidth: 680 }}>
            <span className="hero-kicker">
              <Compass size={14} /> แผนที่การเดินทางสู่ความสำเร็จ · Day 1 → Day 182
            </span>
            <h1 className="hero-title" style={{ marginTop: 8 }}>
              เส้นทางพิชิต ม.1 ของ{profile.studentName}
            </h1>
            <p className="hero-desc">
              วางแผนให้ครบทุกวันตั้งแต่วันแรกถึงวันสอบ! คลิกดูภารกิจรายวัน ติ๊กงานที่ทำเสร็จ ปั๊มตรา ⭐ ผ่านด่าน และปลดล็อค <strong>12 หีบสมบัติรางวัล + คูปองสิทธิ์ขอพรจากคุณแม่</strong>
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={jumpToToday}>
                <MapPin size={15} /> ไปจุดวันนี้ (Day {currentDayNum})
              </button>
              <a
                href="#rewards-vault"
                className="btn btn-secondary btn-sm"
                style={{ textDecoration: 'none' }}
              >
                <Gift size={15} /> ดูคลังรางวัล &amp; สิทธิ์ขอพร ({unlockedMilestonesCount}/12)
              </a>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={onOpenParentRewards}
              >
                <Settings size={15} /> คุณแม่ปรับแต่งรางวัล
              </button>
            </div>
          </div>

          <div className="stat-strip" style={{ minWidth: 290 }}>
            <div className="stat-tile">
              <div className="stat-value" style={{ color: 'var(--brand-rose)' }}>
                Day {currentDayNum}
              </div>
              <div className="stat-label">วันเดินทางวันนี้</div>
            </div>
            <div className="stat-tile">
              <div className="stat-value" style={{ color: 'var(--accent-emerald)' }}>
                {totalClearedDays}/182
              </div>
              <div className="stat-label">จุดที่ผ่านแล้ว ⭐</div>
            </div>
            <div className="stat-tile">
              <div className="stat-value" style={{ color: 'var(--accent-amber)' }}>
                {unlockedMilestonesCount}/12
              </div>
              <div className="stat-label">หีบสมบัติที่เปิด 🎁</div>
            </div>
          </div>
        </div>

        {/* Overall Journey Progress Bar + Next Reward Countdown */}
        <div className="journey-progress-strip">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 8 }}>
            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
              ความคืบหน้าเส้นทาง 6 เดือน: <strong style={{ color: 'var(--brand-rose)' }}>{overallPct}%</strong> ({totalClearedDays} จาก 182 วัน)
            </span>
            {nextMilestone ? (
              <span className="journey-next-reward-pill">
                <Gift size={14} /> อีก <strong>{nextMilestone.requiredClearedDays - totalClearedDays} วัน</strong> ปลดล็อค: {nextMilestone.emoji} {nextMilestone.titleTh}
              </span>
            ) : (
              <span className="journey-next-reward-pill" style={{ background: '#ECFDF5', color: '#065F46', borderColor: '#A7F3D0' }}>
                <Crown size={14} /> พิชิตครบทุก 12 เป้าหมายแล้ว! สุดยอดมาก!
              </span>
            )}
          </div>
          <div className="progress-track" style={{ height: 12 }}>
            <div
              className="progress-fill"
              style={{
                width: `${Math.max(2, overallPct)}%`,
                background: 'linear-gradient(90deg, #E11D48 0%, #F59E0B 50%, #059669 100%)'
              }}
            />
          </div>
        </div>
      </section>

      {/* 6 Adventure Kingdoms Selector */}
      <section>
        <div className="section-header" style={{ marginBottom: 12 }}>
          <div>
            <h2 className="section-title">เลือกอาณาจักรการเดินทาง (6 เดือน · 182 วัน)</h2>
            <p className="section-sub">แต่ละอาณาจักรแทน 1 เดือนของแผนเตรียมสอบเข้า ม.1 Gifted &amp; สาธิตฯ</p>
          </div>
        </div>

        <div className="kingdom-grid">
          {JOURNEY_KINGDOMS.map((k) => {
            const totalInKingdom = k.endDay - k.startDay + 1;
            let clearedInKingdom = 0;
            for (let d = k.startDay; d <= k.endDay; d++) {
              if (dayStatusMap[d]?.cleared) clearedInKingdom += 1;
            }
            const pct = Math.round((clearedInKingdom / totalInKingdom) * 100);
            const isSelected = k.id === selectedKingdom.id;
            const isCurrent = currentDayNum >= k.startDay && currentDayNum <= k.endDay;
            const completedAll = clearedInKingdom === totalInKingdom;

            return (
              <button
                key={k.id}
                type="button"
                className={`kingdom-card ${isSelected ? 'active' : ''}`}
                style={
                  isSelected
                    ? { borderColor: k.accentColor, background: k.gradient }
                    : undefined
                }
                onClick={() => {
                  setSelectedKingdomId(k.id);
                  if (selectedDayNum < k.startDay || selectedDayNum > k.endDay) {
                    setSelectedDayNum(isCurrent ? currentDayNum : k.startDay);
                  }
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <span style={{ fontSize: '1.5rem' }}>{k.emoji}</span>
                  <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                    {isCurrent && (
                      <span className="kingdom-tag-now">ตอนนี้</span>
                    )}
                    {completedAll && (
                      <span className="kingdom-tag-done">⭐ ครบ!</span>
                    )}
                  </div>
                </div>
                <div className="kingdom-title">เดือน {k.month} · Day {k.startDay}–{k.endDay}</div>
                <div className="kingdom-name">{k.nameTh.replace(/^อาณาจักรที่ \d+: /, '')}</div>
                <div style={{ width: '100%', marginTop: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: 4 }}>
                    <span>ผ่าน {clearedInKingdom}/{totalInKingdom} วัน</span>
                    <strong>{pct}%</strong>
                  </div>
                  <div className="progress-track" style={{ height: 6 }}>
                    <div
                      className="progress-fill"
                      style={{ width: `${pct}%`, background: k.accentColor }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Map Style Toggle Bar */}
      <div className="map-style-bar">
        <div>
          <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            🗺️ แผนที่ล่าขุมทรัพย์ · {selectedKingdom.nameTh}
          </h2>
          <p className="section-sub">
            เห็นตำแหน่งเดินจริงทุกวันบนเกาะมหาสมบัติ พร้อมตราครั่ง ⭐ ช่องที่ผ่านแล้ว และ ❌ จุดหีบสมบัติรางวัล
          </p>
        </div>

        <div className="map-style-toggle" role="tablist" aria-label="เลือกรูปแบบแผนที่">
          <button
            type="button"
            className={`map-style-btn ${mapStyle === 'pirate' ? 'active' : ''}`}
            onClick={() => setMapStyle('pirate')}
          >
            🏴‍☠️ แผนที่โจรสลัดผจญภัย
          </button>
          <button
            type="button"
            className={`map-style-btn ${mapStyle === 'grid' ? 'active' : ''}`}
            onClick={() => setMapStyle('grid')}
          >
            📋 โหมดตารางรายสัปดาห์
          </button>
        </div>
      </div>

      {/* Main Split: Pirate Treasure Map (or Grid) + Sticky Daily Quest Scroll */}
      <div className="journey-split">
        {/* Left: Illustrated Pirate Treasure Map OR Weekly Grid */}
        {mapStyle === 'pirate' ? (
          <PirateTreasureMap
            kingdom={selectedKingdom}
            days={kingdomDays}
            dayStatusMap={dayStatusMap}
            currentDayNum={currentDayNum}
            selectedDayNum={selectedDay.dayNumber}
            totalClearedDays={totalClearedDays}
            studentName={profile.studentName}
            onSelectDay={(d) => setSelectedDayNum(d)}
          />
        ) : (
          <section className="surface-card journey-map-board">
            <div
              className="kingdom-banner"
              style={{ background: selectedKingdom.gradient, borderColor: `${selectedKingdom.accentColor}40` }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: '2.1rem' }}>{selectedKingdom.emoji}</span>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: selectedKingdom.accentColor }}>
                    DAY {selectedKingdom.startDay} – DAY {selectedKingdom.endDay} · เดือนที่ {selectedKingdom.month}
                  </div>
                  <h2 style={{ fontSize: '1.2rem', marginTop: 2 }}>{selectedKingdom.nameTh}</h2>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                    {selectedKingdom.targetSummaryTh}
                  </p>
                </div>
              </div>
            </div>

            {/* Map Legend */}
            <div className="journey-legend">
              <span className="legend-item">
                <span className="legend-dot cleared"><Check size={11} /></span> ผ่านจุดนี้แล้ว (มีดาว ⭐)
              </span>
              <span className="legend-item">
                <span className="legend-dot today" /> จุดวันนี้ (Day {currentDayNum})
              </span>
              <span className="legend-item">
                <span className="legend-dot chest">🎁</span> จุดหีบสมบัติรางวัล
              </span>
              <span className="legend-item">
                <span className="legend-dot progress" /> กำลังทำบางส่วน
              </span>
            </div>

            {/* Winding Week Rows */}
            <div className="journey-weeks-stack">
              {kingdomWeeks.map((wk, idx) => {
                const reversed = idx % 2 === 1;
                const orderedDays = reversed ? [...wk.days].reverse() : wk.days;
                const weekClearedCount = wk.days.filter((d) => dayStatusMap[d.dayNumber]?.cleared).length;

                return (
                  <div key={wk.weekNumber} className="journey-week-block">
                    <div className="journey-week-header">
                      <div>
                        <span className="week-pill">สัปดาห์ที่ {wk.weekNumber}</span>
                        <strong style={{ marginLeft: 8, fontSize: '0.94rem' }}>{wk.themeTh}</strong>
                      </div>
                      <span className="week-progress-text">
                        {weekClearedCount === 7 ? '⭐ ครบ 7/7 วัน!' : `ผ่าน ${weekClearedCount}/7 วัน`}
                      </span>
                    </div>

                    <div className={`trail-row ${reversed ? 'is-reversed' : ''}`}>
                      {orderedDays.map((day) => {
                        const st = dayStatusMap[day.dayNumber];
                        const isToday = day.dayNumber === currentDayNum;
                        const isSelected = day.dayNumber === selectedDay.dayNumber;
                        const milestone = MILESTONE_BY_DAY[day.dayNumber];
                        const milestoneUnlocked = milestone
                          ? totalClearedDays >= milestone.requiredClearedDays
                          : false;

                        return (
                          <button
                            key={day.dayNumber}
                            type="button"
                            className={[
                              'trail-node',
                              st?.cleared ? 'is-cleared' : '',
                              st?.inProgress ? 'is-progress' : '',
                              isToday ? 'is-today' : '',
                              isSelected ? 'is-selected' : '',
                              milestone ? 'is-milestone' : ''
                            ]
                              .filter(Boolean)
                              .join(' ')}
                            onClick={() => setSelectedDayNum(day.dayNumber)}
                            title={`Day ${day.dayNumber} (${day.shortDateTh}): ${day.titleTh}`}
                          >
                            {/* Top Status Icon / Pin */}
                            <div className="trail-node-badge-row">
                              <span className="trail-day-num">D{day.dayNumber}</span>
                              {st?.cleared ? (
                                <span className="trail-stamp-star" aria-label="ผ่านแล้ว">
                                  ⭐
                                </span>
                              ) : isToday ? (
                                <span className="trail-today-pin" aria-label="วันนี้">
                                  วันนี้
                                </span>
                              ) : milestone ? (
                                <span className="trail-chest-mini" title={milestone.titleTh}>
                                  {milestoneUnlocked ? '🎁' : '🔒'}
                                </span>
                              ) : null}
                            </div>

                            {/* Center Circle / Chest */}
                            <div className="trail-medallion">
                              {st?.cleared ? (
                                <CheckCircle2 size={22} />
                              ) : milestone ? (
                                <span style={{ fontSize: '1.25rem' }}>{milestone.emoji}</span>
                              ) : isToday ? (
                                <MapPin size={20} />
                              ) : (
                                <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                                  {day.focusModuleIds[0]}
                                </span>
                              )}
                            </div>

                            {/* Subject Color Dots + Short Date */}
                            <div className="trail-node-meta">
                              <div className="trail-subject-dots">
                                {day.primarySubjects.slice(0, 3).map((sid) => (
                                  <span
                                    key={sid}
                                    className="subject-dot"
                                    style={{ background: SUBJECT_MAP[sid].color }}
                                    title={SUBJECT_MAP[sid].nameTh}
                                  />
                                ))}
                              </div>
                              <span className="trail-date">{day.shortDateTh}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* S-Curve Turn Connector Cue between weeks */}
                    {idx < kingdomWeeks.length - 1 && (
                      <div className={`trail-turn-connector ${reversed ? 'align-left' : 'align-right'}`}>
                        <span>{reversed ? '↙ ลงสู่สัปดาห์ถัดไป' : '↘ ลงสู่สัปดาห์ถัดไป'}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Right: Sticky Daily Quest Detail Panel */}
        <aside className={`surface-card journey-quest-panel ${mapStyle === 'pirate' ? 'is-pirate-scroll' : ''}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', marginBottom: 6 }}>
                <span className="badge" style={{ background: selectedKingdom.softBg, color: selectedKingdom.accentColor }}>
                  Day {selectedDay.dayNumber} · {selectedDay.shortDateTh}
                </span>
                <span className="badge" style={{ background: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
                  สัปดาห์ {selectedDay.weekNumber}/26
                </span>
                {selectedDay.dayNumber === currentDayNum && (
                  <span className="badge" style={{ background: 'var(--brand-rose)', color: '#fff' }}>
                    📍 วันนี้!
                  </span>
                )}
              </div>
              <h3 style={{ fontSize: '1.15rem', lineHeight: 1.35 }}>{selectedDay.titleTh}</h3>
            </div>

            {selectedDayStatus?.cleared && (
              <div className="cleared-stamp-seal" title="ผ่านด่านวันนี้แล้ว!">
                <Star size={16} fill="#F59E0B" color="#F59E0B" />
                <span>ผ่านแล้ว</span>
              </div>
            )}
          </div>

          {/* Subjects & Modules Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
            {selectedDay.focusModuleIds.map((mid) => {
              const mod = MODULE_MAP[mid];
              const subj = mod ? SUBJECT_MAP[mod.subjectId] : null;
              const mp = progressByModule[mid];
              const isMastered = Boolean(mp?.easyPassed && mp?.mediumPassed && mp?.hardPassed);
              return (
                <span
                  key={mid}
                  className="quest-module-chip"
                  style={{
                    background: subj?.softBg || '#F3F4F6',
                    color: subj?.color || '#374151',
                    borderColor: `${subj?.color || '#9CA3AF'}35`
                  }}
                >
                  {subj?.shortTh} · {mid} {mod?.shortTitleTh}
                  {isMastered ? ' 🏆' : ''}
                </span>
              );
            })}
          </div>

          {/* Goal Summary Box */}
          <div className="quest-goal-box">
            <strong>🎯 เป้าหมายผ่านด่านวันนี้:</strong>
            <p style={{ marginTop: 3, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              {selectedDay.goalSummaryTh}
            </p>
          </div>

          {/* Milestone Bonus Callout if this day has a Treasure Chest */}
          {selectedDayMilestone && (
            <div className="quest-milestone-callout">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#92400E' }}>
                <span style={{ fontSize: '1.3rem' }}>{selectedDayMilestone.emoji}</span>
                <span>จุดหีบสมบัติ! {selectedDayMilestone.titleTh}</span>
              </div>
              <p style={{ fontSize: '0.84rem', color: '#78350F', marginTop: 4 }}>
                🎁 <strong>รางวัล:</strong> {getRewardCopy(selectedDayMilestone).rewardTitle}
              </p>
              <p style={{ fontSize: '0.84rem', color: '#78350F', marginTop: 2 }}>
                ✨ <strong>สิทธิ์ขอคุณแม่:</strong> {getRewardCopy(selectedDayMilestone).wishRight}
              </p>
            </div>
          )}

          {/* Task Checklist */}
          <div style={{ marginTop: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <strong style={{ fontSize: '0.92rem' }}>
                เช็กลิสต์ภารกิจวันนี้ ({selectedDayChecked.length}/{selectedDay.tasks.length} ข้อ · 120 นาที)
              </strong>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <Clock size={12} style={{ verticalAlign: '-2px' }} /> บันทึกแล้ว {selectedDayStatus?.minutesLogged ?? 0} นาที
              </span>
            </div>

            <div className="quest-task-list">
              {selectedDay.tasks.map((task) => {
                const isChecked = selectedDayChecked.includes(task.id);
                const subj = task.subjectId ? SUBJECT_MAP[task.subjectId] : null;
                return (
                  <div
                    key={task.id}
                    className={`quest-task-item ${isChecked ? 'is-done' : ''}`}
                  >
                    <button
                      type="button"
                      className={`quest-checkbox ${isChecked ? 'checked' : ''}`}
                      onClick={() => onToggleTaskCheck(selectedDay.dayNumber, task.id)}
                      aria-label={`ติ๊กเสร็จ: ${task.titleTh}`}
                    >
                      {isChecked && <Check size={14} strokeWidth={3} />}
                    </button>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span className={`quest-task-title ${isChecked ? 'line-through' : ''}`}>
                          {task.titleTh}
                        </span>
                        <span className="quest-min-pill">{task.minutes} น.</span>
                        {subj && (
                          <span
                            className="quest-subj-tag"
                            style={{ background: subj.softBg, color: subj.color }}
                          >
                            {subj.shortTh}
                          </span>
                        )}
                      </div>
                      <p className="quest-task-detail">{task.detailTh}</p>
                      <button
                        type="button"
                        className="quest-launch-btn"
                        onClick={() => onLaunchTask(task)}
                      >
                        <Play size={12} /> {task.actionLabelTh} <ChevronRight size={13} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stamp Day Cleared CTA */}
          <div className="quest-stamp-footer">
            {selectedDayStatus?.cleared ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div className="stamp-cleared-banner">
                  <CheckCircle2 size={20} />
                  <div>
                    <strong>ยอดเยี่ยม! ผ่านจุดเช็กอิน Day {selectedDay.dayNumber} แล้ว ⭐</strong>
                    <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>
                      {selectedDayStatus.autoCleared
                        ? `ผ่านอัตโนมัติจากการเรียนครบ ${selectedDayStatus.minutesLogged} นาที`
                        : 'ปั๊มตราผ่านภารกิจประจำวันเรียบร้อยแล้ว'}
                    </div>
                  </div>
                </div>
                {selectedDayStatus.manualCleared && !selectedDayStatus.autoCleared && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onToggleDayCleared(selectedDay.dayNumber)}
                  >
                    ยกเลิกตราปั๊มวันนี้
                  </button>
                )}
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '13px 18px' }}
                onClick={() => handleStampDay(selectedDay.dayNumber)}
              >
                <Star size={18} /> ปั๊มตราผ่านจุดเช็กอิน Day {selectedDay.dayNumber}!
              </button>
            )}
          </div>
        </aside>
      </div>

      {/* Milestone Treasure Vault & Wish-Vouchers (12 Milestones) */}
      <section id="rewards-vault" className="surface-card">
        <div className="section-header" style={{ flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Trophy size={22} color="#D97706" /> คลังหีบสมบัติรางวัล &amp; คูปองสิทธิ์ขอพรจากคุณแม่ (12 เป้าหมาย)
            </h2>
            <p className="section-sub">
              ทุกครั้งที่{profile.studentName}ผ่านจุดเช็กอินสะสมครบตามเป้าหมาย หีบสมบัติจะเปิดออกพร้อม <strong>รางวัลทันที</strong> และ <strong>สิทธิ์พิเศษที่ขอคุณแม่ได้</strong>!
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              className={`filter-pill ${rewardFilter === 'all' ? 'active' : ''}`}
              onClick={() => setRewardFilter('all')}
            >
              ทั้งหมด ({JOURNEY_MILESTONES.length})
            </button>
            <button
              type="button"
              className={`filter-pill ${rewardFilter === 'unlocked' ? 'active' : ''}`}
              onClick={() => setRewardFilter('unlocked')}
            >
              ปลดล็อคแล้ว ({unlockedMilestonesCount})
            </button>
            <button
              type="button"
              className={`filter-pill ${rewardFilter === 'locked' ? 'active' : ''}`}
              onClick={() => setRewardFilter('locked')}
            >
              รอพิชิต ({JOURNEY_MILESTONES.length - unlockedMilestonesCount})
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onOpenParentRewards}
            >
              <Settings size={14} /> คุณแม่แก้ไขรางวัล
            </button>
          </div>
        </div>

        <div className="rewards-grid">
          {visibleMilestones.map((m) => {
            const isUnlocked = totalClearedDays >= m.requiredClearedDays;
            const claimStatus = journeyState.rewardClaims[m.id];
            const daysRemainingForReward = Math.max(0, m.requiredClearedDays - totalClearedDays);
            const pct = Math.min(100, Math.round((totalClearedDays / m.requiredClearedDays) * 100));
            const tierMeta = TIER_LABELS[m.tier];
            const copy = getRewardCopy(m);

            return (
              <div
                key={m.id}
                className={[
                  'reward-voucher-card',
                  isUnlocked ? 'is-unlocked' : 'is-locked',
                  claimStatus === 'fulfilled' ? 'is-fulfilled' : '',
                  m.tier === 'diamond' ? 'is-diamond' : ''
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="reward-card-top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="reward-emoji-badge">{m.emoji}</div>
                    <div>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                        <span
                          className="badge"
                          style={{ background: tierMeta.bg, color: tierMeta.color, fontSize: '0.7rem' }}
                        >
                          {tierMeta.label}
                        </span>
                        <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                          เป้าหมาย Day {m.dayNumber}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1rem', marginTop: 3 }}>{m.titleTh}</h3>
                    </div>
                  </div>
                  {claimStatus === 'fulfilled' ? (
                    <Award size={22} color="#059669" />
                  ) : isUnlocked ? (
                    <Gift size={22} color="#D97706" />
                  ) : (
                    <Lock size={18} color="#94A3B8" />
                  )}
                </div>

                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  {m.unlockConditionTh}
                </p>

                {/* Progress Bar toward this reward */}
                <div style={{ marginTop: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: 4 }}>
                    <span>สะสม {Math.min(totalClearedDays, m.requiredClearedDays)} / {m.requiredClearedDays} วัน</span>
                    <strong>{pct}%</strong>
                  </div>
                  <div className="progress-track" style={{ height: 7 }}>
                    <div
                      className="progress-fill"
                      style={{
                        width: `${pct}%`,
                        background: isUnlocked ? '#059669' : '#F59E0B'
                      }}
                    />
                  </div>
                </div>

                {/* Reward + Wish-Right Ticket Details */}
                <div className="reward-details-box">
                  <div className="reward-detail-line">
                    <span className="reward-detail-label">🎁 สิ่งที่จะได้รับทันที:</span>
                    <span className="reward-detail-value">{copy.rewardTitle}</span>
                  </div>
                  <div className="reward-detail-divider" />
                  <div className="reward-detail-line">
                    <span className="reward-detail-label">✨ สิทธิ์ขอพรพิเศษจากคุณแม่:</span>
                    <span className="reward-detail-value">{copy.wishRight}</span>
                  </div>
                </div>

                {/* Action Footer */}
                <div style={{ marginTop: 12 }}>
                  {claimStatus === 'fulfilled' ? (
                    <div className="reward-status-pill fulfilled">
                      <CheckCircle2 size={15} /> คุณแม่มอบรางวัลเรียบร้อยแล้ว! 🏆
                    </div>
                  ) : claimStatus === 'requested' ? (
                    <div className="reward-status-pill requested">
                      <Ticket size={15} /> ส่งคูปองให้คุณแม่แล้ว (รอคุณแม่มอบรางวัลในโหมดคุณแม่)
                    </div>
                  ) : isUnlocked ? (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ width: '100%', justifyContent: 'center' }}
                      onClick={() => {
                        onClaimReward(m.id);
                        setCelebrationMsg(`🎟️ ส่งคูปองรางวัล "${m.titleTh}" ให้คุณแม่เรียบร้อยแล้ว!`);
                      }}
                    >
                      <Ticket size={15} /> ปลดล็อคแล้ว! กดขอรับรางวัลกับคุณแม่
                    </button>
                  ) : (
                    <div className="reward-status-pill locked">
                      <Lock size={14} /> สะสมเพิ่มอีก {daysRemainingForReward} วัน เพื่อเปิดหีบสมบัตินี้!
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
