import { summaryCards } from '../../data/dashboardData';
import { SummaryCard } from './SummaryCard';

export function SummaryCards() {
  return (
    <div>
      <SectionLabel>Overview</SectionLabel>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 20,
      }}
      className="summary-grid"
      >
        {summaryCards.map(card => (
          <SummaryCard key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}

export function SectionLabel({ children }) {
  return (
    <p style={{
      fontFamily: 'var(--font-display)',
      fontSize: 11, fontWeight: 700,
      letterSpacing: '0.12em', textTransform: 'uppercase',
      color: 'var(--on-surface-variant)', opacity: 0.6,
      marginBottom: 16,
    }}>
      {children}
    </p>
  );
}
