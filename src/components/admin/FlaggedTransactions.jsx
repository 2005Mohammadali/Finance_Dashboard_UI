import { useState } from 'react';
import { flaggedTransactions } from '../../data/adminData';

const severityConfig = {
  high:   { color: '#a83836', bg: 'rgba(168,56,54,0.10)',  label: 'High'   },
  medium: { color: '#d97706', bg: 'rgba(217,119,6,0.12)',  label: 'Medium' },
  low:    { color: '#0d9488', bg: 'rgba(13,148,136,0.10)', label: 'Low'    },
};

const statusConfig = {
  review:  { color: '#d97706', bg: 'rgba(217,119,6,0.12)',  label: 'Under Review' },
  cleared: { color: '#0d9488', bg: 'rgba(13,148,136,0.10)', label: 'Cleared'      },
  frozen:  { color: '#a83836', bg: 'rgba(168,56,54,0.10)',  label: 'Frozen'       },
};

export function FlaggedTransactions() {
  const [rows, setRows] = useState(flaggedTransactions);
  const [hoveredRow, setHoveredRow] = useState(null);

  function updateStatus(id, newStatus) {
    setRows(r => r.map(x => x.id === id ? { ...x, status: newStatus } : x));
  }

  return (
    <div style={{
      background: 'var(--card-bg)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-ambient)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '24px 28px',
        borderBottom: '1px solid rgba(169,179,187,0.10)',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--on-surface)' }}>
              Flagged Transactions
            </h3>
            <span style={{
              fontSize: 11, fontWeight: 800,
              color: '#a83836', background: 'rgba(168,56,54,0.10)',
              padding: '2px 9px', borderRadius: 'var(--radius-full)',
            }}>
              {rows.filter(r => r.status === 'review').length} pending review
            </span>
          </div>
          <p style={{ fontSize: 12, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.7 }}>
            Transactions flagged for suspicious activity requiring admin action
          </p>
        </div>
        <button style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '8px 18px', borderRadius: 'var(--radius-full)', border: 'none',
          cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 700,
          background: 'rgba(13,148,136,0.12)', color: '#0d9488',
          transition: 'background 150ms',
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 15 }}>download</span>
          Export
        </button>
      </div>

      {/* Table header */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '110px 160px 1fr 110px 130px 140px',
        padding: '10px 28px',
        background: 'var(--surface-low)',
      }}>
        {['TXN ID', 'User', 'Reason', 'Severity', 'Amount', 'Status / Action'].map(h => (
          <span key={h} style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--on-surface-variant)', opacity: 0.6, letterSpacing: '0.04em' }}>{h}</span>
        ))}
      </div>

      {/* Rows */}
      {rows.map(txn => (
        <FlaggedRow
          key={txn.id}
          txn={txn}
          hovered={hoveredRow === txn.id}
          onHover={setHoveredRow}
          onUpdateStatus={updateStatus}
        />
      ))}
    </div>
  );
}

function FlaggedRow({ txn, hovered, onHover, onUpdateStatus }) {
  const sev = severityConfig[txn.severity];
  const sta = statusConfig[txn.status];

  return (
    <div
      onMouseEnter={() => onHover(txn.id)}
      onMouseLeave={() => onHover(null)}
      style={{
        display: 'grid',
        gridTemplateColumns: '110px 160px 1fr 110px 130px 140px',
        padding: '16px 28px',
        alignItems: 'center',
        borderBottom: '1px solid rgba(169,179,187,0.07)',
        background: hovered ? 'var(--surface-low)' : 'transparent',
        transition: 'background 150ms',
      }}
    >
      {/* TXN ID */}
      <span style={{ fontFamily: 'var(--font-display)', fontSize: 12.5, fontWeight: 700, color: '#0d9488', letterSpacing: '0.02em' }}>
        {txn.id}
      </span>

      {/* User */}
      <div>
        <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--on-surface)', letterSpacing: '-0.01em' }}>{txn.user}</p>
        <p style={{ fontSize: 10.5, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.6, marginTop: 2 }}>{txn.date}</p>
      </div>

      {/* Reason */}
      <span style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--on-surface-variant)', paddingRight: 16 }}>
        {txn.reason}
      </span>

      {/* Severity */}
      <span style={{
        fontSize: 10.5, fontWeight: 700,
        color: sev.color, background: sev.bg,
        padding: '3px 9px', borderRadius: 'var(--radius-full)',
        display: 'inline-flex', alignItems: 'center', gap: 5,
        width: 'fit-content',
      }}>
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: sev.color, display: 'inline-block' }} />
        {sev.label}
      </span>

      {/* Amount */}
      <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--on-surface)' }}>
        {txn.amount}
      </span>

      {/* Status + action buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{
          fontSize: 10.5, fontWeight: 700,
          color: sta.color, background: sta.bg,
          padding: '2px 8px', borderRadius: 'var(--radius-full)',
          display: 'inline-block', width: 'fit-content',
        }}>
          {sta.label}
        </span>
        {txn.status === 'review' && (
          <div style={{ display: 'flex', gap: 5 }}>
            <ActionBtn color="#0d9488" bg="rgba(13,148,136,0.10)" onClick={() => onUpdateStatus(txn.id, 'cleared')}>
              Clear
            </ActionBtn>
            <ActionBtn color="#a83836" bg="rgba(168,56,54,0.10)" onClick={() => onUpdateStatus(txn.id, 'frozen')}>
              Freeze
            </ActionBtn>
          </div>
        )}
      </div>
    </div>
  );
}

function ActionBtn({ children, color, bg, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '3px 10px', borderRadius: 'var(--radius-full)',
        border: 'none', cursor: 'pointer',
        fontFamily: 'var(--font-body)', fontSize: 10.5, fontWeight: 700,
        color, background: hovered ? color + '22' : bg,
        transition: 'background 150ms',
      }}
    >
      {children}
    </button>
  );
}
