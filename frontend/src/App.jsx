import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { api } from './api';
import Sidebar from './components/layout/Sidebar';
import TopNav from './components/layout/TopNav';
import StatCard from './components/dashboard/StatCard';
import RevenueChart from './components/dashboard/RevenueChart';
import ContactsTable from './components/contacts/ContactsTable';
import ContactsPage from './components/contacts/ContactsPage';
import DealsPage from './components/deals/DealsPage';
import AnalyticsPage from './components/dashboard/AnalyticsPage';
import SettingsPage from './components/settings/SettingsPage';
import DealCard from './components/deals/DealCard';
import LoginPage from './components/auth/LoginPage';
import './index.css';

const pageTitles = {
  '/': 'Dashboard',
  '/contacts': 'Contacts',
  '/deals': 'Deals',
  '/analytics': 'Analytics',
  '/settings': 'Settings',
};

function DashboardHome({ searchQuery }) {
  const [contacts, setContacts] = useState([]);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [contactsData, dealsData] = await Promise.all([
          api.getContacts(),
          api.getDeals(),
        ]);
        setContacts(contactsData);
        setDeals(dealsData);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalRevenue = contacts.reduce((sum, c) => sum + (c.revenue || 0), 0);
  const activeDeals = deals.filter(d => d.stage !== 'Closed Won' && d.stage !== 'Closed Lost').length;
  const closedLost = deals.filter(d => d.stage === 'Closed Lost').length;

  // Filter contacts based on global search
  const filteredContacts = searchQuery
    ? contacts.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (c.status || '').toLowerCase().includes(searchQuery.toLowerCase())
      )
    : contacts;

  if (loading) {
    return <div className="loading-state"><div className="loading-spinner"></div><p>Loading dashboard...</p></div>;
  }

  return (
    <>
      <div className="grid-3">
        <StatCard title="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} trend="+12.5%" isPositive={true} />
        <StatCard title="Active Deals" value={String(activeDeals)} trend="+5.2%" isPositive={true} />
        <StatCard title="Closed Lost" value={String(closedLost)} trend="-2.1%" isPositive={false} />
      </div>
      <div className="grid-3">
        <div style={{ gridColumn: 'span 2' }}>
          <RevenueChart />
        </div>
        <div className="card">
          <h3>Top Deals</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
            {deals.slice(0, 3).map(deal => (
              <DealCard
                key={deal._id}
                title={deal.title}
                company={deal.ownerName}
                value={`$${deal.value.toLocaleString()}`}
                probability={deal.probability}
              />
            ))}
          </div>
        </div>
      </div>
      <ContactsTable contacts={filteredContacts} />
    </>
  );
}

function AppShell() {
  const location = useLocation();
  const user = api.getUser();
  const title = pageTitles[location.pathname] || 'Dashboard';
  const [searchQuery, setSearchQuery] = useState('');

  // Clear search when navigating to a different page
  useEffect(() => {
    setSearchQuery('');
  }, [location.pathname]);

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <TopNav title={title} userName={user?.name} onSearch={setSearchQuery} />
        <main className="content-area">
          <Routes>
            <Route path="/" element={<DashboardHome searchQuery={searchQuery} />} />
            <Route path="/contacts" element={<ContactsPage searchQuery={searchQuery} />} />
            <Route path="/deals" element={<DealsPage searchQuery={searchQuery} />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function ProtectedRoute({ children }) {
  return api.isAuthenticated() ? children : <Navigate to="/login" replace />;
}

function App() {
  const [authed, setAuthed] = useState(api.isAuthenticated());
  const handleLogin = () => setAuthed(true);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={
          authed ? <Navigate to="/" replace /> : <LoginPage onLogin={handleLogin} />
        } />
        <Route path="/*" element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
