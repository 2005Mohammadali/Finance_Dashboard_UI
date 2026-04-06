import { useState } from 'react';
import { SectionLabel } from './SummaryCards';
import { TransactionList } from './TransactionList';
import { BillsList } from './BillsList';

const TABS = [
  { id: 'transactions', label: 'Recent Transactions' },
  { id: 'bills',        label: 'Upcoming Bills' },
];

export function ActivityPanel() {
  const [activeTab, setActiveTab] = useState('transactions');

  return (
    <div>
      <SectionLabel>Activity</SectionLabel>
      <div style={{
        background: 'var(--card-bg)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-ambient)',
        overflow: 'hidden',
      }}>
        {/* Panel header */}
        <div style={{ padding: '28px 32px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--on-surface)' }}>
                Activity &amp; Planning
              </div>
              <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--on-surface-variant)', marginTop: 3, opacity: 0.7 }}>
                Review your recent movements and scheduled costs
              </div>
            </div>
            <button style={{
              display: 'flex', alignItems: 'center', gap: 4,
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700,
              color: 'var(--primary)', letterSpacing: '0.06em', textTransform: 'uppercase',
              padding: 0, whiteSpace: 'nowrap',
            }}>
              View All
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>arrow_forward</span>
            </button>
          </div>

          {/* Tab bar */}
          <div style={{ display: 'flex', borderBottom: '1px solid rgba(169,179,187,0.15)' }}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '12px 0',
                  marginRight: 28,
                  background: 'none', border: 'none',
                  borderBottom: activeTab === tab.id ? '2px solid var(--primary)' : '2px solid transparent',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-display)', fontSize: 13.5, fontWeight: 700,
                  color: activeTab === tab.id ? 'var(--primary)' : 'var(--on-surface-variant)',
                  letterSpacing: '-0.01em',
                  transition: 'color 200ms, border-color 200ms',
                  marginBottom: -1,
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div
          key={activeTab}
          style={{
            padding: '8px 32px 32px',
            animation: 'fadeIn 220ms ease',
          }}
        >
          {activeTab === 'transactions' ? <TransactionList /> : <BillsList />}
        </div>
      </div>
    </div>
  );
}
