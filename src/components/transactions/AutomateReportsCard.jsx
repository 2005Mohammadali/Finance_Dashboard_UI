export function AutomateReportsCard() {
  return (
    <div style={{
      background: 'var(--card-bg)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px 28px',
      boxShadow: 'var(--shadow-ambient)',
      display: 'flex',
      flexDirection: 'column',
      gap: 0,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative sparkle icon — top right */}
      <div style={{
        position: 'absolute', right: 28, top: '50%',
        transform: 'translateY(-50%)',
        opacity: 0.12,
        pointerEvents: 'none',
      }}>
        <span className="material-symbols-outlined" style={{ fontSize: 80, color: 'var(--primary)' }}>
          auto_awesome
        </span>
      </div>

      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 18, fontWeight: 800,
        letterSpacing: '-0.02em',
        color: 'var(--primary)',
        marginBottom: 12,
      }}>
        Automate Your Reports
      </h3>

      <p style={{
        fontSize: 13, fontWeight: 500,
        color: 'var(--on-surface-variant)',
        lineHeight: 1.65,
        marginBottom: 24,
        maxWidth: 280,
      }}>
        Schedule weekly transaction summaries and get them delivered straight to your inbox with AI insights.
      </p>

      <button style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: '10px 22px',
        borderRadius: 'var(--radius-full)',
        border: 'none', cursor: 'pointer',
        fontFamily: 'var(--font-body)',
        fontSize: 13, fontWeight: 700,
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dim) 100%)',
        color: '#fff',
        boxShadow: '0 4px 14px rgba(79,139,201,0.35)',
        transition: 'box-shadow 200ms, transform 200ms',
        alignSelf: 'flex-start',
      }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(79,139,201,0.45)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(79,139,201,0.35)'; }}
      >
        Set Up Now
      </button>
    </div>
  );
}
