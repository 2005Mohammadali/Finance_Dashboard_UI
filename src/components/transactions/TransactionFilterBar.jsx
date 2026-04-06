import { useState } from 'react';
import { filterTabs, dateRanges, sortOptions } from '../../data/transactionsData';

export function TransactionFilterBar({ activeFilter, onFilterChange }) {
  const [dateRange, setDateRange] = useState('Last 30 Days');
  const [sort, setSort] = useState('Sort by Date');

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap',
    }}>
      {/* Filter pills */}
      <div style={{
        display: 'flex',
        background: 'var(--card-bg)',
        borderRadius: 'var(--radius-full)',
        padding: 4,
        gap: 2,
        boxShadow: 'var(--shadow-ambient)',
      }}>
        {filterTabs.map(tab => (
          <button
            key={tab}
            onClick={() => onFilterChange(tab)}
            style={{
              padding: '7px 18px',
              borderRadius: 'var(--radius-full)',
              border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              fontSize: 13, fontWeight: 700,
              background: activeFilter === tab ? 'var(--primary)' : 'transparent',
              color: activeFilter === tab ? '#fff' : 'var(--on-surface-variant)',
              boxShadow: activeFilter === tab ? '0 2px 8px rgba(79,139,201,0.3)' : 'none',
              transition: 'background 200ms, color 200ms',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 24, background: 'rgba(169,179,187,0.25)' }} />

      {/* Date range dropdown */}
      <SelectDropdown
        value={dateRange}
        options={dateRanges}
        onChange={setDateRange}
        icon="calendar_today"
      />

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Sort dropdown */}
      <SelectDropdown
        value={sort}
        options={sortOptions}
        onChange={setSort}
        icon="tune"
      />

      {/* Download button */}
      <button style={{
        width: 38, height: 38,
        borderRadius: 'var(--radius-full)',
        background: 'var(--card-bg)',
        border: '1px solid rgba(169,179,187,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer',
        color: 'var(--on-surface-variant)',
        boxShadow: 'var(--shadow-ambient)',
        transition: 'background 200ms, color 200ms',
      }}
        onMouseEnter={e => { e.currentTarget.style.color = 'var(--primary)'; e.currentTarget.style.background = 'var(--primary-container)'; }}
        onMouseLeave={e => { e.currentTarget.style.color = 'var(--on-surface-variant)'; e.currentTarget.style.background = 'var(--card-bg)'; }}
        title="Download CSV"
      >
        <span className="material-symbols-outlined" style={{ fontSize: 18 }}>download</span>
      </button>
    </div>
  );
}

function SelectDropdown({ value, options, onChange, icon }) {
  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
      <span className="material-symbols-outlined" style={{
        position: 'absolute', left: 10,
        fontSize: 16, color: 'var(--on-surface-variant)', pointerEvents: 'none',
      }}>
        {icon}
      </span>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          appearance: 'none',
          paddingLeft: 32, paddingRight: 32,
          paddingTop: 8, paddingBottom: 8,
          borderRadius: 'var(--radius-full)',
          border: '1px solid rgba(169,179,187,0.2)',
          background: 'var(--card-bg)',
          color: 'var(--on-surface)',
          fontFamily: 'var(--font-body)',
          fontSize: 12.5, fontWeight: 600,
          cursor: 'pointer',
          boxShadow: 'var(--shadow-ambient)',
          outline: 'none',
        }}
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <span className="material-symbols-outlined" style={{
        position: 'absolute', right: 8,
        fontSize: 16, color: 'var(--on-surface-variant)', pointerEvents: 'none',
      }}>
        expand_more
      </span>
    </div>
  );
}
