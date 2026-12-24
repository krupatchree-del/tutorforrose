import React, { useMemo } from 'react';
import { SUBJECT_MAP } from '../data/curriculum';
import {
  MILESTONE_BY_DAY,
  type JourneyDayPlan,
  type JourneyKingdom
} from '../data/journeyMap';

export interface DayNodeStatus {
  cleared: boolean;
  autoCleared: boolean;
  manualCleared: boolean;
  inProgress: boolean;
  minutesLogged: number;
  checkedCount: number;
  totalTasks: number;
}

interface PirateTreasureMapProps {
  kingdom: JourneyKingdom;
  days: JourneyDayPlan[];
  dayStatusMap: Record<number, DayNodeStatus>;
  currentDayNum: number;
  selectedDayNum: number;
  totalClearedDays: number;
  studentName: string;
  onSelectDay: (dayNumber: number) => void;
}

interface Point {
  x: number;
  y: number;
}

/**
 * Generates organic winding pirate-trail coordinates across the parchment island.
 * Supports 28 days (4 rows x 7 cols) for Kingdoms 1-5 and 42 days (6 rows x 7 cols) for Kingdom 6.
 */
function computeTrailPoints(count: number, viewWidth: number, rowHeight: number, topPad: number): Point[] {
  const cols = 7;
  const leftPad = 104;
  const rightPad = 104;
  const usableW = viewWidth - leftPad - rightPad;
  const stepX = usableW / (cols - 1);

  const pts: Point[] = [];
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / cols);
    const colInRow = i % cols;
    const reversed = row % 2 === 1;
    const col = reversed ? cols - 1 - colInRow : colInRow;

    // Gentle organic S-wave wobble so it feels like a real hand-drawn treasure trail, not a rigid grid
    const waveY = Math.sin(col * 1.15 + row * 1.7) * 18;
    const edgeBendX = col === 0 ? 10 : col === cols - 1 ? -10 : 0;
    const x = Math.round(leftPad + col * stepX + edgeBendX);
    const y = Math.round(topPad + row * rowHeight + waveY);
    pts.push({ x, y });
  }
  return pts;
}

/**
 * Builds a smooth quadratic/Catmull-like SVG path connecting all stepping stones.
 */
function buildSmoothPath(points: Point[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];

    // If turning down to next row (same approximate X, vertical drop), make a wide scenic pirate loop!
    const dx = Math.abs(p1.x - p0.x);
    const dy = p1.y - p0.y;
    if (dx < 45 && dy > 40) {
      const isRightSide = p0.x > 460;
      const bulgeX = isRightSide ? Math.min(895, p0.x + 62) : Math.max(45, p0.x - 62);
      const midY = (p0.y + p1.y) / 2;
      d += ` Q ${bulgeX} ${midY}, ${p1.x} ${p1.y}`;
    } else {
      const midX = (p0.x + p1.x) / 2;
      const midY = (p0.y + p1.y) / 2 + (i % 2 === 0 ? -9 : 9);
      d += ` Q ${midX} ${midY}, ${p1.x} ${p1.y}`;
    }
  }
  return d;
}

/**
 * Unique sculpted island silhouette & adventure landmarks per Kingdom (1..6)
 */
