import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Badge from '../../components/Badge';
import { rulesList } from '../../data/mockData';
import { Zap, Plus, Search, Filter, Play, MoreVertical, Settings2, BarChart2, Shield } from 'lucide-react';
import { handleAction } from '../../utils/alert';


import { PermissionGuard } from '../../auth/PermissionGuard';

export default function AdminRuleEngine() {

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');

  const columns = [
    { header: 'Rule ID', key: 'id' },
    { 
      header: 'Rule Name', 
      key: 'name',
      render: (val, row) => (
        <div style={{ cursor: 'pointer' }} onClick={() => navigate(`/app/rule-engine/${row.id}`)}>
          <div style={{ fontWeight: 700, color: '#6366f1' }}>{val}</div>
          <div style={{ fontSize: '11px', color: '#64748b' }}>{row.type}</div>
        </div>
      )
    },
    { header: 'Created By', key: 'createdBy' },
    { 
      header: 'Priority', 
      key: 'priority',
      render: (val) => <Badge type={val === 'Critical' ? 'critical' : val === 'High' ? 'medium' : 'low'}>{val}</Badge>
    },
    { 
      header: 'Trigger Count', 
      key: 'triggerCount',
      render: (val) => <span style={{ fontWeight: 600 }}>{val.toLocaleString()}</span>
    },
    { 
      header: 'Success Rate', 
      key: 'successRate',
      render: (val) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '40px', height: '6px', background: '#e2e8f0', borderRadius: '3px' }}>
            <div style={{ width: `${val}%`, height: '100%', background: val > 90 ? '#10b981' : '#f59e0b' }} />
          </div>
          <span style={{ fontSize: '12px', fontWeight: 700 }}>{val}%</span>
        </div>
      )
    },
    { 
      header: 'Status', 
      key: 'status',
      render: (val) => <Badge type={val === 'Active' ? 'success' : 'medium'}>{val}</Badge>
    },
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
    <div className="admin-rule-engine">
      <PageHeader 
        title="Rule Engine" 
        subtitle="Configure autonomous reconciliation logic and validation workflows"
        actions={
          <PermissionGuard action="create">
            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
              <Plus size={18} /> Create New Rule
            </button>
          </PermissionGuard>
        }
      />

      <div className="grid kpis" style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>
        <KPIWidget label="Total Rules" value="24" trend="+2" icon={Settings2} color="#6366f1" />
        <KPIWidget label="Active" value="18" trend="+1" icon={Play} color="#10b981" />
        <KPIWidget label="Failed" value="2" trend="-1" icon={Zap} color="#ef4444" />
        <KPIWidget label="AI Rules" value="8" trend="+3" icon={BarChart2} color="#8b5cf6" />
        <KPIWidget label="Fraud Rules" value="6" trend="0" icon={Shield} color="#f59e0b" />
        <KPIWidget label="Automation" value="92%" trend="+4%" icon={Zap} color="#10b981" />
      </div>

      <div style={{ marginTop: '32px' }}>
        <div className="tab-container" style={{ display: 'flex', gap: '24px', borderBottom: '1px solid #e2e8f0', marginBottom: '24px' }}>
          {['All', 'Active', 'Disabled', 'AI Rules', 'Fraud Rules', 'Validation'].map(tab => (
            <div 
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{ 
                padding: '12px 4px', cursor: 'pointer', fontSize: '14px', fontWeight: 600,
                color: activeTab === tab ? '#6366f1' : '#64748b',
                borderBottom: `2px solid ${activeTab === tab ? '#6366f1' : 'transparent'}`,
                transition: 'all 0.2s'
              }}
            >
              {tab}
            </div>
          ))}
        </div>

        <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
          <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
            <Search size={18} />
            <input type="text" placeholder="Search by rule name, ID, or uploader..." />
          </div>
          <button className="btn-icon" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Filter size={18} /></button>
        </div>
        
        <EnterpriseTable 
          columns={columns} 
          data={rulesList} 
        />
      </div>
    </div>
  );
}
