import { useState } from 'react';
import { insightsSummaryCards } from '../../data/insightsData';

export function InsightsSummaryCards() {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: 20,
    }} className="insights-summary-grid">
      {insightsSummaryCards.map(card =>
        card.type === 'top'
          ? <TopCategoryCard key={card.id} card={card} />
          : <InsightsStatCard key={card.id} card={card} />
      )}
    </div>
  );
}

function TopCategoryCard({ card }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dim) 100%)',
        borderRadius: 'var(--radius-lg)',
        padding: '28px 28px 24px',
        boxShadow: hovered
          ? '0 12px 32px rgba(79,139,201,0.40)'
          : '0 6px 24px rgba(79,139,201,0.28)',
        display: 'flex', flexDirection: 'column',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'transform 250ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 250ms ease',
        cursor: 'default', position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Decorative circle */}
      <div style={{
        position: 'absolute', right: -20, top: -20,
        width: 110, height: 110, borderRadius: '50%',
        background: 'rgba(255,255,255,0.08)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', right: 24, bottom: -30,
        width: 80, height: 80, borderRadius: '50%',
        background: 'rgba(255,255,255,0.05)',
        pointerEvents: 'none',
      }} />

      {/* Icon + badge row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 'var(--radius-md)',
          background: 'rgba(255,255,255,0.18)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#fff' }}>{card.icon}</span>
        </div>
        <span style={{
          fontSize: 11, fontWeight: 700,
          color: 'rgba(255,255,255,0.85)',
          background: 'rgba(255,255,255,0.15)',
          padding: '3px 10px', borderRadius: 'var(--radius-full)',
          letterSpacing: '0.04em',
        }}>
          {card.badge}
        </span>
      </div>

      {/* Label */}
      <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.65)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
        {card.label}
      </p>
      {/* Value */}
      <p style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 900, letterSpacing: '-0.03em', color: '#fff', lineHeight: 1, marginBottom: 8 }}>
        {card.value}
      </p>
      {/* Sub */}
      <p style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.65)' }}>
        {card.sub}
      </p>
    </div>
  );
}

function InsightsStatCard({ card }) {
  const [hovered, setHovered] = useState(false);
  const showChange = card.change !== null;
  const isNeutral = card.positive === null;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--card-bg)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px 24px 20px',
        boxShadow: hovered ? '0px 28px 48px rgba(42,52,58,0.10)' : 'var(--shadow-ambient)',
        display: 'flex', flexDirection: 'column',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'transform 250ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 250ms ease',
        cursor: 'default',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 'var(--radius-md)',
          background: card.iconBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: card.iconColor }}>{card.icon}</span>
        </div>
        {showChange && (
          <span style={{
            fontSize: 11.5, fontWeight: 700,
            color: isNeutral ? 'var(--on-surface-variant)' : card.positive ? '#006c56' : '#a83836',
            background: isNeutral ? 'var(--surface-high)' : card.positive ? 'rgba(0,108,86,0.08)' : 'rgba(168,56,54,0.08)',
            padding: '3px 8px', borderRadius: 'var(--radius-full)',
          }}>
            {card.change}
          </span>
        )}
      </div>
      <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--on-surface-variant)', opacity: 0.7, marginBottom: 6 }}>
        {card.label}
      </p>
      <p style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--on-surface)' }}>
        {card.value}
      </p>
    </div>
  );
}
