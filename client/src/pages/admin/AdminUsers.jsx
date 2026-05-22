import React, { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import LoadingSpinner from '../../components/LoadingSpinner';
import { UserPlus, Users, UserCheck, UserX, Shield, MoreVertical, Search, Filter } from 'lucide-react';
import { useApi } from '../../hooks/useApi';
import { userApi } from '../../api/userApi';
import { handleAction } from '../../utils/alert';
import { PermissionGuard } from '../../auth/PermissionGuard';

export default function AdminUsers() {
  const { data, loading, error, execute } = useApi(userApi.getUsers);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    execute().catch(err => console.error('Failed to load users:', err));
  }, [execute]);

  const usersList = data || [];

  // Filter users by search term (username, email, role, employee_id)
  const filteredUsers = usersList.filter(user => {
    const term = searchTerm.toLowerCase();
    return (
      String(user.username || '').toLowerCase().includes(term) ||
      String(user.email || '').toLowerCase().includes(term) ||
      String(user.role || '').toLowerCase().includes(term) ||
      String(user.employee_id || '').toLowerCase().includes(term)
    );
  });

  // KPI Calculations based on API response
  const totalUsers = usersList.length;
  const adminCount = usersList.filter(user => String(user.role).toUpperCase() === 'ADMIN').length;
  const financeCount = usersList.filter(user => String(user.role).toUpperCase() === 'FINANCE').length;
  const auditCount = usersList.filter(user => String(user.role).toUpperCase() === 'AUDIT').length;

  const columns = [
    { header: 'Name', key: 'username' },
    { header: 'Email', key: 'email' },
    { header: 'Employee ID', key: 'employee_id' },
    { header: 'Phone', key: 'phone' },
    { 
      header: 'Role', 
      key: 'role',
      render: (val) => {
        const upperVal = String(val || '').toUpperCase();
        let type = 'default'; // Gray
        if (upperVal === 'ADMIN') type = 'critical'; // Red
        else if (upperVal === 'FINANCE') type = 'info'; // Blue
        else if (upperVal === 'AUDIT') type = 'warning'; // Yellow
        return <Badge type={type}>{upperVal || 'USER'}</Badge>;
      }
    },
    { 
      header: 'Action', 
      key: 'id',
      render: () => (
        <PermissionGuard action="edit">
          <button className="btn-icon" onClick={(e) => { e.stopPropagation(); handleAction(); }}><MoreVertical size={16} /></button>
        </PermissionGuard>
      )
    }
  ];

  return (
    <div className="admin-users">
      <PageHeader 
        title="User Management" 
        subtitle="Manage platform access and RBAC permissions"
        actions={
          <PermissionGuard action="create">
            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
              <UserPlus size={18} /> Add New User
            </button>
          </PermissionGuard>
        }
      />

      <div className="grid kpis">
        <KPIWidget label="Total Users" value={totalUsers.toString()} icon={Users} color="#6366f1" />
        <KPIWidget label="Admin Roles" value={adminCount.toString()} icon={Shield} color="#ef4444" />
        <KPIWidget label="Finance Users" value={financeCount.toString()} icon={UserCheck} color="#3b82f6" />
        <KPIWidget label="Audit Users" value={auditCount.toString()} icon={UserX} color="#f59e0b" />
      </div>

      <div className="grid two" style={{ marginTop: '32px', gridTemplateColumns: '2fr 1fr' }}>
        <div className="user-table">
          <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
            <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
              <Search size={18} />
              <input 
                type="text" 
                placeholder="Search by name, email, role, or employee ID..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="btn-icon" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Filter size={18} /></button>
          </div>

          {loading ? (
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '20px' }}>
              <LoadingSpinner message="Fetching live user directory..." />
            </div>
          ) : error ? (
            <div style={{ padding: '40px', background: '#fee2e2', color: '#ef4444', borderRadius: '24px', border: '1px solid #fca5a5', textAlign: 'center' }}>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: 700 }}>Error Loading Users</h3>
              <p style={{ margin: '0 0 16px 0', fontSize: '14px' }}>{error}</p>
              <button className="btn-primary" onClick={() => execute()}>Retry Connection</button>
            </div>
          ) : (
            <EnterpriseTable 
              columns={columns} 
              data={filteredUsers} 
              title="Access Control Matrix"
              actions={false}
            />
          )}
        </div>

        <div className="role-permissions">
          <Card title="Quick Permissions" subtitle="Assign roles to access modules">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '10px' }}>
              {[
                { role: 'Admin', desc: 'Full system access', color: '#ef4444' },
                { role: 'Finance', desc: 'Ledger & Reconciliation', color: '#6366f1' },
                { role: 'Audit', desc: 'Read-only log access', color: '#10b981' },
                { role: 'Ops', desc: 'Exception management', color: '#f59e0b' }
              ].map(item => (
                <div key={item.role} style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700, color: item.color }}>{item.role}</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>{item.desc}</div>
                  </div>
                  <button className="btn-secondary" style={{ fontSize: '11px', padding: '6px 12px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>Configure</button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
