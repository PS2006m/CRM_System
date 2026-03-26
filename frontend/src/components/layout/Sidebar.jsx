import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Users, Briefcase, BarChart2, Settings } from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { icon: Home, path: '/', label: 'Dashboard' },
  { icon: Users, path: '/contacts', label: 'Contacts' },
  { icon: Briefcase, path: '/deals', label: 'Deals' },
  { icon: BarChart2, path: '/analytics', label: 'Analytics' },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="sidebar">
      <div className="sidebar-logo" onClick={() => navigate('/')} title="CRM Suite">
        <span className="logo-text">CRM</span>
      </div>
      
      <div className="sidebar-menu">
        {navItems.map(({ icon: Icon, path, label }) => {
          const isActive = path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);
          return (
            <button
              key={path}
              className={`menu-btn ${isActive ? 'active' : ''}`}
              onClick={() => navigate(path)}
              title={label}
            >
              <Icon size={22} />
            </button>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <button
          className={`menu-btn ${location.pathname === '/settings' ? 'active' : ''}`}
          onClick={() => navigate('/settings')}
          title="Settings"
        >
          <Settings size={22} />
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;
