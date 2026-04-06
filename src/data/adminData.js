// ── KPI Cards ──────────────────────────────────────────────────
export const adminKpiCards = [
  {
    id: 'users',
    label: 'Total Users',
    value: '24,812',
    change: '+6.3%',
    positive: true,
    icon: 'group',
    iconBg: 'rgba(13,148,136,0.12)',
    iconColor: '#0d9488',
    sub: '1,248 new this month',
  },
  {
    id: 'revenue',
    label: 'Revenue Processed',
    value: '$4.82M',
    change: '+11.4%',
    positive: true,
    icon: 'account_balance',
    iconBg: 'rgba(13,148,136,0.12)',
    iconColor: '#0d9488',
    sub: 'Across all accounts',
  },
  {
    id: 'active',
    label: 'Active Accounts',
    value: '18,340',
    change: '-1.2%',
    positive: false,
    icon: 'verified_user',
    iconBg: 'rgba(217,119,6,0.12)',
    iconColor: '#d97706',
    sub: '73.9% of total users',
  },
  {
    id: 'tickets',
    label: 'Open Support Tickets',
    value: '143',
    change: '+22',
    positive: false,
    icon: 'support_agent',
    iconBg: 'rgba(168,56,54,0.10)',
    iconColor: '#a83836',
    sub: '18 marked urgent',
  },
];

// ── Platform Activity Chart (30-day transaction volume) ─────────
export const platformActivityData = [
  520, 480, 610, 590, 720, 680, 540,
  630, 710, 690, 740, 760, 700, 650,
  580, 620, 730, 780, 810, 790, 840,
  760, 720, 800, 850, 880, 820, 760,
  900, 870,
];

// ── User Growth (monthly new signups) ──────────────────────────
export const userGrowthData = [
  { month: 'Jul', users: 920  },
  { month: 'Aug', users: 1040 },
  { month: 'Sep', users: 980  },
  { month: 'Oct', users: 1180 },
  { month: 'Nov', users: 1320 },
  { month: 'Dec', users: 1248 },
];

// ── Recent Signups ──────────────────────────────────────────────
export const recentSignups = [
  { id: 1, name: 'Marcus Webb',    email: 'marcus.w@email.com',   plan: 'Pro',    joined: '2 hrs ago',   status: 'active'   },
  { id: 2, name: 'Priya Sharma',   email: 'priya.s@email.com',    plan: 'Free',   joined: '5 hrs ago',   status: 'active'   },
  { id: 3, name: 'Leon Fischer',   email: 'leon.f@email.com',     plan: 'Pro',    joined: '9 hrs ago',   status: 'pending'  },
  { id: 4, name: 'Aiko Tanaka',    email: 'aiko.t@email.com',     plan: 'Free',   joined: '14 hrs ago',  status: 'active'   },
  { id: 5, name: 'Rodrigo Lima',   email: 'rodrigo.l@email.com',  plan: 'Teams',  joined: '1 day ago',   status: 'active'   },
];

// ── Flagged Transactions ────────────────────────────────────────
export const flaggedTransactions = [
  {
    id: 'TXN-9281',
    user: 'James Okafor',
    amount: '$12,400.00',
    reason: 'Unusual large transfer',
    severity: 'high',
    date: 'Oct 24, 2023',
    status: 'review',
  },
  {
    id: 'TXN-9274',
    user: 'Sofia Reyes',
    amount: '$3,890.00',
    reason: 'Multiple rapid withdrawals',
    severity: 'medium',
    date: 'Oct 23, 2023',
    status: 'review',
  },
  {
    id: 'TXN-9261',
    user: 'David Nguyen',
    amount: '$780.00',
    reason: 'Login from new country',
    severity: 'low',
    date: 'Oct 22, 2023',
    status: 'cleared',
  },
  {
    id: 'TXN-9255',
    user: 'Amara Diallo',
    amount: '$5,200.00',
    reason: 'Velocity check failed',
    severity: 'high',
    date: 'Oct 21, 2023',
    status: 'frozen',
  },
];

// ── System Status ───────────────────────────────────────────────
export const systemStatus = [
  { label: 'API Gateway',       status: 'operational' },
  { label: 'Payment Processor', status: 'operational' },
  { label: 'Auth Service',      status: 'degraded'    },
  { label: 'Data Sync',         status: 'operational' },
];
