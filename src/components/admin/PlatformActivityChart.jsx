import { useEffect, useState } from 'react';
import { platformActivityData, userGrowthData } from '../../data/adminData';

export function PlatformActivityChart() {
  const [animated, setAnimated] = useState(false);
  const [tooltip, setTooltip] = useState(null);
  const max = Math.max(...platformActivityData);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(t);
  }, []);

  const total = platformActivityData.reduce((a, b) => a + b, 0);
  const avg   = Math.round(total / platformActivityData.length);

  return (
    <div style={{
      background: 'var(--card-bg)',
      borderRadius: 'var(--radius-lg)',
      padding: 28,
      boxShadow: 'var(--shadow-ambient)',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--on-surface)', marginBottom: 4 }}>
            Platform Transaction Volume
          </h3>
          <p style={{ fontSize: 12, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.7 }}>
            Daily transactions across all user accounts — last 30 days
          </p>
        </div>
        {/* Summary pills */}
        <div style={{ display: 'flex', gap: 10 }}>
          <StatPill label="Total" value={total.toLocaleString()} color="#0d9488" />
          <StatPill label="Daily avg" value={avg.toLocaleString()} color="#d97706" />
        </div>
      </div>

      {/* Chart */}
      <div style={{ position: 'relative', height: 200 }}>
        {/* Grid lines */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingBottom: 20, pointerEvents: 'none' }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 9, fontWeight: 600, color: 'var(--on-surface-variant)', opacity: 0.45, width: 32, textAlign: 'right', flexShrink: 0 }}>
                {Math.round(max * (1 - i/3))}
              </span>
              <div style={{ flex: 1, height: 1, background: 'var(--surface-high)', opacity: 0.7 }} />
            </div>
          ))}
        </div>

        {/* Bars */}
        <div style={{
          display: 'flex', alignItems: 'flex-end', gap: 3,
          height: '100%', paddingBottom: 20, paddingLeft: 40,
        }}>
          {platformActivityData.map((val, i) => {
            const pct = (val / max) * 82;
            const isHigh = val > avg * 1.15;
            return (
              <div
                key={i}
                style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', position: 'relative' }}
                onMouseEnter={() => setTooltip(i)}
                onMouseLeave={() => setTooltip(null)}
              >
                {tooltip === i && (
                  <div style={{
                    position: 'absolute', top: -42, left: '50%', transform: 'translateX(-50%)',
                    background: 'var(--card-bg)', border: '1px solid rgba(169,179,187,0.2)',
                    borderRadius: 'var(--radius-sm)', padding: '5px 10px',
                    fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 800,
                    color: 'var(--on-surface)', whiteSpace: 'nowrap',
                    boxShadow: '0 4px 16px rgba(13,148,136,0.12)', zIndex: 5,
                    animation: 'fadeIn 100ms ease',
                  }}>
                    Day {i + 1}: {val}
                  </div>
                )}
                <div style={{
                  width: '100%', borderRadius: '3px 3px 0 0',
                  background: isHigh
                    ? 'linear-gradient(180deg, #d97706 0%, rgba(217,119,6,0.15) 100%)'
                    : 'linear-gradient(180deg, #0d9488 0%, rgba(13,148,136,0.12) 100%)',
                  height: animated ? `${pct}%` : '0%',
                  minHeight: animated ? 3 : 0,
                  transition: `height 500ms ${i * 18}ms cubic-bezier(0.34,1.1,0.64,1)`,
                  cursor: 'pointer',
                  filter: tooltip === i ? 'brightness(1.15)' : 'none',
                }} />
              </div>
            );
          })}
        </div>
      </div>

      {/* X-axis labels */}
      <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: 40, marginTop: 6 }}>
        {['Day 1', 'Day 10', 'Day 20', 'Day 30'].map(l => (
          <span key={l} style={{ fontSize: 10, fontWeight: 600, color: 'var(--on-surface-variant)', opacity: 0.5 }}>{l}</span>
        ))}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 16, marginTop: 16, paddingLeft: 40 }}>
        <LegendItem color="#0d9488" label="Normal volume" />
        <LegendItem color="#d97706" label="Above average (15%+)" />
      </div>
    </div>
  );
}

function StatPill({ label, value, color }) {
  return (
    <div style={{
      padding: '6px 14px', borderRadius: 'var(--radius-full)',
      background: color + '12', textAlign: 'center',
    }}>
      <p style={{ fontSize: 9.5, fontWeight: 700, color, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 2 }}>{label}</p>
      <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 800, color: 'var(--on-surface)' }}>{value}</p>
    </div>
  );
}

function LegendItem({ color, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
      <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--on-surface-variant)', opacity: 0.7 }}>{label}</span>
    </div>
  );
}
