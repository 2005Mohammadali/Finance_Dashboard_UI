import { AdminKpiCards }        from './AdminKpiCards';
import { PlatformActivityChart } from './PlatformActivityChart';
import { UserGrowthPanel }       from './UserGrowthPanel';
import { FlaggedTransactions }   from './FlaggedTransactions';

export function AdminDashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>

      {/* Admin mode banner */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '14px 22px',
        background: 'linear-gradient(135deg, rgba(13,148,136,0.12) 0%, rgba(13,148,136,0.05) 100%)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(13,148,136,0.20)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 'var(--radius-sm)',
            background: 'rgba(13,148,136,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#0d9488' }}>
              admin_panel_settings
            </span>
          </div>
          <div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 13.5, fontWeight: 800, color: '#0d9488', letterSpacing: '-0.01em' }}>
              Admin Dashboard
            </p>
            <p style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.8 }}>
              Platform-level view — you are operating as administrator
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            display: 'flex', alignItems: 'center', gap: 5,
            fontSize: 11, fontWeight: 700, color: '#0d9488',
            background: 'rgba(13,148,136,0.12)',
            padding: '4px 12px', borderRadius: 'var(--radius-full)',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#0d9488', display: 'inline-block', animation: 'pulse 2s infinite' }} />
            Live Data
          </span>
          <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--on-surface-variant)', opacity: 0.6 }}>
            Last updated: just now
          </span>
        </div>
      </div>

      {/* Page title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 36, fontWeight: 900,
            letterSpacing: '-0.03em',
            color: 'var(--on-surface)',
            lineHeight: 1.05, marginBottom: 8,
          }}>
            Platform Overview
          </h1>
          <p style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.75 }}>
            Monitor user activity, transaction volume, and platform health.
          </p>
        </div>
        <button style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '11px 22px', borderRadius: 'var(--radius-full)', border: 'none',
          cursor: 'pointer', fontFamily: 'var(--font-body)',
          fontSize: 13, fontWeight: 700,
          background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)',
          color: '#fff',
          boxShadow: '0 4px 16px rgba(13,148,136,0.30)',
          flexShrink: 0,
          transition: 'box-shadow 200ms, transform 200ms',
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(13,148,136,0.40)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(13,148,136,0.30)'; }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 17 }}>download</span>
          Export Report
        </button>
      </div>

      {/* Row 1: KPI cards */}
      <AdminKpiCards />

      {/* Row 2: Platform activity chart */}
      <PlatformActivityChart />

      {/* Row 3: User growth + recent signups */}
      <UserGrowthPanel />

      {/* Row 4: Flagged transactions */}
      <FlaggedTransactions />

    </div>
  );
}
