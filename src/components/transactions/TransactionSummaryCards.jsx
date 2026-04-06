import { transactionSummaryCards } from '../../data/transactionsData';

export function TransactionSummaryCards() {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 20,
    }} className="txn-summary-grid">
      {transactionSummaryCards.map(card => (
        <TxnSummaryCard key={card.id} card={card} />
      ))}
    </div>
  );
}

function TxnSummaryCard({ card }) {
  return (
    <div style={{
      background: 'var(--card-bg)',
      borderRadius: 'var(--radius-lg)',
      padding: '24px 28px',
      boxShadow: 'var(--shadow-ambient)',
    }}>
      {/* Top row: icon + change badge */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 'var(--radius-md)',
          background: card.iconBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: card.iconColor }}>
            {card.icon}
          </span>
        </div>

        {card.change && (
          <span style={{
            fontSize: 12, fontWeight: 700,
            color: card.positive ? '#006c56' : '#a83836',
            background: card.positive ? 'rgba(0,108,86,0.08)' : 'rgba(168,56,54,0.08)',
            padding: '3px 8px',
            borderRadius: 'var(--radius-full)',
          }}>
            {card.change}
          </span>
        )}
      </div>

      {/* Label + value */}
      <p style={{
        fontSize: 11, fontWeight: 600,
        color: 'var(--on-surface-variant)', opacity: 0.7,
        textTransform: 'none', letterSpacing: 0,
        marginBottom: 6,
      }}>
        {card.label}
      </p>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: 26, fontWeight: 800,
        letterSpacing: '-0.03em',
        color: 'var(--on-surface)',
      }}>
        {card.value}
      </p>
    </div>
  );
}
