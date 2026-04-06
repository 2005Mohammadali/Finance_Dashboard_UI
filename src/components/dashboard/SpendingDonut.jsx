import { useEffect, useState } from 'react';
import { donutSegments } from '../../data/dashboardData';

const RADIUS = 60;
const CIRC = 2 * Math.PI * RADIUS;
const GAP_RATIO = 0.93;

function getOffset(segments, index) {
  const preceding = segments.slice(0, index).reduce((sum, s) => sum + s.pct, 0);
  return -(CIRC * preceding);
}

export function SpendingDonut() {
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--on-surface)', marginBottom: 4 }}>
        Spending Breakdown
      </div>
      <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.7, marginBottom: 20 }}>
        October 2023
      </div>

      {/* Donut SVG */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24, position: 'relative' }}>
        <svg width="160" height="160" viewBox="0 0 160 160">
          {/* Track */}
          <circle cx="80" cy="80" r={RADIUS} fill="none" stroke="var(--surface-high)" strokeWidth="18" />

          {/* Segments */}
          {donutSegments.map((seg, i) => (
            <circle
              key={seg.label}
              cx="80" cy="80" r={RADIUS}
              fill="none"
              stroke={seg.color}
              strokeWidth="18"
              strokeLinecap="round"
              strokeDasharray={drawn ? `${CIRC * seg.pct * GAP_RATIO} ${CIRC}` : `0 ${CIRC}`}
              strokeDashoffset={getOffset(donutSegments, i)}
              style={{
                transition: `stroke-dasharray 900ms ${i * 150}ms cubic-bezier(0.34, 1.1, 0.64, 1)`,
                transformOrigin: 'center',
                transform: 'rotate(-90deg)',
              }}
            />
          ))}
        </svg>

        {/* Center label */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center', pointerEvents: 'none',
        }}>
          <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)', opacity: 0.6, display: 'block' }}>
            Total
          </span>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--on-surface)', display: 'block' }}>
            $3.8k
          </span>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {donutSegments.map(seg => (
          <div key={seg.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: seg.color, flexShrink: 0 }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--on-surface)' }}>{seg.label}</span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--on-surface-variant)' }}>
              {Math.round(seg.pct * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
