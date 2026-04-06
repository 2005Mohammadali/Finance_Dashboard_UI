import { useState, useEffect, useRef } from 'react';
import { chartData } from '../../data/dashboardData';

export function BalanceTrendChart() {
  const [period, setPeriod] = useState('1Y');
  const [bars, setBars] = useState([]);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const data = chartData[period];
    const max = Math.max(...data.map(d => d.value));
    setBars(data.map(d => ({ ...d, pct: (d.value / max) * 85 })));
    // Trigger bar grow after mount
    const t = setTimeout(() => setAnimate(true), 80);
    return () => clearTimeout(t);
  }, [period]);

  const handlePeriodChange = (p) => {
    setAnimate(false);
    setPeriod(p);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--on-surface)' }}>
            Balance Trend
          </div>
          <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--on-surface-variant)', marginTop: 3, opacity: 0.7 }}>
            Last {period === '1Y' ? '12' : '6'} months
          </div>
        </div>
        <div style={{ display: 'flex', background: 'var(--surface-high)', borderRadius: 'var(--radius-full)', padding: 3, gap: 2 }}>
          {['1Y', '6M'].map(p => (
            <button
              key={p}
              onClick={() => handlePeriodChange(p)}
              style={{
                padding: '4px 12px', borderRadius: 'var(--radius-full)', border: 'none',
                cursor: 'pointer', fontFamily: 'var(--font-body)',
                fontSize: 10.5, fontWeight: 700, letterSpacing: '0.04em',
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

      {/* Chart area */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 8, minHeight: 180, position: 'relative' }}>
        {/* Grid lines */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          pointerEvents: 'none', paddingBottom: 28,
        }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{ width: '100%', height: 1, background: 'var(--surface-high)', opacity: 0.6 }} />
          ))}
        </div>

        {/* Bars */}
        {bars.map((bar, i) => (
          <BarColumn key={`${period}-${i}`} bar={bar} animate={animate} />
        ))}
      </div>
    </div>
  );
}

function BarColumn({ bar, animate }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end', position: 'relative' }}
    >
      {/* Tooltip */}
      {hovered && (
        <div style={{
          position: 'absolute', top: -38,
          left: '50%', transform: 'translateX(-50%)',
          background: 'var(--card-bg)',
          border: '1px solid rgba(169,179,187,0.2)',
          borderRadius: 'var(--radius-sm)',
          padding: '5px 9px',
          fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 800,
          color: 'var(--on-surface)',
          whiteSpace: 'nowrap',
          boxShadow: '0 4px 16px rgba(42,52,58,0.1)',
          zIndex: 5,
          animation: 'fadeIn 120ms ease',
        }}>
          ${(bar.value / 1000).toFixed(0)}k
        </div>
      )}

      {/* Bar */}
      <div style={{
        width: '100%',
        borderRadius: '6px 6px 0 0',
        background: 'linear-gradient(180deg, var(--primary) 0%, rgba(79,139,201,0.12) 100%)',
        height: animate ? `${bar.pct}%` : '0%',
        transition: 'height 700ms cubic-bezier(0.34, 1.1, 0.64, 1)',
        filter: hovered ? 'brightness(1.1)' : 'none',
        cursor: 'pointer',
      }} />

      {/* Label */}
      <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--on-surface-variant)', opacity: 0.6 }}>
        {bar.label}
      </span>
    </div>
  );
}