const IslandScenery: React.FC<{ kingdomId: number; width: number; height: number }> = ({
  kingdomId,
  width,
  height
}) => {
  const isTall = height > 760;

  // Hand-crafted organic parchment island shore polygon tailored for 4-row vs 6-row maps
  const islandPath = isTall
    ? `M 64,95
       C 120,42 290,34 455,48
       C 635,34 810,48 878,108
       C 918,170 906,295 884,385
       C 916,475 918,620 886,740
       C 910,835 882,930 795,956
       C 640,982 470,962 320,972
       C 175,980 78,944 52,865
       C 24,760 44,625 34,505
       C 20,375 34,210 64,95 Z`
    : `M 66,86
       C 145,34 320,28 480,44
       C 655,28 815,44 878,104
       C 918,175 904,315 884,420
       C 912,515 894,615 812,654
       C 668,690 488,666 324,680
       C 168,688 74,650 48,572
       C 22,475 44,340 34,225
       C 28,160 40,112 66,86 Z`;

  return (
    <g>
      {/* Subtle ocean wave ripples around the parchment sea */}
      <g stroke="#7C6342" strokeOpacity="0.22" strokeWidth="1.6" fill="none" strokeLinecap="round">
        <path d="M 24 44 q 10 -6 20 0 t 20 0" />
        <path d="M 852 46 q 10 -6 20 0 t 20 0" />
        <path d="M 18 320 q 9 -5 18 0 t 18 0" />
        <path d="M 880 280 q 10 -5 20 0 t 20 0" />
        <path d="M 24 620 q 10 -5 20 0 t 20 0" />
        <path d={`M 855 ${height - 52} q 10 -5 20 0 t 20 0`} />
        <path d={`M 36 ${height - 34} q 12 -5 24 0 t 24 0`} />
      </g>

      {/* Nautical Rhumb Lines radiating softly from compass */}
      <g stroke="#8B6E47" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="4 6">
        <line x1="848" y1="86" x2="120" y2={height - 40} />
        <line x1="848" y1="86" x2="40" y2="260" />
        <line x1="848" y1="86" x2="540" y2={height - 20} />
        <line x1="848" y1="86" x2="848" y2={height - 25} />
      </g>

      {/* Shallow turquoise coastal glow */}
      <path d={islandPath} fill="none" stroke="#629B96" strokeOpacity="0.24" strokeWidth="20" strokeLinejoin="round" />
      <path d={islandPath} fill="none" stroke="#85B5AF" strokeOpacity="0.18" strokeWidth="36" strokeLinejoin="round" />

      {/* Main Sculpted Island Landmass (Warm Aged Parchment Land) */}
      <path
        d={islandPath}
        fill="url(#islandLandGrad)"
        stroke="#7D5A34"
        strokeWidth="2.8"
        strokeLinejoin="round"
        filter="url(#islandShadow)"
      />

      {/* Inner coastal hatching contour */}
      <path
        d={islandPath}
        fill="none"
        stroke="#A47D4F"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeDasharray="6 4"
        transform="translate(14, 10) scale(0.97)"
      />

      {/* Decorative topographic hills & island-specific adventure landmarks */}
      <g opacity="0.52">
        {/* Soft hand-drawn mountain ridges in background */}
        <path d="M 145 148 L 166 122 L 188 148 M 162 126 L 176 144" fill="none" stroke="#8C6A3E" strokeWidth="2" strokeLinecap="round" />
        <path d="M 675 144 L 700 112 L 725 144 M 695 118 L 711 138" fill="none" stroke="#8C6A3E" strokeWidth="2" strokeLinecap="round" />
        <path d={`M 235 ${height - 96} L 258 ${height - 124} L 282 ${height - 96}`} fill="none" stroke="#8C6A3E" strokeWidth="2" strokeLinecap="round" />
        <path d={`M 655 ${height - 102} L 680 ${height - 134} L 706 ${height - 102}`} fill="none" stroke="#8C6A3E" strokeWidth="2" strokeLinecap="round" />

        {/* Tiny hand-drawn palm trees / pines scattered along shores */}
        {[
          { x: 96, y: 248 },
          { x: 836, y: 215 },
          { x: 94, y: 495 },
          { x: 830, y: 505 },
          ...(isTall ? [{ x: 102, y: 760 }, { x: 828, y: 780 }] : [])
        ].map((p, idx) => (
          <g key={idx} transform={`translate(${p.x}, ${p.y})`}>
            <path d="M 0 10 Q 3 0 0 -10" stroke="#7A5631" strokeWidth="2.2" fill="none" />
            <path d="M 0 -10 Q -10 -14 -14 -7 M 0 -10 Q 10 -14 14 -7 M 0 -10 Q -5 -18 2 -20 M 0 -10 Q 7 -18 11 -13" stroke="#537A48" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        ))}

        {/* Kingdom-specific themed landmark badges on the parchment */}
        {kingdomId === 1 && (
          <g transform="translate(80, 108)" fontSize="22">
            <text x="0" y="0">🌴</text>
            <text x="724" y={height - 190}>⚓</text>
          </g>
        )}
        {kingdomId === 2 && (
          <g transform="translate(80, 108)" fontSize="24">
            <text x="0" y="0">🌋</text>
            <text x="724" y={height - 195}>🧭</text>
          </g>
        )}
        {kingdomId === 3 && (
          <g transform="translate(80, 108)" fontSize="24">
            <text x="0" y="0">🌉</text>
            <text x="724" y={height - 195}>💎</text>
          </g>
        )}
        {kingdomId === 4 && (
          <g transform="translate(80, 108)" fontSize="24">
            <text x="0" y="0">🗼</text>
            <text x="724" y={height - 195}>⚡</text>
          </g>
        )}
        {kingdomId === 5 && (
          <g transform="translate(80, 108)" fontSize="24">
            <text x="0" y="0">🏰</text>
            <text x="724" y={height - 195}>👑</text>
          </g>
        )}
        {kingdomId === 6 && (
          <g transform="translate(80, 108)" fontSize="24">
            <text x="0" y="0">🏔️</text>
            <text x="720" y={height - 210}>🎓</text>
          </g>
        )}
      </g>

      {/* Vintage Pirate Sailing Ship anchored in the sea corner */}
      <g transform={`translate(56, ${height - 86})`} opacity="0.88">
        <path d="M -22 10 Q 0 22 24 10 L 18 2 L -18 2 Z" fill="#6F4324" stroke="#3E2312" strokeWidth="1.5" />
        <line x1="0" y1="2" x2="0" y2="-22" stroke="#3E2312" strokeWidth="2.2" />
        <path d="M 1 -20 Q 17 -12 1 -2 Z" fill="#FFF7E2" stroke="#8B6E47" strokeWidth="1.2" />
        <path d="M -2 -16 Q -14 -10 -2 -3 Z" fill="#FDE8C4" stroke="#8B6E47" strokeWidth="1.2" />
        <path d="M 0 -22 L 9 -25 L 0 -28 Z" fill="#DC2626" />
        <path d="M -28 19 Q -14 14 0 19 T 28 19" fill="none" stroke="#53858A" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* Ornate Antique Compass Rose (Top-Right Sea Corner) */}
      <g transform={`translate(${width - 66}, 66)`} opacity="0.82">
        <circle cx="0" cy="0" r="34" fill="#FBF2DC" fillOpacity="0.65" stroke="#7A5631" strokeWidth="1.6" />
        <circle cx="0" cy="0" r="28" fill="none" stroke="#A67C46" strokeWidth="1" strokeDasharray="3 3" />
        {/* 4 cardinal points */}
        <polygon points="0,-31 6,-6 0,-11 -6,-6" fill="#B91C1C" />
        <polygon points="0,31 6,6 0,11 -6,6" fill="#5C3D21" />
        <polygon points="31,0 6,6 11,0 6,-6" fill="#7A5631" />
        <polygon points="-31,0 -6,6 -11,0 -6,-6" fill="#7A5631" />
        {/* 4 intercardinal spikes */}
        <polygon points="18,-18 5,-2 2,-5" fill="#A67C46" />
        <polygon points="-18,-18 -5,-2 -2,-5" fill="#A67C46" />
        <polygon points="18,18 5,2 2,5" fill="#A67C46" />
        <polygon points="-18,18 -5,2 -2,5" fill="#A67C46" />
        <circle cx="0" cy="0" r="4" fill="#D97706" stroke="#5C3D21" strokeWidth="1.2" />
        <text x="0" y="-36" textAnchor="middle" fontSize="10" fontWeight="800" fill="#7C2D12">N</text>
        <text x="0" y="45" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7A5631">S</text>
        <text x="41" y="3" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7A5631">E</text>
        <text x="-41" y="3" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7A5631">W</text>
      </g>

      {/* Vintage Cartouche Watermark at bottom-center */}
      <g transform={`translate(${width / 2}, ${height - 24})`} opacity="0.68">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="#6B4A26"
          letterSpacing="1.6"
        >
          ✦ TREASURE MAP OF M.1 SUCCESS · เกาะที่ {kingdomId} / 6 ✦
        </text>
      </g>
    </g>
  );
};

