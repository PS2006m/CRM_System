import React, { useState, useEffect } from 'react';
import { api } from '../../api';
import DealCard from './DealCard';
import './DealsPage.css';

const stageColors = {
  Discovery: 'var(--accent-blue)',
  Proposal: 'var(--accent-purple)',
  Negotiation: 'var(--accent-amber)',
  'Closed Won': 'var(--accent-teal)',
  'Closed Lost': 'var(--accent-coral)',
};

const stages = ['Discovery', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'];

const DealsPage = ({ searchQuery = '' }) => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', value: '', stage: 'Discovery', ownerName: '', probability: 50 });
  const [submitting, setSubmitting] = useState(false);

  const fetchDeals = async () => {
    try {
      const data = await api.getDeals();
      setDeals(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDeals(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.createDeal({ ...form, value: Number(form.value) });
      setShowModal(false);
      setForm({ title: '', value: '', stage: 'Discovery', ownerName: '', probability: 50 });
      fetchDeals();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredDeals = searchQuery
    ? deals.filter(d => d.title.toLowerCase().includes(searchQuery.toLowerCase()) || d.ownerName.toLowerCase().includes(searchQuery.toLowerCase()))
    : deals;
  const totalPipeline = filteredDeals.reduce((sum, d) => sum + d.value, 0);

  if (loading) return <div className="loading-state"><div className="loading-spinner"></div><p>Loading deals...</p></div>;

  return (
    <div className="deals-page">
      <div className="page-header flex-between">
        <div>
          <h2>Deal Pipeline</h2>
          <p className="page-subtitle">{filteredDeals.length} deals · ${totalPipeline.toLocaleString()} total pipeline</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>+ New Deal</button>
      </div>

      {/* Pipeline Stage Summary */}
      <div className="pipeline-summary">
        {stages.map(stage => {
          const stageDeals = filteredDeals.filter(d => d.stage === stage);
          const stageVal = stageDeals.reduce((s, d) => s + d.value, 0);
          return (
            <div key={stage} className="pipeline-stage-card card">
              <div className="stage-indicator" style={{ backgroundColor: stageColors[stage] }}></div>
              <div className="stage-info">
                <span className="stage-name">{stage}</span>
                <span className="stage-count">{stageDeals.length} deals</span>
              </div>
              <span className="stage-value">${stageVal.toLocaleString()}</span>
            </div>
          );
        })}
      </div>

      {/* Kanban Board */}
      <div className="kanban-board">
        {stages.map(stage => {
          const stageDeals = deals.filter(d => d.stage === stage);
          return (
            <div key={stage} className="kanban-column">
              <div className="kanban-column-header">
                <div className="kanban-dot" style={{ backgroundColor: stageColors[stage] }}></div>
                <span className="kanban-stage-name">{stage}</span>
                <span className="kanban-count">{stageDeals.length}</span>
              </div>
              <div className="kanban-cards">
                {stageDeals.length === 0 ? (
                  <div className="kanban-empty">No deals</div>
                ) : (
                  stageDeals.map(deal => (
                    <DealCard
                      key={deal._id}
                      title={deal.title}
                      company={deal.ownerName}
                      value={`$${deal.value.toLocaleString()}`}
                      probability={deal.probability}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card card" onClick={e => e.stopPropagation()}>
            <h3>Create New Deal</h3>
            <form onSubmit={handleSubmit}>
              <div className="modal-input-group">
                <label>Deal Title</label>
                <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} required placeholder="Enterprise License" />
              </div>
              <div className="modal-input-group">
                <label>Value ($)</label>
                <input type="number" value={form.value} onChange={e => setForm({...form, value: e.target.value})} required placeholder="50000" />
              </div>
              <div className="modal-input-group">
                <label>Stage</label>
                <select value={form.stage} onChange={e => setForm({...form, stage: e.target.value})}>
                  {stages.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="modal-input-group">
                <label>Owner Name</label>
                <input value={form.ownerName} onChange={e => setForm({...form, ownerName: e.target.value})} required placeholder="Alex Thompson" />
              </div>
              <div className="modal-input-group">
                <label>Win Probability ({form.probability}%)</label>
                <input type="range" min="0" max="100" value={form.probability} onChange={e => setForm({...form, probability: Number(e.target.value)})} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={submitting}>
                  {submitting ? 'Creating...' : 'Create Deal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DealsPage;
