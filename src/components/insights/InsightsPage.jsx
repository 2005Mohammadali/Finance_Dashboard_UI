import { InsightsSummaryCards } from './InsightsSummaryCards';
import { MonthlySpendingChart } from './MonthlySpendingChart';
import { InsightsDonut }        from './InsightsDonut';
import { InsightsSuggestions }  from './InsightsSuggestions';

export function InsightsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>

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
            Insights
          </h1>
          <p style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--on-surface-variant)', opacity: 0.75 }}>
            Understand your financial patterns and make smarter decisions.
          </p>
        </div>

        {/* Period badge */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '8px 16px',
          background: 'var(--card-bg)',
          borderRadius: 'var(--radius-full)',
          boxShadow: 'var(--shadow-ambient)',
          fontSize: 12, fontWeight: 600,
          color: 'var(--on-surface-variant)',
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 16 }}>calendar_today</span>
          October 2023
        </div>
      </div>

      {/* Row 1: Summary stat cards */}
      <InsightsSummaryCards />

      {/* Row 2: Monthly bar chart (wide) + Donut (narrower) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.6fr 1fr',
        gap: 20,
        alignItems: 'start',
      }} className="insights-charts-grid">
        <MonthlySpendingChart />
        <InsightsDonut />
      </div>

      {/* Row 3: Full-width suggestions */}
      <InsightsSuggestions />

    </div>
  );
}
