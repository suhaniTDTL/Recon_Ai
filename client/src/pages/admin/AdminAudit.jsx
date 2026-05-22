import React from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import { auditLogs } from '../../data/mockData';
import { ShieldCheck, History, UserCheck, AlertTriangle, Download, Search, Filter } from 'lucide-react';
import { handleAction } from '../../utils/alert';


export default function AdminAudit() {
  const columns = [
    { header: 'Event ID', key: id => id.id }, // Correctly handle object structure
    { header: 'Event', key: 'event' },
    { header: 'User/System', key: 'user' },
    { header: 'Timestamp', key: 'timestamp' },
    { 
      header: 'Action Taken', 
      key: 'action',
      render: (val) => <span style={{ color: '#1e293b', fontWeight: 500 }}>{val}</span>
    },
    { header: 'IP Address', key: 'ip' },
    { 
      header: 'Status', 
      key: 'status',
      render: (val) => <Badge type={val === 'Critical' ? 'critical' : val === 'Warning' ? 'medium' : 'success'}>{val}</Badge>
    },
    { header: 'AI Ref', key: 'aiRef' },
  ];

  return (
    <div className="admin-audit">
      <PageHeader 
        title="Audit Dashboard" 
        subtitle="Immutable ledger of all system actions and AI decisions"
        actions={
          <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
            <Download size={18} /> Download Audit Report
          </button>
        }
      />

      <div className="grid kpis">
        <KPIWidget label="Audit Events" value="1.2M+" trend="+4.5k" icon={History} color="#6366f1" />
        <KPIWidget label="AI Decisions" value="842k" trend="+12k" icon={ShieldCheck} color="#10b981" />
        <KPIWidget label="User Activity" value="482" trend="+12" icon={UserCheck} color="#8b5cf6" />
        <KPIWidget label="Alerts" value="14" trend="-2" icon={AlertTriangle} color="#ef4444" />
      </div>

      <div style={{ marginTop: '32px' }}>
        <Card title="Compliance Health">
          <div style={{ display: 'flex', gap: '40px', padding: '10px 0' }}>
            {[
              { label: 'RBI Compliance', val: '100%', color: '#10b981' },
              { label: 'DPDP Readiness', val: '98%', color: '#10b981' },
              { label: 'Data Retention', val: '7 Years', color: '#6366f1' },
              { label: 'Last Security Audit', val: '3 days ago', color: '#64748b' }
            ].map(item => (
              <div key={item.label}>
                <p className="card-subtitle" style={{ fontSize: '11px', textTransform: 'uppercase', marginBottom: '4px' }}>{item.label}</p>
                <div style={{ fontSize: '20px', fontWeight: 800, color: item.color }}>{item.val}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div style={{ marginTop: '32px' }}>
        <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
          <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
            <Search size={18} />
            <input type="text" placeholder="Filter by event, user, or IP..." />
          </div>
          <button className="btn-icon" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Filter size={18} /></button>
        </div>
        <EnterpriseTable 
          columns={columns} 
          data={auditLogs} 
          title="Security & System Logs"
        />
      </div>
    </div>
  );
}
