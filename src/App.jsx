import { useState, useEffect } from 'react';
import './styles/tokens.css';
import './styles/responsive.css';

import { Sidebar }          from './components/layout/Sidebar';
import { Header }           from './components/layout/Header';
import { BottomNav }        from './components/layout/BottomNav';
import { SummaryCards }     from './components/dashboard/SummaryCards';
import { AnalyticsRow }     from './components/dashboard/AnalyticsRow';
import { ActivityPanel }    from './components/dashboard/ActivityPanel';
import { TransactionsPage } from './components/transactions/TransactionsPage';
import { InsightsPage }     from './components/insights/InsightsPage';
import { AdminDashboard }   from './components/admin/AdminDashboard';

const USER_PAGES = ['dashboard', 'transactions', 'insights'];

export default function App() {
  const [isDark,    setIsDark]    = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [role,      setRole]      = useState('user');
  const [activeNav, setActiveNav] = useState('dashboard');

  const isAdmin = role === 'admin';

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', isDark);
    html.classList.toggle('admin', isAdmin);
  }, [isDark, isAdmin]);

  function handleRoleChange(newRole) {
    setRole(newRole);
    setActiveNav('dashboard');
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg)' }}>

      <div className="sidebar-wrapper">
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed(c => !c)}
          isDark={isDark}
          onThemeToggle={() => setIsDark(d => !d)}
          activeNav={activeNav}
          onNavChange={setActiveNav}
          isAdmin={isAdmin}
        />
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        <Header role={role} onRoleChange={handleRoleChange} isAdmin={isAdmin} />

        <main style={{ flex: 1, overflowY: 'auto', padding: 32, display: 'flex', flexDirection: 'column', gap: 32 }} className="main-content">
          {isAdmin && <AdminDashboard />}

          {!isAdmin && activeNav === 'dashboard'    && (<><SummaryCards /><AnalyticsRow /><ActivityPanel /></>)}
          {!isAdmin && activeNav === 'transactions' && <TransactionsPage />}
          {!isAdmin && activeNav === 'insights'     && <InsightsPage />}
          {!isAdmin && !USER_PAGES.includes(activeNav) && (
            <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:12, opacity:0.4, paddingTop:80 }}>
              <span className="material-symbols-outlined" style={{ fontSize:48, color:'var(--outline-variant)' }}>construction</span>
              <p style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:700, color:'var(--on-surface)' }}>Coming soon</p>
              <p style={{ fontSize:13, color:'var(--on-surface-variant)' }}>This section is under construction.</p>
            </div>
          )}
        </main>
      </div>

      <div className="bottom-nav-wrapper"><BottomNav /></div>
    </div>
  );
}
