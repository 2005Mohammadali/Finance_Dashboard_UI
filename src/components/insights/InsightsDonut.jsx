import { useEffect, useState } from 'react';
import { insightsDonutSegments } from '../../data/insightsData';

const RADIUS = 64;
const CIRC = 2 * Math.PI * RADIUS;
const GAP = 0.91;

function getOffset(segments, index) {
  const preceding = segments.slice(0, index).reduce((s, x) => s + x.pct, 0);
  return -(CIRC * preceding);
}

export function InsightsDonut() {
  const [drawn, setDrawn] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 300);
    return () => clearTimeout(t);
  }, []);

  const totalMonthly = '$3,820';

  return (
    <div style={{
      background: 'var(--card-bg)',
      borderRadius: 'var(--radius-lg)',
      padding: 28,
      boxShadow: 'var(--shadow-ambient)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--on-surface)', marginBottom: 4 }}>
          Spending Breakdown
        </h3>
        <p style={{ fontSize: 12, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.7 }}>
          By category this month
        </p>
      </div>

      {/* Donut + legend side by side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        {/* SVG Donut */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <svg width="168" height="168" viewBox="0 0 168 168">
            <circle cx="84" cy="84" r={RADIUS} fill="none" stroke="var(--surface-high)" strokeWidth="20" />
            {insightsDonutSegments.map((seg, i) => (
              <circle
                key={seg.label}
                cx="84" cy="84" r={RADIUS}
                fill="none"
                stroke={seg.color}
                strokeWidth={hovered === i ? 24 : 20}
                strokeLinecap="round"
                strokeDasharray={drawn ? `${CIRC * seg.pct * GAP} ${CIRC}` : `0 ${CIRC}`}
                strokeDashoffset={getOffset(insightsDonutSegments, i)}
                style={{
                  transition: `stroke-dasharray 850ms ${i * 130}ms cubic-bezier(0.34,1.1,0.64,1), stroke-width 150ms`,
                  transformOrigin: 'center',
                  transform: 'rotate(-90deg)',
                  cursor: 'pointer',
                  filter: hovered === i ? `drop-shadow(0 0 6px ${seg.color}66)` : 'none',
                  opacity: hovered !== null && hovered !== i ? 0.45 : 1,
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              />
            ))}
          </svg>
          {/* Center */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center', pointerEvents: 'none',
          }}>
            {hovered !== null ? (
              <>
                <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--on-surface-variant)', opacity: 0.6, display: 'block' }}>
                  {insightsDonutSegments[hovered].label}
                </span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, color: insightsDonutSegments[hovered].color, display: 'block' }}>
                  {Math.round(insightsDonutSegments[hovered].pct * 100)}%
                </span>
              </>
            ) : (
              <>
                <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--on-surface-variant)', opacity: 0.6, display: 'block' }}>
                  Monthly
                </span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--on-surface)', display: 'block' }}>
                  {totalMonthly}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Legend */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {insightsDonutSegments.map((seg, i) => (
            <div
              key={seg.label}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '6px 10px',
                borderRadius: 'var(--radius-sm)',
                background: hovered === i ? seg.color + '12' : 'transparent',
                transition: 'background 150ms',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: seg.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--on-surface)' }}>{seg.label}</span>
              </div>
              <span style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--on-surface-variant)' }}>
                {Math.round(seg.pct * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
