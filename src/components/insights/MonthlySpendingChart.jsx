import { useState, useEffect } from 'react';
import { monthlySpendingData } from '../../data/insightsData';

export function MonthlySpendingChart() {
  const [period, setPeriod] = useState('6M');
  const [animated, setAnimated] = useState(false);
  const [tooltip, setTooltip] = useState(null);

  const data = monthlySpendingData[period];
  const allValues = data.flatMap(d => [d.income, d.expenses]);
  const max = Math.max(...allValues);

  useEffect(() => {
    setAnimated(false);
    const t = setTimeout(() => setAnimated(true), 80);
    return () => clearTimeout(t);
  }, [period]);

  return (
    <div style={{
      background: 'var(--card-bg)',
      borderRadius: 'var(--radius-lg)',
      padding: 28,
      boxShadow: 'var(--shadow-ambient)',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--on-surface)', marginBottom: 4 }}>
            Monthly Spending Comparison
          </h3>
          <p style={{ fontSize: 12, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.7 }}>
            Income vs. expenses over time
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Legend */}
          <div style={{ display: 'flex', gap: 14 }}>
            <LegendDot color="var(--primary)" label="Income" />
            <LegendDot color="var(--error)" label="Expenses" />
          </div>
          {/* Period toggle */}
          <div style={{ display: 'flex', background: 'var(--surface-high)', borderRadius: 'var(--radius-full)', padding: 3, gap: 2 }}>
            {['6M', '1Y'].map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                style={{
                  padding: '4px 14px', borderRadius: 'var(--radius-full)',
                  border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700,
                  background: period === p ? 'var(--primary)' : 'transparent',
                  color: period === p ? '#fff' : 'var(--on-surface-variant)',
                  boxShadow: period === p ? '0 2px 6px rgba(79,139,201,0.35)' : 'none',
                  transition: 'background 200ms, color 200ms',
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div style={{ position: 'relative' }}>
        {/* Y-axis grid lines */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          paddingBottom: 32, pointerEvents: 'none',
        }}>
          {[0, 1, 2, 3, 4].map(i => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 9.5, fontWeight: 600, color: 'var(--on-surface-variant)', opacity: 0.5, width: 36, textAlign: 'right', flexShrink: 0 }}>
                ${Math.round(max * (1 - i / 4) / 1000)}k
              </span>
              <div style={{ flex: 1, height: 1, background: 'var(--surface-high)', opacity: 0.7 }} />
            </div>
          ))}
        </div>

        {/* Bars */}
        <div style={{
          display: 'flex', alignItems: 'flex-end', gap: 0,
          height: 220, paddingBottom: 32, paddingLeft: 44,
        }}>
          {data.map((d, i) => {
            const incomePct = (d.income / max) * 85;
            const expPct = (d.expenses / max) * 85;
            return (
              <div
                key={`${period}-${i}`}
                style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: 8, position: 'relative' }}
                onMouseEnter={() => setTooltip(i)}
                onMouseLeave={() => setTooltip(null)}
              >
                {/* Tooltip */}
                {tooltip === i && (
                  <div style={{
                    position: 'absolute', top: -70, left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--card-bg)',
                    border: '1px solid rgba(169,179,187,0.2)',
                    borderRadius: 'var(--radius-md)',
                    padding: '8px 12px',
                    boxShadow: '0 4px 20px rgba(42,52,58,0.12)',
                    zIndex: 10, whiteSpace: 'nowrap',
                    animation: 'fadeIn 120ms ease',
                  }}>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 800, color: 'var(--secondary)', marginBottom: 2 }}>
                      ↑ ${(d.income / 1000).toFixed(1)}k
                    </p>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 800, color: 'var(--error)' }}>
                      ↓ ${(d.expenses / 1000).toFixed(1)}k
                    </p>
                  </div>
                )}

                {/* Bar pair */}
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, width: '70%' }}>
                  <div style={{
                    flex: 1, borderRadius: '4px 4px 0 0',
                    background: 'linear-gradient(180deg, var(--primary) 0%, rgba(79,139,201,0.15) 100%)',
                    height: animated ? `${incomePct}%` : '0%',
                    minHeight: animated ? 4 : 0,
                    transition: `height 650ms ${i * 40}ms cubic-bezier(0.34,1.1,0.64,1)`,
                  }} />
                  <div style={{
                    flex: 1, borderRadius: '4px 4px 0 0',
                    background: 'linear-gradient(180deg, var(--error) 0%, rgba(168,56,54,0.12) 100%)',
                    height: animated ? `${expPct}%` : '0%',
                    minHeight: animated ? 4 : 0,
                    transition: `height 650ms ${i * 40 + 60}ms cubic-bezier(0.34,1.1,0.64,1)`,
                  }} />
                </div>

                <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--on-surface-variant)', opacity: 0.6 }}>
                  {d.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function LegendDot({ color, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ width: 10, height: 10, borderRadius: 2, background: color, flexShrink: 0 }} />
      <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--on-surface-variant)' }}>{label}</span>
    </div>
  );
}
