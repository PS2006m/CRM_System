import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ContactsTable.css';

const avatarColors = ['var(--accent-teal)', 'var(--accent-purple)', 'var(--text-muted)', 'var(--accent-blue)', 'var(--accent-amber)', 'var(--accent-coral)'];

const ContactsTable = ({ contacts = [] }) => {
  const navigate = useNavigate();

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  const getColor = (contact, index) => {
    return contact.avatarColor || avatarColors[index % avatarColors.length];
  };

  const formatCurrency = (val) => {
    if (val === undefined || val === null) return '$0';
    return `$${Number(val).toLocaleString()}`;
  };

  return (
    <div className="card contacts-table-card">
      <div className="table-header flex-between mb-4">
        <h3>Recent Contacts</h3>
        <button className="btn-primary" onClick={() => navigate('/contacts')}>Add Contact</button>
      </div>
      
      <div className="table-responsive">
        <table className="crm-table">
          <thead>
            <tr>
              <th>Contact Name</th>
              <th>Company</th>
              <th>Status</th>
              <th>Pipeline Value</th>
            </tr>
          </thead>
          <tbody>
            {contacts.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                  No contacts found
                </td>
              </tr>
            ) : (
              contacts.map((c, i) => (
                <tr key={c._id || i}>
                  <td>
                    <div className="contact-cell">
                      <div className="avatar micro" style={{ backgroundColor: getColor(c, i) }}>
                        {getInitials(c.name)}
                      </div>
                      <div className="contact-info">
                        <span className="contact-name">{c.name}</span>
                        <span className="contact-email">{c.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>{c.company || '—'}</td>
                  <td>
                    <span className={`status-badge ${(c.status || 'active').toLowerCase()}`}>
                      {c.status || 'Active'}
                    </span>
                  </td>
                  <td className="currency-cell">{formatCurrency(c.revenue)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContactsTable;
