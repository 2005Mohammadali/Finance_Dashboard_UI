import { useEffect, useState } from 'react';
import { spendingCategories } from '../../data/transactionsData';

export function SpendingByCategory() {
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setFilled(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{
      background: 'var(--card-bg)',
      borderRadius: 'var(--radius-lg)',
      padding: '28px',
      boxShadow: 'var(--shadow-ambient)',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 16, fontWeight: 800,
          letterSpacing: '-0.02em',
          color: 'var(--on-surface)',
        }}>
          Spending by Category
        </h3>
        <button style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 700,
          color: 'var(--primary)', letterSpacing: '0.02em',
        }}>
          View Full Report
        </button>
      </div>

      {/* Category bars */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {spendingCategories.map(cat => (
          <CategoryBar key={cat.label} cat={cat} filled={filled} />
        ))}
      </div>
    </div>
  );
}

function CategoryBar({ cat, filled }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{
          fontSize: 10.5, fontWeight: 700,
          letterSpacing: '0.08em',
          color: 'var(--on-surface-variant)',
          opacity: 0.75,
        }}>
          {cat.label}
        </span>
        <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--on-surface)' }}>
          {cat.pct}%
        </span>
      </div>

      {/* Track */}
      <div style={{
        width: '100%', height: 6,
        background: 'var(--surface-high)',
        borderRadius: 'var(--radius-full)',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          borderRadius: 'var(--radius-full)',
          background: cat.color,
          width: filled ? `${cat.pct}%` : '0%',
          transition: 'width 1.0s cubic-bezier(0.34, 1.1, 0.64, 1)',
        }} />
      </div>
    </div>
  );
}
