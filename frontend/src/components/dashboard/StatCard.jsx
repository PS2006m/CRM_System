import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './StatCard.css';

const StatCard = ({ title, value, trend, isPositive }) => {
  return (
    <div className="stat-card card">
      <h3 className="stat-title">{title}</h3>
      <div className="stat-value">{value}</div>
      <div className={`stat-trend ${isPositive ? 'positive' : 'negative'}`}>
        {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        <span>{trend}</span>
      </div>
      <div className="sparkline-placeholder">
         <div className="sparkline-line" style={{ 
            background: isPositive ? 'var(--accent-teal)' : 'var(--accent-coral)' 
         }}></div>
      </div>
    </div>
  );
};

export default StatCard;
