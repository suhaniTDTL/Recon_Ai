import React from 'react';
import { Search, Bell, ShieldCheck, Menu } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function Header({ setMobileOpen, mobileOpen }) {
  const { role } = useAuth();

  return (
    <header className="top-bar">
      <div className="search-bar">
        <button 
          className="mobile-menu-btn" 
          onClick={() => setMobileOpen && setMobileOpen(!mobileOpen)}
        >
          <Menu size={20} />
        </button>
        <Search size={18} />
        <input type="text" placeholder="Search transactions, exceptions..." />
      </div>
      <div className="top-actions">
        <div className="notification-bell">
          <Bell size={20} />
          <span className="badge-dot"></span>
        </div>
        <div className="role-indicator">
          <ShieldCheck size={16} />
          <span style={{ textTransform: 'capitalize' }}>{role} Control Center</span>
        </div>
      </div>
    </header>
  );
}
