# MyLedger — React Dashboard

## Project Structure

```
src/
├── App.jsx                              # Root — theme state, layout shell
├── main.jsx                             # React entry point
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx                  # Collapsible sidebar, nav, theme toggle
│   │   ├── Header.jsx                   # Top bar, role toggle, avatar
│   │   └── BottomNav.jsx               # Mobile bottom nav + FAB
│   ├── dashboard/
│   │   ├── SummaryCards.jsx            # 4-up grid container
│   │   ├── SummaryCard.jsx             # Single reusable card (prop-driven)
│   │   ├── AnalyticsRow.jsx            # 3-panel viz grid container
│   │   ├── BalanceTrendChart.jsx       # Animated bar chart + 1Y/6M toggle
│   │   ├── InvestmentPortfolio.jsx     # Asset rows + diversity badge
│   │   ├── SpendingDonut.jsx           # SVG donut chart + legend
│   │   ├── ActivityPanel.jsx           # Tab bar + content switcher
│   │   ├── TransactionList.jsx         # Recent transactions tab
│   │   └── BillsList.jsx              # Upcoming bills tab
│   └── ui/
│       ├── ProgressBar.jsx             # Animated progress bar
│       └── Badge.jsx                   # Status & bill badges
├── data/
│   └── dashboardData.js               # All mock data (single source of truth)
├── hooks/
│   └── useCountUp.js                  # Animated number count-up hook
└── styles/
    ├── tokens.css                      # CSS variables (light + dark tokens)
    └── responsive.css                  # Breakpoint media queries
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Design System

- **Fonts:** Public Sans (display/headlines) + Sora (body/labels)
- **Theme:** Full light/dark mode via CSS variables — toggle in the sidebar
- **Colors:** Design token system matching "The MyLedger" spec
- **No-line rule:** All separation via tonal surface shifts, no hard borders

## Key Features

- Collapsible sidebar (256px ↔ 80px) with smooth animation
- Light/dark theme toggle persisted via `html.dark` class
- Animated count-up numbers on mount (custom `useCountUp` hook)
- Animated progress bars and SVG donut chart
- Bar chart with 1Y/6M data toggle
- Tabbed activity panel (Transactions / Bills) with crossfade
- Fully responsive — mobile bottom nav below 768px
