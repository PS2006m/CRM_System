import React, { useState } from 'react';
import { api } from '../../api';
import './SettingsPage.css';

const SettingsPage = () => {
  const user = api.getUser();
  const [profile, setProfile] = useState({ name: user?.name || '', email: user?.email || '' });
  const [appearance, setAppearance] = useState({ compactMode: false, animationsEnabled: true });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      await api.updateProfile(profile.name, profile.email);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="settings-page">
      <div className="page-header">
        <h2>Settings</h2>
        <p className="page-subtitle">Manage your account and preferences</p>
      </div>

      <div className="settings-grid">
        {/* Profile Section */}
        <div className="card settings-section">
          <h3 className="section-title">Profile</h3>
          <p className="section-desc">Your personal information</p>

          {error && <div className="settings-error">{error}</div>}
          {saved && <div className="settings-success">✓ Profile updated successfully</div>}

          <div className="settings-field">
            <label>Full Name</label>
            <input value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
          </div>
          <div className="settings-field">
            <label>Email Address</label>
            <input type="email" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} />
          </div>
          <div className="settings-actions">
            <button className="btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : saved ? '✓ Saved' : 'Save Changes'}
            </button>
          </div>
        </div>

        {/* Appearance Section */}
        <div className="card settings-section">
          <h3 className="section-title">Appearance</h3>
          <p className="section-desc">Customize how the app looks</p>

          <div className="settings-toggle-row">
            <div>
              <span className="toggle-label">Compact Mode</span>
              <span className="toggle-desc">Reduce padding and spacing</span>
            </div>
            <button
              className={`toggle-switch ${appearance.compactMode ? 'on' : ''}`}
              onClick={() => setAppearance({...appearance, compactMode: !appearance.compactMode})}
            >
              <div className="toggle-knob"></div>
            </button>
          </div>

          <div className="settings-toggle-row">
            <div>
              <span className="toggle-label">Animations</span>
              <span className="toggle-desc">Enable smooth transitions</span>
            </div>
            <button
              className={`toggle-switch ${appearance.animationsEnabled ? 'on' : ''}`}
              onClick={() => setAppearance({...appearance, animationsEnabled: !appearance.animationsEnabled})}
            >
              <div className="toggle-knob"></div>
            </button>
          </div>
        </div>

        {/* Account Actions */}
        <div className="card settings-section">
          <h3 className="section-title">Account</h3>
          <p className="section-desc">Manage your session</p>

          <div className="account-info">
            <div className="account-row">
              <span className="account-label">Logged in as</span>
              <span className="account-value">{user?.email || 'admin@crm.com'}</span>
            </div>
            <div className="account-row">
              <span className="account-label">Role</span>
              <span className="account-value role-badge">Admin</span>
            </div>
          </div>

          <button className="btn-danger" onClick={() => api.logout()}>Sign Out</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
