import { useState } from 'react';
import { assets } from '../../data/dashboardData';

export function InvestmentPortfolio() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--on-surface)' }}>
          Investment Portfolio
        </div>
        <button style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700,
          color: 'var(--primary)', letterSpacing: '0.04em', textTransform: 'uppercase',
        }}>
          Details
        </button>
      </div>

      <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--on-surface)', marginBottom: 4 }}>
        $124,500
      </div>
      <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--on-surface-variant)', opacity: 0.6, marginBottom: 20 }}>
        Total invested
      </div>

      {/* Asset rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {assets.map(asset => (
          <AssetRow key={asset.id} asset={asset} />
        ))}
      </div>

      {/* Footer */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginTop: 'auto', paddingTop: 16,
        borderTop: '1px solid rgba(169,179,187,0.12)',
      }}>
        <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--on-surface-variant)', opacity: 0.6 }}>
          Portfolio Diversity
        </span>
        <span style={{
          fontSize: 11, fontWeight: 800, color: 'var(--primary)',
          background: 'var(--primary-container)', padding: '3px 10px',
          borderRadius: 'var(--radius-full)',
        }}>
          High
        </span>
      </div>
    </div>
  );
}

function AssetRow({ asset }) {
  const [hovered, setHovered] = useState(false);
  const isGold = asset.iconVariant === 'gold';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 14,
        padding: '14px 16px',
        borderRadius: 'var(--radius-md)',
        marginBottom: 10,
        background: hovered ? 'var(--surface-high)' : 'var(--surface-low)',
        transition: 'background 200ms',
        cursor: 'pointer',
      }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 'var(--radius-sm)',
        background: isGold ? 'rgba(245,158,11,0.12)' : 'var(--primary-container)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <span className="material-symbols-outlined" style={{ fontSize: 20, color: isGold ? '#d97706' : 'var(--primary)' }}>
          {asset.icon}
        </span>
      </div>

      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--on-surface)', letterSpacing: '-0.01em' }}>
          {asset.name}
        </div>
        <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.7, marginTop: 2 }}>
          {asset.sub}
        </div>
      </div>

      <div style={{ textAlign: 'right' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 800, color: 'var(--on-surface)', letterSpacing: '-0.02em' }}>
          {asset.value}
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, marginTop: 2, color: asset.positive ? 'var(--secondary)' : 'var(--error)' }}>
          {asset.change}
        </div>
      </div>
    </div>
  );
}
