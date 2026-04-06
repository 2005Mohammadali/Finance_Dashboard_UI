import { useState } from 'react';
import { adminKpiCards } from '../../data/adminData';

export function AdminKpiCards() {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 20,
    }} className="admin-kpi-grid">
      {adminKpiCards.map(card => <AdminKpiCard key={card.id} card={card} />)}
    </div>
  );
}

function AdminKpiCard({ card }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--card-bg)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px 24px 20px',
        boxShadow: hovered ? '0 12px 32px rgba(13,148,136,0.12)' : 'var(--shadow-ambient)',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'transform 250ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 250ms ease',
        cursor: 'default',
      }}
    >
      {/* Icon + change badge */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 'var(--radius-md)',
          background: card.iconBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: card.iconColor }}>
            {card.icon}
          </span>
        </div>
        <span style={{
          fontSize: 11.5, fontWeight: 700,
          color: card.positive ? '#0d9488' : '#a83836',
          background: card.positive ? 'rgba(13,148,136,0.10)' : 'rgba(168,56,54,0.08)',
          padding: '3px 9px', borderRadius: 'var(--radius-full)',
        }}>
          {card.change}
        </span>
      </div>

      {/* Label */}
      <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--on-surface-variant)', opacity: 0.7, marginBottom: 5 }}>
        {card.label}
      </p>

      {/* Value */}
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: 28, fontWeight: 800,
        letterSpacing: '-0.03em',
        color: 'var(--on-surface)',
        marginBottom: 6,
      }}>
        {card.value}
      </p>

      {/* Sub-label */}
      <p style={{ fontSize: 11, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.55 }}>
        {card.sub}
      </p>
    </div>
  );
}
