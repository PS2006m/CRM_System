import React, { useState, useEffect } from 'react';
import { api } from '../../api';
import './ContactsPage.css';

const avatarColors = ['#2ED480', '#9333EA', '#64748B', '#3B82F6', '#F59E0B', '#EF4444'];

const ContactsPage = ({ searchQuery = '' }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', status: 'Active' });
  const [submitting, setSubmitting] = useState(false);

  const fetchContacts = async () => {
    try {
      const data = await api.getContacts();
      setContacts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchContacts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.createContact({ ...form, avatarColor: avatarColors[Math.floor(Math.random() * avatarColors.length)] });
      setShowModal(false);
      setForm({ name: '', email: '', phone: '', status: 'Active' });
      fetchContacts();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const getInitials = (name) => name.split(' ').map(n => n[0]).join('');

  if (loading) return <div className="loading-state"><div className="loading-spinner"></div><p>Loading contacts...</p></div>;

  return (
    <div className="contacts-page">
      <div className="page-header flex-between">
        <div>
          <h2>All Contacts</h2>
          <p className="page-subtitle">{contacts.length} total contacts</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>+ Add Contact</button>
      </div>

      <div className="contacts-grid">
        {contacts.filter(c => !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.email.toLowerCase().includes(searchQuery.toLowerCase())).map((c, i) => (
          <div key={c._id} className="card contact-card">
            <div className="contact-card-header">
              <div className="avatar" style={{ backgroundColor: c.avatarColor || avatarColors[i % avatarColors.length] }}>
                {getInitials(c.name)}
              </div>
              <span className={`status-badge ${(c.status || 'active').toLowerCase()}`}>{c.status || 'Active'}</span>
            </div>
            <h4 className="contact-card-name">{c.name}</h4>
            <p className="contact-card-email">{c.email}</p>
            {c.phone && <p className="contact-card-phone">{c.phone}</p>}
            <div className="contact-card-footer">
              <span className="contact-card-revenue">${(c.revenue || 0).toLocaleString()}</span>
              <span className="contact-card-label">Pipeline Value</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card card" onClick={e => e.stopPropagation()}>
            <h3>Add New Contact</h3>
            <form onSubmit={handleSubmit}>
              <div className="modal-input-group">
                <label>Full Name</label>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required placeholder="John Doe" />
              </div>
              <div className="modal-input-group">
                <label>Email</label>
                <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required placeholder="john@company.com" />
              </div>
              <div className="modal-input-group">
                <label>Phone</label>
                <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+1-555-0100" />
              </div>
              <div className="modal-input-group">
                <label>Status</label>
                <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                  <option>Active</option>
                  <option>Negotiating</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={submitting}>
                  {submitting ? 'Saving...' : 'Save Contact'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactsPage;
