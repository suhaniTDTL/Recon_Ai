import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  Landmark, 
  LayoutDashboard, 
  UploadCloud, 
  AlertOctagon, 
  ShieldCheck, 
  Settings, 
  Cpu, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  User,
  Bell,
  Search,
  LockKeyhole
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { handleAction } from '../utils/alert';


export default function Layout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  
  let user = { role: 'Finance' };
  try {
    const userData = localStorage.getItem('user');
    if (userData) user = JSON.parse(userData);
  } catch (e) {
    console.error('Error parsing user in Layout:', e);
  }

  console.log('Layout rendering for role:', user.role);


  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Upload Statement', path: '/upload', icon: UploadCloud },
    { name: 'Exception Queue', path: '/exceptions', icon: AlertOctagon },
    { name: 'Audit & Compliance', path: '/audit', icon: ShieldCheck },
    { name: 'AI Studio', path: '/ai-studio', icon: Cpu },
    { name: 'Role Management', path: '/roles', icon: Settings },
  ];

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className={`app-container ${collapsed ? 'collapsed' : ''}`}>
      <aside className="sidebar">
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
          {navItems.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path} 
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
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
                <p className="user-name">{user.name || 'Admin User'}</p>
                <p className="user-role">{user.role}</p>
              </div>
            )}
          </div>
          <button className="logout-btn" onClick={handleLogout}>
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

      <main className="main-content">
        <header className="top-bar">
          <div className="search-bar">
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
              <span>{user.role} View</span>
            </div>
          </div>
        </header>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

