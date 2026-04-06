import { useState } from 'react';

export function Header({ role, onRoleChange, isAdmin }) {
  return (
    <header
      className="app-header"
      style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '20px 32px',
        borderBottom: isAdmin
          ? '1px solid rgba(13,148,136,0.18)'
          : '1px solid rgba(169,179,187,0.12)',
        flexShrink: 0, position: 'sticky', top: 0, zIndex: 20,
        backdropFilter: 'blur(12px)',
        background: 'rgba(246,250,254,0.88)',
        transition: 'background var(--transition), border-color 300ms',
      }}
    >
      <div>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800,
          letterSpacing: '-0.03em', lineHeight: 1.1,
          color: isAdmin ? '#0d9488' : 'var(--on-surface)',
          transition: 'color 300ms',
        }}>
          {isAdmin ? 'Admin Panel' : 'Hello, Kianna'}
        </h2>
        <p style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--on-surface-variant)', marginTop: 2 }}>
          {isAdmin
            ? 'Platform management & analytics'
            : 'Welcome back to your financial oasis.'}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <IconButton notif isAdmin={isAdmin}>
          <span className="material-symbols-outlined">notifications</span>
        </IconButton>
        <IconButton isAdmin={isAdmin}>
          <span className="material-symbols-outlined">settings</span>
        </IconButton>

        {/* Role toggle — now uses lifted state */}
        <div style={{
          display: 'flex',
          background: isAdmin ? 'rgba(13,148,136,0.12)' : 'var(--surface-high)',
          borderRadius: 'var(--radius-full)', padding: 3, gap: 2,
          transition: 'background 300ms',
          border: isAdmin ? '1px solid rgba(13,148,136,0.20)' : '1px solid transparent',
        }}>
          {['user', 'admin'].map(r => {
            const isActive = role === r;
            const activeAdminBg   = 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)';
            const activeUserBg    = 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dim) 100%)';
            return (
              <button
                key={r}
                onClick={() => onRoleChange(r)}
                style={{
                  padding: '5px 16px', borderRadius: 'var(--radius-full)', border: 'none',
                  cursor: 'pointer', fontFamily: 'var(--font-body)',
                  fontSize: 11, fontWeight: 700, letterSpacing: '0.05em',
                  textTransform: 'capitalize',
                  background: isActive
                    ? (r === 'admin' ? activeAdminBg : activeUserBg)
                    : 'transparent',
                  color: isActive ? '#fff' : 'var(--on-surface-variant)',
                  boxShadow: isActive
                    ? r === 'admin'
                      ? '0 2px 8px rgba(13,148,136,0.35)'
                      : '0 2px 8px rgba(79,139,201,0.30)'
                    : 'none',
                  transition: 'background 250ms, color 250ms, box-shadow 250ms',
                }}
              >
                {r === 'admin' ? 'Admin' : 'User'}
              </button>
            );
          })}
        </div>

        {/* Avatar */}
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          overflow: 'hidden', marginLeft: 4,
          border: isAdmin ? '2px solid rgba(13,148,136,0.35)' : '2px solid rgba(169,179,187,0.2)',
          transition: 'border-color 300ms',
          flexShrink: 0,
        }}>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC41G7CUv7Gzr2j2RrsKJJ7iSPKOMwCasfjSRtI3lbubl_Ln4P0acT_T8wDWl0CprRAbDPH3ZQNpImaGm5vjmoIn3VepYIj2dKhNrEwkeUD168yGikWfY0A9YgpcNMtoliH5dHaBd9F_8QfQCZ2q2LHjN8W5U8sPELGk2b_0W19J7k6SXBpUbQCnjl5tZWI5EVScJKSd_ohk5rnqpiyzOWCIrrS_kZwTwElYaaAi1f5tjz6Ne2Tir411lhKcNsOCJ8nrdOwQyiMmYJh"
            alt="Kianna"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </div>
    </header>
  );
}

function IconButton({ children, notif = false, isAdmin = false }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 38, height: 38, borderRadius: '50%',
        background: hovered
          ? isAdmin ? 'rgba(13,148,136,0.10)' : 'var(--surface-high)'
          : 'transparent',
        border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: hovered
          ? isAdmin ? '#0d9488' : 'var(--on-surface)'
          : 'var(--on-surface-variant)',
        transition: 'background 200ms, color 200ms',
        position: 'relative',
      }}
    >
      {children}
      {notif && (
        <span style={{
          position: 'absolute', top: 6, right: 6,
          width: 7, height: 7, borderRadius: '50%',
          background: isAdmin ? '#0d9488' : 'var(--error)',
          border: '1.5px solid var(--bg)',
          transition: 'background 300ms',
        }} />
      )}
    </button>
  );
}
