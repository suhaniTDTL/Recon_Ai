import React, { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import { exceptions } from '../../data/mockData';
import { AlertTriangle, Clock, ShieldAlert, Bot, Search, Filter, MoreVertical, Zap } from 'lucide-react';
import { handleAction } from '../../utils/alert';


import { PermissionGuard } from '../../auth/PermissionGuard';

export default function AdminExceptions() {
  const [selected, setSelected] = useState(null);

  const columns = [
    { header: 'ID', key: 'id' },
    { header: 'Customer', key: 'customer' },
    { 
      header: 'Type', 
      key: 'type',
      render: (val) => <span style={{ fontWeight: 600 }}>{val}</span>
    },
    { header: 'Amount', key: 'amount' },
    { 
      header: 'Severity', 
      key: 'severity',
      render: (val) => <Badge type={val.toLowerCase()}>{val}</Badge>
    },
    { 
      header: 'Confidence', 
      key: 'confidence',
      render: (val) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '40px', height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${val}%`, height: '100%', background: val > 90 ? '#10b981' : val > 75 ? '#f59e0b' : '#ef4444' }} />
          </div>
          <span style={{ fontSize: '12px', fontWeight: 700 }}>{val}%</span>
        </div>
      )
    },
    { header: 'SLA', key: 'sla' },
    { 
      header: 'Status', 
      key: 'status',
      render: (val) => <Badge type={val === 'AI Suggested' ? 'success' : 'medium'}>{val}</Badge>
    },
    { 
      header: 'Actions', 
      key: 'id',
      render: (id) => (
        <PermissionGuard action="edit">
          <button className="btn-icon" onClick={(e) => { e.stopPropagation(); setSelected(id); }}><MoreVertical size={16} /></button>
        </PermissionGuard>
      )
    }
  ];

  return (
    <div className="admin-exceptions">
      <PageHeader 
        title="Exception Queue" 
        subtitle="Manage and resolve unmatched bank transactions"
        actions={
          <PermissionGuard action="process">
            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
              <Zap size={18} /> Bulk AI Resolve
            </button>
          </PermissionGuard>
        }
      />

      <div className="grid kpis">
        <KPIWidget label="Critical" value="12" trend="+2" icon={ShieldAlert} color="#ef4444" />
        <KPIWidget label="Pending Review" value="84" trend="-5" icon={Clock} color="#f59e0b" />
        <KPIWidget label="AI Suggested" value="156" trend="+18" icon={Bot} color="#6366f1" />
        <KPIWidget label="Resolution Rate" value="94.2%" trend="+2.1%" icon={Zap} color="#10b981" />
      </div>

      <div className="grid two" style={{ marginTop: '32px', gridTemplateColumns: '2fr 1fr' }}>
        <div className="main-table">
          <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
            <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
              <Search size={18} />
              <input type="text" placeholder="Search customer, loan ID, amount..." />
            </div>
            <button className="btn-icon" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Filter size={18} /></button>
          </div>
          <EnterpriseTable 
            columns={columns} 
            data={exceptions} 
          />
        </div>

        <div className="ai-insights">
          <Card title="AI Resolution Engine" subtitle="Real-time matching insights">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '10px' }}>
              <div style={{ padding: '16px', background: '#eef2ff', borderRadius: '16px', border: '1px solid #e0e7ff' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <Bot size={20} color="#6366f1" />
                  <h4 style={{ margin: 0, fontSize: '14px' }}>Top Prediction</h4>
                </div>
                <p style={{ fontSize: '13px', color: '#4338ca', margin: '0 0 12px' }}>
                  84% of NEFT exceptions can be auto-resolved with narration mapping.
                </p>
                <button className="btn-primary" style={{ width: '100%', fontSize: '12px', padding: '8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>Review All</button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h5 style={{ margin: 0, fontSize: '12px', textTransform: 'uppercase', color: '#64748b' }}>Queue Health</h5>
                {[
                  { label: 'SLA Compliance', val: '98.2%', color: '#10b981' },
                  { label: 'Avg. Response', val: '4.2h', color: '#6366f1' },
                  { label: 'Escalation Rate', val: '2.1%', color: '#ef4444' }
                ].map(stat => (
                  <div key={stat.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                    <span style={{ color: '#64748b' }}>{stat.label}</span>
                    <span style={{ fontWeight: 700, color: stat.color }}>{stat.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
