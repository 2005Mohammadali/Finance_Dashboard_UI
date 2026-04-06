import { useState } from 'react';
import { suggestions } from '../../data/insightsData';

const priorityOrder = { high: 0, medium: 1, low: 2 };
const priorityLabel = { high: 'High', medium: 'Medium', low: 'Low' };
const priorityStyle = {
  high:   { color: '#a83836', bg: 'rgba(168,56,54,0.10)',  dot: '#a83836' },
  medium: { color: '#b45309', bg: 'rgba(217,119,6,0.10)',  dot: '#d97706' },
  low:    { color: '#4F8BC9', bg: 'rgba(79,139,201,0.10)', dot: '#4F8BC9' },
};

export function InsightsSuggestions() {
  const [dismissed, setDismissed] = useState([]);
  const visible = suggestions
    .filter(s => !dismissed.includes(s.id))
    .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  return (
    <div style={{
      background: 'var(--card-bg)',
      borderRadius: 'var(--radius-lg)',
      padding: 28,
      boxShadow: 'var(--shadow-ambient)',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--on-surface)', marginBottom: 4 }}>
            Smart Insights
          </h3>
          <p style={{ fontSize: 12, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.7 }}>
            Personalised suggestions based on your spending
          </p>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'rgba(79,139,201,0.10)',
          borderRadius: 'var(--radius-full)',
          padding: '5px 12px',
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 15, color: 'var(--primary)' }}>auto_awesome</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.04em' }}>AI Powered</span>
        </div>
      </div>

      {visible.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--on-surface-variant)', opacity: 0.5 }}>
          <span className="material-symbols-outlined" style={{ fontSize: 40, display: 'block', marginBottom: 8 }}>check_circle</span>
          <p style={{ fontSize: 13, fontWeight: 600 }}>All caught up! No suggestions right now.</p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {visible.map(s => (
          <SuggestionCard
            key={s.id}
            suggestion={s}
            onDismiss={() => setDismissed(d => [...d, s.id])}
          />
        ))}
      </div>
    </div>
  );
}

function SuggestionCard({ suggestion: s, onDismiss }) {
  const [hovered, setHovered] = useState(false);
  const pStyle = priorityStyle[s.priority];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', gap: 16,
        padding: '18px 20px',
        borderRadius: 'var(--radius-md)',
        background: hovered ? 'var(--surface-low)' : 'var(--surface-low)',
        border: `1px solid ${hovered ? 'rgba(169,179,187,0.25)' : 'rgba(169,179,187,0.12)'}`,
        transition: 'border-color 200ms, box-shadow 200ms',
        boxShadow: hovered ? '0 4px 16px rgba(42,52,58,0.07)' : 'none',
        position: 'relative',
      }}
    >
      {/* Priority indicator bar */}
      <div style={{
        position: 'absolute', left: 0, top: 12, bottom: 12,
        width: 3, borderRadius: '0 2px 2px 0',
        background: pStyle.dot,
        opacity: 0.7,
      }} />

      {/* Icon */}
      <div style={{
        width: 42, height: 42, borderRadius: 'var(--radius-md)',
        background: s.iconBg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <span className="material-symbols-outlined" style={{ fontSize: 20, color: s.iconColor }}>{s.icon}</span>
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Top row: tags + dismiss */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span style={{
            fontSize: 10, fontWeight: 700, letterSpacing: '0.06em',
            color: s.tagColor, background: s.tagBg,
            padding: '2px 8px', borderRadius: 'var(--radius-full)',
          }}>
            {s.tag}
          </span>
          <span style={{
            fontSize: 10, fontWeight: 700, letterSpacing: '0.05em',
            color: pStyle.color, background: pStyle.bg,
            padding: '2px 8px', borderRadius: 'var(--radius-full)',
            display: 'flex', alignItems: 'center', gap: 4,
          }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: pStyle.dot, display: 'inline-block' }} />
            {priorityLabel[s.priority]} Priority
          </span>
          <button
            onClick={onDismiss}
            style={{
              marginLeft: 'auto', background: 'none', border: 'none',
              cursor: 'pointer', color: 'var(--on-surface-variant)',
              opacity: 0.4, padding: 0,
              display: 'flex', alignItems: 'center',
              transition: 'opacity 150ms',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={e => e.currentTarget.style.opacity = '0.4'}
            title="Dismiss"
          >
            <span className="material-symbols-outlined" style={{ fontSize: 16 }}>close</span>
          </button>
        </div>

        {/* Title */}
        <p style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--on-surface)', letterSpacing: '-0.01em', marginBottom: 5 }}>
          {s.title}
        </p>

        {/* Body */}
        <p style={{ fontSize: 12, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.8, lineHeight: 1.65, marginBottom: 12 }}>
          {s.body}
        </p>

        {/* Action */}
        <button style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '6px 14px', borderRadius: 'var(--radius-full)',
          border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-body)', fontSize: 11.5, fontWeight: 700,
          color: s.iconColor, background: s.iconBg,
          transition: 'filter 150ms',
        }}
          onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.08)'}
          onMouseLeave={e => e.currentTarget.style.filter = 'none'}
        >
          {s.action}
          <span className="material-symbols-outlined" style={{ fontSize: 14 }}>arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
