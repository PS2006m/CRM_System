import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, LogOut, X } from 'lucide-react';
import { api } from '../../api';
import './TopNav.css';

const mockNotifications = [
  { id: 1, text: 'New deal "Cloud Migration" added to Discovery', time: '2 min ago', unread: true },
  { id: 2, text: 'Sarah Miller moved to Negotiating stage', time: '1 hour ago', unread: true },
  { id: 3, text: 'Elena Rodriguez closed a $4,250 deal', time: '3 hours ago', unread: false },
  { id: 4, text: 'Weekly pipeline report is ready', time: 'Yesterday', unread: false },
];

const TopNav = ({ title = "Dashboard", userName, onSearch }) => {
  const navigate = useNavigate();
  const [showNotif, setShowNotif] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [searchQuery, setSearchQuery] = useState('');
  const initials = userName ? userName.split(' ').map(n => n[0]).join('') : 'JD';
  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const dismissNotif = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleSearchChange = (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (onSearch) onSearch(q);
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Escape') {
      setSearchQuery('');
      if (onSearch) onSearch('');
    }
  };

  return (
    <header className="top-nav">
      <div className="nav-left">
        <h1>{title}</h1>
      </div>
      
      <div className="nav-right">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search contacts, deals..."
            className="search-input"
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyDown={handleSearchKeyDown}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => { setSearchQuery(''); if (onSearch) onSearch(''); }}>
              <X size={14} />
            </button>
          )}
        </div>
        
        <div className="notif-wrapper">
          <button className="icon-btn" onClick={() => setShowNotif(!showNotif)}>
            <Bell size={20} />
            {unreadCount > 0 && <span className="badge"></span>}
          </button>

          {showNotif && (
            <>
              <div className="notif-backdrop" onClick={() => setShowNotif(false)}></div>
              <div className="notif-dropdown">
                <div className="notif-header">
                  <h4>Notifications</h4>
                  {unreadCount > 0 && (
                    <button className="notif-mark-read" onClick={markAllRead}>Mark all read</button>
                  )}
                </div>
                <div className="notif-list">
                  {notifications.length === 0 ? (
                    <div className="notif-empty">No notifications</div>
                  ) : (
                    notifications.map(n => (
                      <div key={n.id} className={`notif-item ${n.unread ? 'unread' : ''}`}>
                        <div className="notif-content">
                          <p className="notif-text">{n.text}</p>
                          <span className="notif-time">{n.time}</span>
                        </div>
                        <button className="notif-dismiss" onClick={() => dismissNotif(n.id)}>
                          <X size={14} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
        
        <div className="user-profile" onClick={() => navigate('/settings')} title="Settings">
          <div className="avatar">{initials}</div>
        </div>

        <button className="icon-btn logout-btn" onClick={() => api.logout()} title="Sign out">
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
};

export default TopNav;
