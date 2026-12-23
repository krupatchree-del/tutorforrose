import React from 'react';
import { SUBJECTS } from '../data/curriculum';
import type { SubjectId } from '../types';

interface RadarChartProps {
  values: Record<SubjectId, number>;
}

export const RadarChart: React.FC<RadarChartProps> = ({ values }) => {
  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 96;
  const levels = [20, 40, 60, 80, 100];

  const getPoint = (index: number, pct: number) => {
    const angle = (Math.PI * 2 * index) / SUBJECTS.length - Math.PI / 2;
    const r = (pct / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle)
    };
  };

  const dataPolygon = SUBJECTS.map((subj, idx) => {
    const pt = getPoint(idx, Math.max(8, values[subj.id] || 0));
    return `${pt.x},${pt.y}`;
  }).join(' ');

  const targetPolygon = SUBJECTS.map((_, idx) => {
    const pt = getPoint(idx, 80);
    return `${pt.x},${pt.y}`;
  }).join(' ');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label="กราฟเรดาร์ความพร้อมทั้ง 5 วิชา"
      >
        {levels.map((lvl) => {
          const pts = SUBJECTS.map((_, idx) => {
            const p = getPoint(idx, lvl);
            return `${p.x},${p.y}`;
          }).join(' ');
          return (
            <polygon
              key={lvl}
              points={pts}
              fill="none"
              stroke="#E6DFD5"
              strokeWidth={lvl === 80 ? 1.5 : 1}
              strokeDasharray={lvl === 80 ? '4 3' : undefined}
            />
          );
        })}

        {SUBJECTS.map((subj, idx) => {
          const outer = getPoint(idx, 100);
          const labelPt = getPoint(idx, 122);
          return (
            <g key={subj.id}>
              <line x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="#E6DFD5" strokeWidth={1} />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="12"
                fontWeight="700"
                fill={subj.color}
              >
                {subj.shortTh} ({values[subj.id] || 0}%)
              </text>
            </g>
          );
        })}

        <polygon
          points={targetPolygon}
          fill="rgba(5, 150, 105, 0.06)"
          stroke="#059669"
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />

        <polygon
          points={dataPolygon}
          fill="rgba(225, 29, 72, 0.2)"
          stroke="#E11D48"
          strokeWidth={2.5}
        />

        {SUBJECTS.map((subj, idx) => {
          const pt = getPoint(idx, Math.max(8, values[subj.id] || 0));
          return (
            <circle
              key={subj.id}
              cx={pt.x}
              cy={pt.y}
              r={4.5}
              fill={subj.color}
              stroke="#fff"
              strokeWidth={2}
            />
          );
        })}
      </svg>
      <div style={{ display: 'flex', gap: 16, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 99, background: '#E11D48' }} />
          คะแนนความพร้อมปัจจุบัน
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 99, border: '2px dashed #059669' }} />
          เป้าหมายสอบติด (80%)
        </span>
      </div>
    </div>
  );
};
