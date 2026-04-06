import { useState } from 'react';
import { bottomNavItems } from '../../data/dashboardData';

export function BottomNav() {
  const [active, setActive] = useState('dashboard');

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      background: 'var(--surface-low)',
      borderTop: '1px solid rgba(169,179,187,0.12)',
      padding: '10px 0 18px',
      zIndex: 30,
      backdropFilter: 'blur(12px)',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
    }}>
      {bottomNavItems.slice(0, 2).map(item => (
        <NavButton key={item.id} item={item} active={active === item.id} onClick={() => setActive(item.id)} />
      ))}

      {/* FAB */}
      <button style={{
        width: 50, height: 50, borderRadius: '50%',
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dim) 100%)',
        border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', marginTop: -24,
        boxShadow: '0 4px 16px rgba(79,139,201,0.4)',
      }}>
        <span className="material-symbols-outlined" style={{ fontSize: 26 }}>add</span>
      </button>

      {bottomNavItems.slice(2).map(item => (
        <NavButton key={item.id} item={item} active={active === item.id} onClick={() => setActive(item.id)} />
      ))}
    </nav>
  );
}

function NavButton({ item, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
        background: 'none', border: 'none', cursor: 'pointer',
        color: active ? 'var(--primary)' : 'var(--on-surface-variant)',
        padding: '4px 12px',
        fontFamily: 'var(--font-body)',
        transition: 'color 200ms',
      }}
    >
      <span
        className="material-symbols-outlined"
        style={{
          fontSize: 22,
          fontVariationSettings: active && item.filled ? "'FILL' 1" : "'FILL' 0",
        }}
      >
        {item.icon}
      </span>
      <span style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        {item.label}
      </span>
    </button>
  );
}
