const badgeStyles = {
  completed: { color: 'var(--primary)',    background: 'transparent',               fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' },
  pending:   { color: 'var(--on-surface-variant)', background: 'transparent', opacity: 0.5,    fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' },
  autopay:   { color: 'var(--secondary)',  background: 'rgba(0,108,86,0.10)',        fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', padding: '2px 8px', borderRadius: 'var(--radius-full)' },
  'due-soon':{ color: '#b45309',           background: 'rgba(217,119,6,0.12)',       fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', padding: '2px 8px', borderRadius: 'var(--radius-full)' },
  upcoming:  { color: 'var(--primary)',    background: 'var(--primary-container)',   fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', padding: '2px 8px', borderRadius: 'var(--radius-full)' },
};

const badgeLabels = {
  completed: 'Completed',
  pending:   'Pending',
  autopay:   'Auto-pay',
  'due-soon':'Due Soon',
  upcoming:  'Upcoming',
};

export function Badge({ variant }) {
  const style = badgeStyles[variant] ?? badgeStyles.upcoming;
  return <span style={style}>{badgeLabels[variant] ?? variant}</span>;
}
