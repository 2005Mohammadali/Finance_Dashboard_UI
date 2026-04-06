import { BalanceTrendChart } from './BalanceTrendChart';
import { InvestmentPortfolio } from './InvestmentPortfolio';
import { SpendingDonut } from './SpendingDonut';
import { SectionLabel } from './SummaryCards';

const vizCardStyle = {
  background: 'var(--card-bg)',
  borderRadius: 'var(--radius-lg)',
  padding: 28,
  boxShadow: 'var(--shadow-ambient)',
  display: 'flex',
  flexDirection: 'column',
  minHeight: 340,
};

export function AnalyticsRow() {
  return (
    <div>
      <SectionLabel>Analytics</SectionLabel>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 20,
        alignItems: 'start',
      }}
      className="viz-grid"
      >
        <div style={vizCardStyle}>
          <BalanceTrendChart />
        </div>
        <div style={vizCardStyle}>
          <InvestmentPortfolio />
        </div>
        <div style={vizCardStyle}>
          <SpendingDonut />
        </div>
      </div>
    </div>
  );
}
