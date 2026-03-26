import React, { useState, useEffect } from 'react';
import { api } from '../../api';
import './AnalyticsPage.css';

const AnalyticsPage = () => {
  const [contacts, setContacts] = useState([]);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [c, d] = await Promise.all([api.getContacts(), api.getDeals()]);
        setContacts(c);
        setDeals(d);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  if (loading) return <div className="loading-state"><div className="loading-spinner"></div><p>Loading analytics...</p></div>;

  const totalRevenue = contacts.reduce((s, c) => s + (c.revenue || 0), 0);
  const totalPipeline = deals.reduce((s, d) => s + d.value, 0);
  const avgDealSize = deals.length ? Math.round(totalPipeline / deals.length) : 0;
  const avgProbability = deals.length ? Math.round(deals.reduce((s, d) => s + d.probability, 0) / deals.length) : 0;

  const stageData = ['Discovery', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'].map(stage => {
    const stageDeals = deals.filter(d => d.stage === stage);
    return { stage, count: stageDeals.length, value: stageDeals.reduce((s, d) => s + d.value, 0) };
  });

  const statusData = ['Active', 'Negotiating', 'Inactive'].map(status => ({
    status,
    count: contacts.filter(c => c.status === status).length
  }));

  const maxStageVal = Math.max(...stageData.map(s => s.value), 1);

  const stageColors = { Discovery: '#3B82F6', Proposal: '#9333EA', Negotiation: '#F59E0B', 'Closed Won': '#2ED480', 'Closed Lost': '#EF4444' };

  return (
    <div className="analytics-page">
      <div className="page-header">
        <h2>Analytics</h2>
        <p className="page-subtitle">Overview of your CRM performance</p>
      </div>

      {/* KPI Row */}
      <div className="grid-4">
        <div className="card kpi-card">
          <span className="kpi-label">Total Revenue</span>
          <span className="kpi-value">${totalRevenue.toLocaleString()}</span>
        </div>
        <div className="card kpi-card">
          <span className="kpi-label">Pipeline Value</span>
          <span className="kpi-value">${totalPipeline.toLocaleString()}</span>
        </div>
        <div className="card kpi-card">
          <span className="kpi-label">Avg. Deal Size</span>
          <span className="kpi-value">${avgDealSize.toLocaleString()}</span>
        </div>
        <div className="card kpi-card">
          <span className="kpi-label">Avg. Win Prob.</span>
          <span className="kpi-value">{avgProbability}%</span>
        </div>
      </div>

      <div className="grid-3">
        {/* Stage Breakdown Chart */}
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ marginBottom: '24px' }}>Pipeline by Stage</h3>
          <div className="analytics-bars">
            {stageData.map(s => (
              <div key={s.stage} className="analytics-bar-row">
                <span className="bar-row-label">{s.stage}</span>
                <div className="bar-row-track">
                  <div
                    className="bar-row-fill"
                    style={{ width: `${(s.value / maxStageVal) * 100}%`, backgroundColor: stageColors[s.stage] }}
                  ></div>
                </div>
                <span className="bar-row-value">${s.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Status */}
        <div className="card">
          <h3 style={{ marginBottom: '24px' }}>Contact Status</h3>
          <div className="status-breakdown">
            {statusData.map(s => (
              <div key={s.status} className="status-row">
                <div className="status-row-left">
                  <div className="status-dot" style={{ 
                    backgroundColor: s.status === 'Active' ? '#2ED480' : s.status === 'Negotiating' ? '#9333EA' : '#64748B' 
                  }}></div>
                  <span>{s.status}</span>
                </div>
                <span className="status-count">{s.count}</span>
              </div>
            ))}
            <div className="status-row total-row">
              <span>Total Contacts</span>
              <span className="status-count">{contacts.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
