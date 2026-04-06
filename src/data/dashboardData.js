export const summaryCards = [
  {
    id: 'balance',
    label: 'Total Balance',
    value: 84392.5,
    decimals: 2,
    currencyColor: 'primary',
    footer: { type: 'trend', direction: 'positive', text: '+2.4% this month', icon: 'trending_up' },
  },
  {
    id: 'income',
    label: 'Monthly Income',
    value: 12450.0,
    decimals: 2,
    currencyColor: 'primary',
    footer: { type: 'progress', width: 75, label: '75% of monthly target' },
  },
  {
    id: 'expenses',
    label: 'Monthly Expenses',
    value: 3820.12,
    decimals: 2,
    currencyColor: 'error',
    footer: { type: 'trend', direction: 'negative', text: '15% of total income', icon: 'warning' },
  },
  {
    id: 'savings',
    label: 'Savings Goals',
    value: 45000,
    decimals: 0,
    currencyColor: 'primary',
    smallNumber: true,
    footer: {
      type: 'savings',
      goalName: 'New Home Fund',
      percentage: 68,
      current: '$45,000',
      target: '$66,000',
    },
  },
];

export const chartData = {
  '1Y': [
    { label: 'Jan', value: 62000 }, { label: 'Feb', value: 71000 },
    { label: 'Mar', value: 67000 }, { label: 'Apr', value: 75000 },
    { label: 'May', value: 80000 }, { label: 'Jun', value: 78000 },
    { label: 'Jul', value: 82000 }, { label: 'Aug', value: 79000 },
    { label: 'Sep', value: 85000 }, { label: 'Oct', value: 84000 },
    { label: 'Nov', value: 88000 }, { label: 'Dec', value: 84392 },
  ],
  '6M': [
    { label: 'Jul', value: 82000 }, { label: 'Aug', value: 79000 },
    { label: 'Sep', value: 85000 }, { label: 'Oct', value: 84000 },
    { label: 'Nov', value: 88000 }, { label: 'Dec', value: 84392 },
  ],
};

export const assets = [
  {
    id: 'sp500',
    name: 'S&P 500 Index',
    sub: 'Vanguard · Equities',
    icon: 'show_chart',
    iconVariant: 'primary',
    value: '$85,200',
    change: '+8.4%',
    positive: true,
  },
  {
    id: 'tech',
    name: 'Tech Stocks',
    sub: 'Individual · Growth',
    icon: 'currency_bitcoin',
    iconVariant: 'primary',
    value: '$32,100',
    change: '+12.1%',
    positive: true,
  },
  {
    id: 'gold',
    name: 'Gold ETF',
    sub: 'Commodities',
    icon: 'diamond',
    iconVariant: 'gold',
    value: '$7,200',
    change: '-1.5%',
    positive: false,
  },
];

export const donutSegments = [
  { label: 'Housing',   pct: 0.45, color: '#4F8BC9', darkColor: '#3576d3' },
  { label: 'Food',      pct: 0.22, color: '#006c56', darkColor: '#3576d3' },
  { label: 'Transport', pct: 0.18, color: '#4b59a9', darkColor: '#7c3aed' },
  { label: 'Other',     pct: 0.15, color: '#a9b3bb', darkColor: '#64748b' },
];

export const transactions = [
  { id: 1, name: 'Apple Store',       meta: 'Digital Services · Oct 24, 2023', icon: 'shopping_bag',      amount: '−$199.00',   income: false, status: 'completed' },
  { id: 2, name: 'Acme Corp Salary',  meta: 'Monthly Income · Oct 21, 2023',   icon: 'payments',          amount: '+$6,225.00', income: true,  status: 'completed' },
  { id: 3, name: 'Green Bistro',      meta: 'Dining & Drinks · Oct 23, 2023',  icon: 'restaurant',        amount: '−$42.15',    income: false, status: 'completed' },
  { id: 4, name: 'Netflix Premium',   meta: 'Entertainment · Oct 20, 2023',    icon: 'subscriptions',     amount: '−$15.99',    income: false, status: 'pending'   },
  { id: 5, name: 'City Power Grid',   meta: 'Utilities · Oct 18, 2023',        icon: 'electric_bolt',     amount: '−$120.50',   income: false, status: 'completed' },
];

export const bills = [
  { id: 1, name: 'Rent Payment',        due: 'Due Nov 1, 2023',   icon: 'home',             amount: '$1,850.00', badge: 'autopay'  },
  { id: 2, name: 'Internet Service',    due: 'Due Oct 28, 2023',  icon: 'wifi',             amount: '$79.99',    badge: 'due-soon' },
  { id: 3, name: 'Gas & Water Utility', due: 'Due Nov 5, 2023',   icon: 'local_gas_station',amount: '$64.20',    badge: 'upcoming' },
  { id: 4, name: 'Credit Card Min.',    due: 'Due Nov 10, 2023',  icon: 'credit_card',      amount: '$250.00',   badge: 'upcoming' },
  { id: 5, name: 'Gym Membership',      due: 'Due Nov 1, 2023',   icon: 'fitness_center',   amount: '$45.00',    badge: 'autopay'  },
];

export const navItems = [
  { id: 'dashboard',    label: 'Dashboard',    icon: 'grid_view',              filled: true  },
  { id: 'transactions', label: 'Transactions', icon: 'receipt_long',           filled: false },
  { id: 'insights',     label: 'Insights',     icon: 'monitoring',             filled: false },
  { id: 'accounts',     label: 'Accounts',     icon: 'account_balance_wallet', filled: false },
  { id: 'budgets',      label: 'Budgets',      icon: 'donut_small',            filled: false },
  { id: 'reports',      label: 'Reports',      icon: 'bar_chart',              filled: false },
];

export const bottomNavItems = [
  { id: 'dashboard',    label: 'Dash',    icon: 'grid_view',   filled: true  },
  { id: 'transactions', label: 'Trans',   icon: 'receipt_long', filled: false },
  { id: 'insights',     label: 'Insights',icon: 'monitoring',   filled: false },
  { id: 'profile',      label: 'Profile', icon: 'person',       filled: false },
];
