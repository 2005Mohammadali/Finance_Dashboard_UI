import { useState } from 'react';
import { TransactionSummaryCards } from './TransactionSummaryCards';
import { TransactionFilterBar }   from './TransactionFilterBar';
import { TransactionTable }       from './TransactionTable';
import { AutomateReportsCard }    from './AutomateReportsCard';
import { SpendingByCategory }     from './SpendingByCategory';

export function TransactionsPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>

      {/* Page title row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 36, fontWeight: 900,
            letterSpacing: '-0.03em',
            color: 'var(--on-surface)',
            lineHeight: 1.05,
            marginBottom: 8,
          }}>
            Transactions
          </h1>
          <p style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.75 }}>
            Manage and monitor your cash flow with precision.
          </p>
        </div>

        {/* CTA button */}
        <button style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '12px 24px',
          borderRadius: 'var(--radius-full)',
          border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-body)',
          fontSize: 13.5, fontWeight: 700,
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dim) 100%)',
          color: '#fff',
          boxShadow: '0 4px 16px rgba(79,139,201,0.35)',
          flexShrink: 0,
          transition: 'box-shadow 200ms, transform 200ms',
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(79,139,201,0.45)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(79,139,201,0.35)'; }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>add</span>
          New Transaction
        </button>
      </div>

      {/* Summary cards */}
      <TransactionSummaryCards />

      {/* Filter bar */}
      <TransactionFilterBar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      {/* Transaction table */}
      <TransactionTable filter={activeFilter} />

      {/* Bottom row: Automate promo + Spending by Category */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 20,
        paddingBottom: 8,
      }} className="txn-bottom-grid">
        <AutomateReportsCard />
        <SpendingByCategory />
      </div>

    </div>
  );
}