export const PirateTreasureMap: React.FC<PirateTreasureMapProps> = ({
  kingdom,
  days,
  dayStatusMap,
  currentDayNum,
  selectedDayNum,
  totalClearedDays,
  studentName,
  onSelectDay
}) => {
  const viewWidth = 940;
  const rows = Math.ceil(days.length / 7);
  const rowHeight = 144;
  const topPad = 128;
  const viewHeight = topPad + (rows - 1) * rowHeight + 132;

  const points = useMemo(
    () => computeTrailPoints(days.length, viewWidth, rowHeight, topPad),
    [days.length, viewWidth, rowHeight, topPad]
  );

  const fullTrailPath = useMemo(() => buildSmoothPath(points), [points]);

  // Calculate furthest cleared or active index in this kingdom so the golden trail lights up behind Rose!
  const progressEndIndex = useMemo(() => {
    let furthest = -1;
    days.forEach((d, idx) => {
      if (dayStatusMap[d.dayNumber]?.cleared || d.dayNumber === currentDayNum) {
        furthest = idx;
      }
    });
    return furthest;
  }, [days, dayStatusMap, currentDayNum]);

  const progressTrailPath = useMemo(() => {
    if (progressEndIndex <= 0) return '';
    return buildSmoothPath(points.slice(0, progressEndIndex + 1));
  }, [points, progressEndIndex]);

  // Where to place the bobbing Explorer Ship / Avatar marker:
  // If today is in this kingdom, put it on today; otherwise on the selected day!
  const explorerDayNum = useMemo(() => {
    const hasToday = days.some((d) => d.dayNumber === currentDayNum);
    return hasToday ? currentDayNum : selectedDayNum;
  }, [days, currentDayNum, selectedDayNum]);

  const weekMarkers = useMemo(() => {
    const out: Array<{ weekNumber: number; x: number; y: number; alignRight: boolean }> = [];
    for (let r = 0; r < rows; r++) {
      const firstDay = days[r * 7];
      if (!firstDay) continue;
      const reversed = r % 2 === 1;
      out.push({
        weekNumber: firstDay.weekNumber,
        x: reversed ? viewWidth - 88 : 88,
        y: topPad + r * rowHeight - 54,
        alignRight: reversed
      });
    }
    return out;
  }, [days, rows, rowHeight, topPad, viewWidth]);

  return (
    <div className="pirate-map-frame">
      {/* Antique Brass Corner Rivets */}
      <span className="pirate-rivet tl" aria-hidden="true" />
      <span className="pirate-rivet tr" aria-hidden="true" />
      <span className="pirate-rivet bl" aria-hidden="true" />
      <span className="pirate-rivet br" aria-hidden="true" />

      {/* Vintage Scroll Header Ribbon */}
      <div className="pirate-scroll-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '1.8rem' }}>{kingdom.emoji}</span>
          <div>
            <div className="pirate-scroll-kicker">
              ⚓ เกาะมหาสมบัติที่ {kingdom.id} · DAY {kingdom.startDay} – DAY {kingdom.endDay}
            </div>
            <h2 className="pirate-scroll-title">{kingdom.nameTh}</h2>
          </div>
        </div>
        <div className="pirate-scroll-legend-mini">
          <span>🔴 ตราครั่ง ⭐ = ผ่านแล้ว</span>
          <span>⛵ = ตำแหน่ง{studentName}</span>
          <span>❌🎁 = หีบสมบัติรางวัล</span>
        </div>
      </div>

      {/* Main Illustrated SVG Treasure Map */}
      <div className="pirate-svg-wrapper">
        <svg
          viewBox={`0 0 ${viewWidth} ${viewHeight}`}
          className="pirate-svg-canvas"
          role="img"
          aria-label={`แผนที่โจรสลัด ${kingdom.nameTh} วันที่ ${kingdom.startDay} ถึง ${kingdom.endDay}`}
        >
          <defs>
            {/* Sea parchment gradient */}
            <radialGradient id="seaParchmentGrad" cx="50%" cy="46%" r="65%">
              <stop offset="0%" stopColor="#E6D5B3" />
              <stop offset="65%" stopColor="#D4BC90" />
              <stop offset="100%" stopColor="#B89B6A" />
            </radialGradient>

            {/* Warm golden-ivory island terrain gradient */}
            <linearGradient id="islandLandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FCF3DC" />
              <stop offset="50%" stopColor="#F4E2BC" />
              <stop offset="100%" stopColor="#E6CB96" />
            </linearGradient>

            {/* Glowing golden conquered trail gradient */}
            <linearGradient id="conqueredTrailGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>

            {/* Soft drop shadows for island and medallions */}
            <filter id="islandShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#5C401E" floodOpacity="0.28" />
            </filter>
            <filter id="nodeShadow" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#3F2710" floodOpacity="0.32" />
            </filter>
            <filter id="glowGold" x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#F59E0B" floodOpacity="0.7" />
            </filter>
          </defs>

          {/* Outer Aged Sea Background */}
          <rect x="0" y="0" width={viewWidth} height={viewHeight} rx="18" fill="url(#seaParchmentGrad)" />

          {/* Subtle double vintage map border */}
          <rect
            x="10"
            y="10"
            width={viewWidth - 20}
            height={viewHeight - 20}
            rx="14"
            fill="none"
            stroke="#6E4E28"
            strokeWidth="2.5"
            strokeOpacity="0.55"
          />
          <rect
            x="16"
            y="16"
            width={viewWidth - 32}
            height={viewHeight - 32}
            rx="10"
            fill="none"
            stroke="#6E4E28"
            strokeWidth="1"
            strokeDasharray="6 4"
            strokeOpacity="0.4"
          />

          {/* Island Topography, Sea Waves, Ship, Palm Trees & Compass Rose */}
          <IslandScenery kingdomId={kingdom.id} width={viewWidth} height={viewHeight} />

          {/* Week Banner Tags along each winding row */}
          {weekMarkers.map((wm) => (
            <g key={wm.weekNumber} transform={`translate(${wm.x}, ${wm.y})`}>
              <rect
                x="-46"
                y="-13"
                width="92"
                height="22"
                rx="11"
                fill="#5C3A1E"
                fillOpacity="0.88"
                stroke="#E8C98E"
                strokeWidth="1.2"
              />
              <text
                x="0"
                y="2"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#FEF3C7"
              >
                สัปดาห์ที่ {wm.weekNumber}
              </text>
            </g>
          ))}

          {/* Base Pirate Footstep Trail (Aged Sepia Ink Dashed Path) */}
          <path
            d={fullTrailPath}
            fill="none"
            stroke="#7C5328"
            strokeOpacity="0.32"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={fullTrailPath}
            fill="none"
            stroke="#6E431D"
            strokeOpacity="0.78"
            strokeWidth="4.2"
            strokeDasharray="10 9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Conquered Glowing Golden Trail up to Rose's furthest cleared / active spot */}
          {progressTrailPath && (
            <path
              d={progressTrailPath}
              fill="none"
              stroke="url(#conqueredTrailGrad)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#glowGold)"
            />
          )}

          {/* Day Stepping-Stone Medallions (Every Single Day!) */}
          {days.map((day, idx) => {
            const pt = points[idx];
            if (!pt) return null;

            const st = dayStatusMap[day.dayNumber];
            const isCleared = Boolean(st?.cleared);
            const isProgress = Boolean(st?.inProgress);
            const isToday = day.dayNumber === currentDayNum;
            const isSelected = day.dayNumber === selectedDayNum;
            const isExplorerHere = day.dayNumber === explorerDayNum;
            const milestone = MILESTONE_BY_DAY[day.dayNumber];
            const milestoneUnlocked = milestone
              ? totalClearedDays >= milestone.requiredClearedDays
              : false;

            const radius = milestone ? 27 : isToday ? 25 : 22;

            return (
              <g
                key={day.dayNumber}
                transform={`translate(${pt.x}, ${pt.y})`}
                className="pirate-node-group"
                onClick={() => onSelectDay(day.dayNumber)}
                role="button"
                tabIndex={0}
                aria-label={`Day ${day.dayNumber} ${day.shortDateTh} ${day.titleTh}${isCleared ? ' ผ่านแล้ว' : ''}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDay(day.dayNumber);
                  }
                }}
              >
                {/* Crimson "X Marks The Spot" painted behind Milestone Treasure Days! */}
                {milestone && (
                  <g opacity={milestoneUnlocked ? 0.92 : 0.72}>
                    <line x1="-34" y1="-34" x2="34" y2="34" stroke="#B91C1C" strokeWidth="7" strokeLinecap="round" />
                    <line x1="34" y1="-34" x2="-34" y2="34" stroke="#B91C1C" strokeWidth="7" strokeLinecap="round" />
                  </g>
                )}

                {/* Selection Aura Ring */}
                {isSelected && (
                  <circle
                    cx="0"
                    cy="0"
                    r={radius + 9}
                    fill="none"
                    stroke="#E11D48"
                    strokeWidth="3.5"
                    strokeDasharray="6 4"
                    className="pirate-selected-ring"
                  />
                )}

                {/* Today Pulsing Beacon Ring */}
                {isToday && (
                  <circle
                    cx="0"
                    cy="0"
                    r={radius + 6}
                    fill="#E11D48"
                    fillOpacity="0.22"
                    className="pirate-today-pulse"
                  />
                )}

                {/* Main Medallion Circle */}
                <circle
                  cx="0"
                  cy="0"
                  r={radius}
                  fill={
                    isCleared
                      ? '#059669'
                      : milestone
                        ? '#FEF08A'
                        : isToday
                          ? '#E11D48'
                          : isProgress
                            ? '#FDE68A'
                            : '#FFFBF0'
                  }
                  stroke={
                    isCleared
                      ? '#FEF08A'
                      : milestone
                        ? '#B45309'
                        : isToday
                          ? '#FFF1F2'
                          : isProgress
                            ? '#D97706'
                            : '#7A5631'
                  }
                  strokeWidth={isCleared || milestone || isToday ? 3.5 : 2.4}
                  filter={milestone ? 'url(#glowGold)' : 'url(#nodeShadow)'}
                />

                {/* Inner decorative compass ring */}
                <circle
                  cx="0"
                  cy="0"
                  r={radius - 5}
                  fill="none"
                  stroke={isCleared || isToday ? '#FFFFFF' : '#B58D59'}
                  strokeOpacity={isCleared || isToday ? 0.45 : 0.35}
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />

                {/* Center Emblem */}
                {isCleared ? (
                  <>
                    <text x="0" y="-1" textAnchor="middle" fontSize="16" fontWeight="800" fill="#FEF08A">
                      ★
                    </text>
                    <text x="0" y="13" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">
                      D{day.dayNumber}
                    </text>
                  </>
                ) : milestone ? (
                  <>
                    <text x="0" y="2" textAnchor="middle" fontSize="19">
                      {milestone.emoji}
                    </text>
                    <text x="0" y="18" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#78350F">
                      D{day.dayNumber}
                    </text>
                  </>
                ) : (
                  <>
                    <text
                      x="0"
                      y="2"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="800"
                      fill={isToday ? '#FFFFFF' : '#4A3117'}
                    >
                      D{day.dayNumber}
                    </text>
                    <text
                      x="0"
                      y="13"
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="700"
                      fill={isToday ? '#FFE4E6' : '#855E34'}
                    >
                      {day.focusModuleIds[0]}
                    </text>
                  </>
                )}

                {/* Cleared Wax Seal Badge (Top-Right of Cleared Node) */}
                {isCleared && (
                  <g transform={`translate(${radius - 4}, ${-radius + 4})`}>
                    <circle cx="0" cy="0" r="9.5" fill="#B91C1C" stroke="#FEF08A" strokeWidth="1.6" />
                    <text x="0" y="3.5" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FEF08A">
                      ✓
                    </text>
                  </g>
                )}

                {/* Floating Explorer Ship / Pin showing EXACTLY where Rose is on the map! */}
                {isExplorerHere && (
                  <g transform={`translate(0, ${-radius - 16})`} className="pirate-explorer-bob">
                    <rect
                      x="-40"
                      y="-21"
                      width="80"
                      height="21"
                      rx="10.5"
                      fill="#9F1239"
                      stroke="#FEF08A"
                      strokeWidth="1.8"
                    />
                    <polygon points="-5,0 5,0 0,6" fill="#9F1239" />
                    <text x="0" y="-7" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">
                      {isToday ? '⛵ อยู่นี่!' : '📍 ดูด่านนี้'}
                    </text>
                  </g>
                )}

                {/* Subject Gem Dots + Short Thai Date Label Below Stepping Stone */}
                <g transform={`translate(0, ${radius + 14})`}>
                  <rect
                    x="-28"
                    y="-9"
                    width="56"
                    height="17"
                    rx="8.5"
                    fill={milestone ? '#78350F' : '#FAF0D7'}
                    fillOpacity={milestone ? 0.92 : 0.88}
                    stroke={milestone ? '#F59E0B' : '#B58D59'}
                    strokeWidth="1"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fill={milestone ? '#FEF08A' : '#4A3117'}
                  >
                    {milestone ? `🎁 ${day.shortDateTh}` : day.shortDateTh}
                  </text>

                  {/* Tiny colored subject dots under date pill */}
                  <g transform="translate(0, 14)">
                    {day.primarySubjects.slice(0, 3).map((sid, sIdx) => {
                      const totalDots = Math.min(3, day.primarySubjects.length);
                      const dotX = (sIdx - (totalDots - 1) / 2) * 10;
                      return (
                        <circle
                          key={sid}
                          cx={dotX}
                          cy="0"
                          r="3.5"
                          fill={SUBJECT_MAP[sid].color}
                          stroke="#FFFBF0"
                          strokeWidth="1"
                        />
                      );
                    })}
                  </g>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Expedition Map Key */}
      <div className="pirate-map-footer">
        <span>👆 แตะที่ช่องวันใดก็ได้บนแผนที่ เพื่อเปิดใบภารกิจของวันนั้นและปั๊มตราผ่านด่าน!</span>
        <span style={{ fontWeight: 700, color: '#7C2D12' }}>
          {kingdom.targetSummaryTh}
        </span>
      </div>
    </div>
  );
};
