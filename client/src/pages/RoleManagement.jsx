import React from 'react';
import Card from '../components/Card';
import EnterpriseTable from '../components/tables/EnterpriseTable';
import Badge from '../components/Badge';
import { users } from '../data/mockData';
import { Shield, UserPlus, Lock, Key } from 'lucide-react';

export default function RoleManagement() {
  const columns = [
    { 
      header: 'Role', 
      key: '0',
      render: (val) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
          <Shield size={14} color="#6366f1" /> {val}
        </div>
      )
    },
    { header: 'Description', key: '1' },
    { 
      header: 'Access Level', 
      key: '0',
      render: (val) => {
        const level = val === 'Admin' || val === 'CXO' ? 'High' : 'Medium';
        return <Badge type={level.toLowerCase()}>{level}</Badge>
      }
    },
    { 
      header: 'Security', 
      key: '0',
      render: () => (
        <div style={{ display: 'flex', gap: '4px' }}>
          <Lock size={12} color="#10b981" />
          <Key size={12} color="#10b981" />
        </div>
      )
    }
  ];

  return (
    <div className="roles-page">
      <div className="page-header" style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0 }}>RBAC Management</h1>
          <p className="card-subtitle">Define and manage enterprise access control matrix</p>
        </div>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <UserPlus size={18} /> Add New Role
        </button>
      </div>

      <div className="grid three kpis" style={{ marginBottom: '24px' }}>
        <Card>
          <div style={{ fontSize: '12px', color: '#64748b' }}>Active Users</div>
          <div style={{ fontSize: '24px', fontWeight: 700, marginTop: '4px' }}>42</div>
        </Card>
        <Card>
          <div style={{ fontSize: '12px', color: '#64748b' }}>Custom Roles</div>
          <div style={{ fontSize: '24px', fontWeight: 700, marginTop: '4px' }}>8</div>
        </Card>
        <Card>
          <div style={{ fontSize: '12px', color: '#64748b' }}>Last Policy Audit</div>
          <div style={{ fontSize: '24px', fontWeight: 700, marginTop: '4px' }}>2h ago</div>
        </Card>
      </div>

      <Card title="Role Access Matrix">
        <EnterpriseTable columns={columns} data={users} actions={true} />
      </Card>
      
      <div style={{ marginTop: '24px' }}>
        <Card title="Security Policies">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { title: 'Multi-Factor Authentication', status: 'Enforced', desc: 'Required for all Finance and Admin roles.' },
              { title: 'Session Timeout', status: '15 Minutes', desc: 'Automatic logout after period of inactivity.' },
              { title: 'IP Whitelisting', status: 'Active', desc: 'Access restricted to corporate VPN ranges.' }
            ].map((policy, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #f1f5f9', borderRadius: '12px' }}>
                <div>
                  <h4 style={{ margin: '0 0 4px', fontSize: '14px' }}>{policy.title}</h4>
                  <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>{policy.desc}</p>
                </div>
                <Badge type="low">{policy.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
