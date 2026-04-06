import { useState } from 'react';
import { transactionRows } from '../../data/transactionsData';

const TOTAL = 128;
const PER_PAGE = 4;
const TOTAL_PAGES = Math.ceil(TOTAL / PER_PAGE);

export function TransactionTable({ filter }) {
  const [page, setPage] = useState(1);
  const [hoveredRow, setHoveredRow] = useState(null);

  const filtered = filter === 'All'
    ? transactionRows
    : transactionRows.filter(r =>
        filter === 'Income' ? r.income : !r.income
      );

  return (
    <div style={{
      background: 'var(--card-bg)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-ambient)',
      overflow: 'hidden',
    }}>
      {/* Table header */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '160px 1fr 140px 120px 120px',
        padding: '14px 24px',
        borderBottom: '1px solid rgba(169,179,187,0.12)',
      }}>
        {['Date', 'Description', 'Category', 'Type', 'Amount'].map(h => (
          <span key={h} style={{
            fontSize: 11.5, fontWeight: 700,
            color: 'var(--on-surface-variant)', opacity: 0.7,
            letterSpacing: '0.02em',
            textAlign: h === 'Amount' ? 'right' : 'left',
          }}>
            {h}
          </span>
        ))}
      </div>

      {/* Rows */}
      {filtered.map(txn => (
        <TransactionRow
          key={txn.id}
          txn={txn}
          hovered={hoveredRow === txn.id}
          onHover={setHoveredRow}
        />
      ))}

      {/* Pagination */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 24px',
        borderTop: '1px solid rgba(169,179,187,0.10)',
      }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--on-surface-variant)', opacity: 0.7 }}>
          Showing <strong style={{ color: 'var(--on-surface)', opacity: 1 }}>1 – {filtered.length}</strong> of{' '}
          <strong style={{ color: 'var(--on-surface)', opacity: 1 }}>{TOTAL}</strong> transactions
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <PageBtn onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
            <span className="material-symbols-outlined" style={{ fontSize: 16 }}>chevron_left</span>
          </PageBtn>
          {[1, 2, 3].map(p => (
            <PageBtn key={p} active={page === p} onClick={() => setPage(p)}>
              {p}
            </PageBtn>
          ))}
          <PageBtn onClick={() => setPage(p => Math.min(TOTAL_PAGES, p + 1))} disabled={page === TOTAL_PAGES}>
            <span className="material-symbols-outlined" style={{ fontSize: 16 }}>chevron_right</span>
          </PageBtn>
        </div>
      </div>
    </div>
  );
}

function TransactionRow({ txn, hovered, onHover }) {
  return (
    <div
      onMouseEnter={() => onHover(txn.id)}
      onMouseLeave={() => onHover(null)}
      style={{
        display: 'grid',
        gridTemplateColumns: '160px 1fr 140px 120px 120px',
        padding: '18px 24px',
        alignItems: 'center',
        background: hovered ? 'var(--surface-low)' : 'transparent',
        transition: 'background 150ms',
        cursor: 'pointer',
        borderBottom: '1px solid rgba(169,179,187,0.07)',
      }}
    >
      {/* Date */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--on-surface)' }}>{txn.date}</div>
        <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.6, marginTop: 2 }}>{txn.time}</div>
      </div>

      {/* Description */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 38, height: 38, borderRadius: 'var(--radius-md)',
          background: hovered ? 'var(--primary-container)' : txn.iconBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          transition: 'background 150ms',
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: hovered ? 'var(--primary)' : txn.iconColor, transition: 'color 150ms' }}>
            {txn.icon}
          </span>
        </div>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--on-surface)', letterSpacing: '-0.01em' }}>{txn.name}</div>
          <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.65, marginTop: 2 }}>{txn.sub}</div>
        </div>
      </div>

      {/* Category badge */}
      <div>
        <span style={{
          fontSize: 10, fontWeight: 700,
          letterSpacing: '0.06em',
          color: txn.categoryColor,
          background: txn.categoryBg,
          padding: '4px 10px',
          borderRadius: 'var(--radius-full)',
          display: 'inline-block',
        }}>
          {txn.category}
        </span>
      </div>

      {/* Type */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <span className="material-symbols-outlined" style={{
          fontSize: 14,
          color: txn.income ? '#006c56' : '#a83836',
          fontVariationSettings: "'FILL' 0, 'wght' 600",
        }}>
          {txn.income ? 'arrow_upward' : 'arrow_downward'}
        </span>
        <span style={{
          fontSize: 12.5, fontWeight: 700,
          color: txn.income ? '#006c56' : '#a83836',
        }}>
          {txn.type}
        </span>
      </div>

      {/* Amount */}
      <div style={{ textAlign: 'right' }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: 14, fontWeight: 800,
          letterSpacing: '-0.02em',
          color: txn.income ? '#006c56' : 'var(--on-surface)',
        }}>
          {txn.amount}
        </span>
      </div>
    </div>
  );
}

function PageBtn({ children, active, disabled, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: 32, height: 32,
        borderRadius: '50%',
        border: 'none', cursor: disabled ? 'default' : 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 700,
        background: active ? 'var(--primary)' : 'transparent',
        color: active ? '#fff' : disabled ? 'var(--on-surface-variant)' : 'var(--on-surface)',
        opacity: disabled ? 0.35 : 1,
        boxShadow: active ? '0 2px 8px rgba(79,139,201,0.3)' : 'none',
        transition: 'background 150ms, color 150ms',
      }}
    >
      {children}
    </button>
  );
}
