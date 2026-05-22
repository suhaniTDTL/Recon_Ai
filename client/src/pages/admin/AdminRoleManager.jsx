import React from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Badge from '../../components/Badge';
import { rolesList } from '../../data/mockData';
import { Shield, Plus, Search, Filter, Users, Globe, Lock, MoreVertical } from 'lucide-react';
import { handleAction } from '../../utils/alert';


import { PermissionGuard } from '../../auth/PermissionGuard';

export default function AdminRoleManager() {
  const navigate = useNavigate();

  const columns = [
    { 
      header: 'Role Name', 
      key: 'name',
      render: (val, row) => (
        <div style={{ cursor: 'pointer' }} onClick={() => navigate(`/app/role-manager/${row.id}`)}>
          <div style={{ fontWeight: 700, color: '#6366f1' }}>{val}</div>
          <div style={{ fontSize: '11px', color: '#64748b' }}>{row.id}</div>
        </div>
      )
    },
    { header: 'Description', key: 'desc' },
    { 
      header: 'Total Users', 
      key: 'totalUsers',
      render: (val) => <span style={{ fontWeight: 600 }}>{val}</span>
    },
    { header: 'Permissions', key: 'permissions' },
    { 
      header: 'Status', 
      key: 'status',
      render: (val) => <Badge type={val === 'Active' ? 'success' : 'medium'}>{val}</Badge>
    },
    { header: 'Last Updated', key: 'lastUpdated' },
    { 
      header: 'Actions', 
      key: 'id',
      render: () => (
        <PermissionGuard action="edit">
          <button className="btn-icon" onClick={(e) => { e.stopPropagation(); handleAction(); }}><MoreVertical size={16} /></button>
        </PermissionGuard>
      )
    }
  ];

  return (
    <div className="admin-role-manager">
      <PageHeader 
        title="Role Manager" 
        subtitle="Define system roles and manage granular module permissions"
        actions={
          <PermissionGuard action="create">
            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
              <Plus size={18} /> Create New Role
            </button>
          </PermissionGuard>
        }
      />

      <div className="grid kpis">
        <KPIWidget label="Total Roles" value="5" trend="0" icon={Shield} color="#6366f1" />
        <KPIWidget label="Active Users" value="184" trend="+12" icon={Users} color="#10b981" />
        <KPIWidget label="Custom Roles" value="1" trend="+1" icon={Lock} color="#8b5cf6" />
        <KPIWidget label="Portals Active" value="3" trend="Stable" icon={Globe} color="#f59e0b" />
      </div>

      <div style={{ marginTop: '32px' }}>
        <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
          <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
            <Search size={18} />
            <input type="text" placeholder="Search by role name or description..." />
          </div>
          <button className="btn-icon" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Filter size={18} /></button>
        </div>
        
        <EnterpriseTable 
          columns={columns} 
          data={rolesList} 
        />
      </div>
    </div>
  );
}
