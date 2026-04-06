import { useState } from 'react';
import { bills } from '../../data/dashboardData';
import { Badge } from '../ui/Badge';

export function BillsList() {
  return (
    <div>
      {bills.map(bill => (
        <BillRow key={bill.id} bill={bill} />
      ))}
    </div>
  );
}

function BillRow({ bill }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 12px',
        borderRadius: 'var(--radius-md)',
        margin: '0 -12px',
        background: hovered ? 'var(--surface-low)' : 'transparent',
        transition: 'background 180ms',
        cursor: 'pointer',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{
          width: 46, height: 46, borderRadius: 'var(--radius-md)',
          background: hovered ? 'var(--primary-container)' : 'var(--surface-high)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: hovered ? 'var(--primary)' : 'var(--on-surface-variant)',
          flexShrink: 0,
          transition: 'background 180ms, color 180ms',
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>{bill.icon}</span>
        </div>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--on-surface)', letterSpacing: '-0.01em' }}>
            {bill.name}
          </div>
          <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.7, marginTop: 2 }}>
            {bill.due}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5, flexShrink: 0 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--on-surface)' }}>
          {bill.amount}
        </div>
        <Badge variant={bill.badge} />
      </div>
    </div>
  );
}
