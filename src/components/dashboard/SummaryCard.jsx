import { useState } from 'react';
import { useCountUp } from '../../hooks/useCountUp';
import { ProgressBar } from '../ui/ProgressBar';

export function SummaryCard({ card }) {
  const [hovered, setHovered] = useState(false);
  const displayValue = useCountUp(card.value, card.decimals);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--card-bg)',
        borderRadius: 'var(--radius-lg)',
        padding: '28px 28px 24px',
        boxShadow: hovered
          ? '0px 28px 48px rgba(42, 52, 58, 0.10)'
          : 'var(--shadow-ambient)',
        display: 'flex', flexDirection: 'column',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'transform 250ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 250ms ease',
        cursor: 'default',
      }}
    >
      {/* Label */}
      <p style={{
        fontSize: 10.5, fontWeight: 700, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: 'var(--on-surface-variant)',
        opacity: 0.75, marginBottom: 14,
      }}>
        {card.label}
      </p>

      {/* Amount */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 3, marginBottom: 16 }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: 20, fontWeight: 700,
          color: card.currencyColor === 'error' ? 'var(--error)' : 'var(--primary)',
          lineHeight: 1, marginBottom: 2,
        }}>$</span>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: card.smallNumber ? 28 : 36,
          fontWeight: 800, letterSpacing: '-0.03em',
          color: 'var(--on-surface)', lineHeight: 1,
        }}>
          {displayValue}
        </span>
      </div>

      {/* Footer */}
      <CardFooter footer={card.footer} />
    </div>
  );
}

function CardFooter({ footer }) {
  if (footer.type === 'trend') {
    const isPositive = footer.direction === 'positive';
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 'auto' }}>
        <span style={{
          fontSize: 12, fontWeight: 700,
          color: isPositive ? 'var(--secondary)' : 'var(--error)',
          display: 'flex', alignItems: 'center', gap: 4,
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 16 }}>{footer.icon}</span>
          {footer.text}
        </span>
      </div>
    );
  }

  if (footer.type === 'progress') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 'auto' }}>
        <ProgressBar width={footer.width} />
        <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.7 }}>
          {footer.label}
        </span>
      </div>
    );
  }

  if (footer.type === 'savings') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--on-surface-variant)', opacity: 0.7 }}>
            {footer.goalName}
          </span>
          <strong style={{ fontSize: 12, fontWeight: 800, color: 'var(--primary)' }}>
            {footer.percentage}%
          </strong>
        </div>
        <ProgressBar width={footer.percentage} />
        <p style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--on-surface-variant)', opacity: 0.55 }}>
          {footer.current} of {footer.target} target
        </p>
      </div>
    );
  }

  return null;
}
