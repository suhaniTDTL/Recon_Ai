import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Landmark, ChevronLeft, ChevronRight, LogOut, User, LockKeyhole } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { getSidebarForRole } from '../auth/permissions';
import { handleAction } from '../utils/alert';

export default function Sidebar({ collapsed, setCollapsed, setMobileOpen }) {
  const { username, role, logout } = useAuth();
  
  const menuItems = getSidebarForRole(role);

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="brand">
          <div className="logo">
            <Landmark size={24} color="white" />
          </div>
          {!collapsed && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="brand-text"
            >
              <b>ReconAI</b>
              <span>Enterprise Banking</span>
            </motion.div>
          )}
        </div>
        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            onClick={() => {
              if (setMobileOpen) setMobileOpen(false);
            }}
          >
            <item.icon size={20} />
            {!collapsed && <span>{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">
            <User size={18} />
          </div>
          {!collapsed && (
            <div className="user-info">
              <p className="user-name">{username || 'Admin User'}</p>
              <p className="user-role" style={{ textTransform: 'capitalize' }}>{role}</p>
            </div>
          )}
        </div>
        <button className="logout-btn" onClick={logout}>
          <LogOut size={18} />
          {!collapsed && <span>Logout</span>}
        </button>
        
        {!collapsed && (
          <div className="security-badge">
            <LockKeyhole size={12} />
            <span>RBI Compliance Ready</span>
          </div>
        )}
      </div>
    </aside>
  );
}
