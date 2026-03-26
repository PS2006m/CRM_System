import React from 'react';
import './RevenueChart.css';

const RevenueChart = () => {
  // Mock data to purely render the UI frame match
  const data = [
    { label: 'Jan', val: 40 },
    { label: 'Feb', val: 65 },
    { label: 'Mar', val: 55 },
    { label: 'Apr', val: 80 },
    { label: 'May', val: 45 },
    { label: 'Jun', val: 100 },
    { label: 'Jul', val: 75 },
    { label: 'Aug', val: 90 },
    { label: 'Sep', val: 60 },
  ];

  return (
    <div className="revenue-chart-card card">
      <div className="flex-between" style={{ marginBottom: '24px' }}>
        <h3>Revenue Pipeline</h3>
        <select className="chart-select">
          <option>This Year</option>
          <option>Last Year</option>
        </select>
      </div>

      <div className="chart-bars-container">
        {data.map((d, i) => (
          <div key={i} className="bar-wrapper">
            <div className="bar-track">
              <div 
                className="bar-fill" 
                style={{ height: `${d.val}%`, backgroundColor: d.val === 100 ? 'var(--accent-teal)' : 'var(--bg-sidebar)' }}
              ></div>
            </div>
            <span className="bar-label">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RevenueChart;
