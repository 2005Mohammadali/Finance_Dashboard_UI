import { navItems } from '../../data/dashboardData';

const adminNavItems = [
  { id: 'dashboard', label: 'Overview',   icon: 'space_dashboard',   filled: true  },
  { id: 'users',     label: 'Users',      icon: 'group',             filled: false },
  { id: 'audit',     label: 'Audit Log',  icon: 'manage_search',     filled: false },
  { id: 'flags',     label: 'Flags',      icon: 'flag',              filled: false },
  { id: 'settings',  label: 'Settings',   icon: 'admin_panel_settings', filled: false },
];

export function Sidebar({ collapsed, onToggle, isDark, onThemeToggle, activeNav, onNavChange, isAdmin }) {
  const ac = isAdmin ? '#0d9488' : 'var(--primary)';
  const acDim = isAdmin ? '#0f766e' : 'var(--primary-dim)';
  const acBg = isAdmin ? 'rgba(13,148,136,0.12)' : 'rgba(79,139,201,0.12)';
  const items = isAdmin ? adminNavItems : navItems;

  return (
    <aside style={{
      width: collapsed ? 80 : 256,
      minWidth: collapsed ? 80 : 256,
      height: '100vh',
      background: 'var(--surface-low)',
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
      borderRight: isAdmin ? '1px solid rgba(13,148,136,0.15)' : '1px solid rgba(169,179,187,0.15)',
      transition: 'width var(--transition), min-width var(--transition), border-color 300ms',
      flexShrink: 0, position: 'relative',
    }}>

      {/* Collapse toggle */}
      <button onClick={onToggle} title="Toggle sidebar" style={{
        position: 'absolute', top: 28, right: -14,
        width: 28, height: 28, borderRadius: '50%',
        background: 'var(--card-bg)',
        border: '1px solid rgba(169,179,187,0.25)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', zIndex: 10,
        boxShadow: 'var(--shadow-ambient)',
        color: 'var(--on-surface-variant)',
        transition: 'background 200ms',
      }}>
        <span className="material-symbols-outlined" style={{
          fontSize: 16, transition: 'transform var(--transition)',
          transform: collapsed ? 'rotate(180deg)' : 'rotate(0deg)',
        }}>chevron_left</span>
      </button>

      {/* Logo */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '28px 20px 24px',
        borderBottom: '1px solid rgba(169,179,187,0.12)',
        minHeight: 80, overflow: 'hidden',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 'var(--radius-md)',
          background: `linear-gradient(135deg, ${ac} 0%, ${acDim} 100%)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, transition: 'background 300ms',
        }}>
          <span className="material-symbols-outlined" style={{ color: '#fff', fontSize: 20 }}>
            {isAdmin ? 'admin_panel_settings' : 'finance'}
          </span>
        </div>
        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', opacity: collapsed ? 0 : 1, transition: 'opacity var(--transition)' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800,
            letterSpacing: '-0.03em', lineHeight: 1.1,
            color: ac, transition: 'color 300ms',
          }}>
            MyLedger
          </h1>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--on-surface-variant)', opacity: 0.7, marginTop: 2 }}>
            {isAdmin ? 'Admin Console' : 'Premium Finance'}
          </p>
        </div>
      </div>

      {/* Admin mode badge in sidebar */}
      {isAdmin && !collapsed && (
        <div style={{
          margin: '12px 12px 0',
          padding: '7px 12px',
          background: 'rgba(13,148,136,0.10)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid rgba(13,148,136,0.18)',
          display: 'flex', alignItems: 'center', gap: 7,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#0d9488', flexShrink: 0 }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: '#0d9488', letterSpacing: '0.04em' }}>ADMIN MODE</span>
        </div>
      )}

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4, overflow: 'hidden' }}>
        {items.map(item => (
          <NavItem
            key={item.id}
            item={item}
            active={activeNav === item.id}
            collapsed={collapsed}
            onClick={() => onNavChange(item.id)}
            accentColor={ac}
            accentBg={acBg}
          />
        ))}
      </nav>

      {/* Bottom actions */}
      <div style={{ padding: '12px 12px 20px', borderTop: '1px solid rgba(169,179,187,0.12)', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <SidebarAction icon={isDark ? 'light_mode' : 'dark_mode'} label={isDark ? 'Light Mode' : 'Dark Mode'} collapsed={collapsed} onClick={onThemeToggle} accentColor={ac} />
        <SidebarAction icon="help"   label="Help"      collapsed={collapsed} onClick={() => {}} accentColor={ac} />
        <SidebarAction icon="logout" label="Sign Out"  collapsed={collapsed} onClick={() => {}} accentColor={ac} />
      </div>
    </aside>
  );
}

function NavItem({ item, active, collapsed, onClick, accentColor, accentBg }) {
  return (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '10px 12px', borderRadius: 'var(--radius-md)',
      cursor: 'pointer', border: 'none', width: '100%',
      fontFamily: 'var(--font-body)',
      background: active ? accentBg : 'transparent',
      color: active ? accentColor : 'var(--on-surface-variant)',
      transition: 'background 200ms, color 200ms',
      whiteSpace: 'nowrap', overflow: 'hidden',
    }}>
      <span className="material-symbols-outlined" style={{
        fontSize: 22, flexShrink: 0,
        fontVariationSettings: active && item.filled ? "'FILL' 1" : "'FILL' 0",
      }}>
        {item.icon}
      </span>
      <span style={{
        fontSize: 13.5, fontWeight: active ? 700 : 600,
        letterSpacing: '-0.01em',
        opacity: collapsed ? 0 : 1,
        transition: 'opacity var(--transition)',
        overflow: 'hidden', whiteSpace: 'nowrap',
      }}>
        {item.label}
      </span>
    </button>
  );
}

function SidebarAction({ icon, label, collapsed, onClick, accentColor }) {
  return (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '10px 12px', borderRadius: 'var(--radius-md)',
      cursor: 'pointer', border: 'none', width: '100%',
      fontFamily: 'var(--font-body)',
      background: 'transparent',
      color: 'var(--on-surface-variant)',
      transition: 'background 200ms, color 200ms',
      whiteSpace: 'nowrap', overflow: 'hidden',
    }}>
      <span className="material-symbols-outlined" style={{ fontSize: 22, flexShrink: 0 }}>{icon}</span>
      <span style={{
        fontSize: 13.5, fontWeight: 600, letterSpacing: '-0.01em',
        opacity: collapsed ? 0 : 1,
        transition: 'opacity var(--transition)',
        overflow: 'hidden', whiteSpace: 'nowrap',
      }}>
        {label}
      </span>
    </button>
  );
}
