import React from 'react';
import './DealCard.css';

const DealCard = ({ title, company, value, probability }) => {
  return (
    <div className="card deal-card">
      <div className="deal-header">
        <h4 className="deal-title">{title}</h4>
        <span className="deal-value">{value}</span>
      </div>
      <div className="deal-company">{company}</div>
      
      <div className="deal-footer">
        <div className="deal-meta flex-between">
          <span className="meta-label">Win Probability</span>
          <span className="meta-value">{probability}%</span>
        </div>
        <div className="progress-bg">
          <div className="progress-fill" style={{ width: `${probability}%` }}></div>
        </div>
      </div>
    </div>
  );
};

export default DealCard;
