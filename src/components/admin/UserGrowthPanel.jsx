import { useEffect, useState } from 'react';
import { userGrowthData, recentSignups, systemStatus } from '../../data/adminData';

export function UserGrowthPanel() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 20, alignItems: 'start' }} className="admin-mid-grid">
      <UserGrowthChart />
      <RecentSignups />
    </div>
  );
}

function UserGrowthChart() {
  const [animated, setAnimated] = useState(false);
  const max = Math.max(...userGrowthData.map(d => d.users));

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{
      background: 'var(--card-bg)',
      borderRadius: 'var(--radius-lg)',
      padding: 28,
      boxShadow: 'var(--shadow-ambient)',
    }}>
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--on-surface)', marginBottom: 4 }}>
          User Growth
        </h3>
        <p style={{ fontSize: 12, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.7 }}>
          New account signups — last 6 months
        </p>
      </div>

      {/* Bars */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 160, marginBottom: 10 }}>
        {userGrowthData.map((d, i) => {
          const pct = (d.users / max) * 88;
          const isLatest = i === userGrowthData.length - 1;
          return (
            <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, height: '100%', justifyContent: 'flex-end' }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: isLatest ? '#0d9488' : 'var(--on-surface-variant)', opacity: isLatest ? 1 : 0.55 }}>
                {d.users.toLocaleString()}
              </span>
              <div style={{
                width: '100%', borderRadius: '5px 5px 0 0',
                background: isLatest
                  ? 'linear-gradient(180deg, #0d9488 0%, rgba(13,148,136,0.15) 100%)'
                  : 'linear-gradient(180deg, rgba(13,148,136,0.4) 0%, rgba(13,148,136,0.06) 100%)',
                height: animated ? `${pct}%` : '0%',
                minHeight: animated ? 4 : 0,
                transition: `height 700ms ${i * 80}ms cubic-bezier(0.34,1.1,0.64,1)`,
              }} />
              <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--on-surface-variant)', opacity: isLatest ? 0.9 : 0.5 }}>
                {d.month}
              </span>
            </div>
          );
        })}
      </div>

      {/* System Status */}
      <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(169,179,187,0.12)' }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--on-surface-variant)', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
          System Status
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {systemStatus.map(s => (
            <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--on-surface)' }}>{s.label}</span>
              <span style={{
                fontSize: 10.5, fontWeight: 700,
                color: s.status === 'operational' ? '#0d9488' : '#d97706',
                background: s.status === 'operational' ? 'rgba(13,148,136,0.10)' : 'rgba(217,119,6,0.12)',
                padding: '2px 9px', borderRadius: 'var(--radius-full)',
                display: 'flex', alignItems: 'center', gap: 5,
              }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.status === 'operational' ? '#0d9488' : '#d97706', display: 'inline-block' }} />
                {s.status === 'operational' ? 'Operational' : 'Degraded'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecentSignups() {
  return (
    <div style={{
      background: 'var(--card-bg)',
      borderRadius: 'var(--radius-lg)',
      padding: 28,
      boxShadow: 'var(--shadow-ambient)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--on-surface)', marginBottom: 4 }}>
            Recent Signups
          </h3>
          <p style={{ fontSize: 12, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.7 }}>
            Newest accounts on the platform
          </p>
        </div>
        <button style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-body)', fontSize: 11.5, fontWeight: 700,
          color: '#0d9488', letterSpacing: '0.04em', textTransform: 'uppercase',
        }}>
          View All
        </button>
      </div>

      {/* Table header */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 80px 72px',
        padding: '8px 12px',
        borderBottom: '1px solid rgba(169,179,187,0.12)',
        marginBottom: 4,
      }}>
        {['User', 'Plan', 'Status'].map(h => (
          <span key={h} style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--on-surface-variant)', opacity: 0.6, letterSpacing: '0.04em' }}>{h}</span>
        ))}
      </div>

      {/* Rows */}
      {recentSignups.map(u => <SignupRow key={u.id} user={u} />)}
    </div>
  );
}

function SignupRow({ user }) {
  const [hovered, setHovered] = useState(false);
  const initials = user.name.split(' ').map(n => n[0]).join('');

  const planColors = {
    Pro:   { color: '#0d9488', bg: 'rgba(13,148,136,0.10)'  },
    Free:  { color: 'var(--on-surface-variant)', bg: 'var(--surface-high)' },
    Teams: { color: '#d97706', bg: 'rgba(217,119,6,0.12)'   },
  };
  const pc = planColors[user.plan] || planColors.Free;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'grid', gridTemplateColumns: '1fr 80px 72px',
        padding: '10px 12px', borderRadius: 'var(--radius-sm)',
        background: hovered ? 'var(--surface-low)' : 'transparent',
        transition: 'background 150ms', alignItems: 'center',
        cursor: 'pointer',
      }}
    >
      {/* User info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'rgba(13,148,136,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <span style={{ fontSize: 12, fontWeight: 800, color: '#0d9488' }}>{initials}</span>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--on-surface)', letterSpacing: '-0.01em' }}>{user.name}</p>
          <p style={{ fontSize: 10.5, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.6, marginTop: 1 }}>{user.joined}</p>
        </div>
      </div>

      {/* Plan badge */}
      <span style={{
        fontSize: 10.5, fontWeight: 700,
        color: pc.color, background: pc.bg,
        padding: '3px 9px', borderRadius: 'var(--radius-full)',
        display: 'inline-block', textAlign: 'center',
      }}>
        {user.plan}
      </span>

      {/* Status dot */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <div style={{
          width: 7, height: 7, borderRadius: '50%',
          background: user.status === 'active' ? '#0d9488' : '#d97706',
        }} />
        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--on-surface-variant)', textTransform: 'capitalize' }}>
          {user.status}
        </span>
      </div>
    </div>
  );
}
