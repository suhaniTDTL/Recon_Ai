import React from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import { 
  Landmark, ShieldCheck, AlertCircle, History, 
  Search, Filter, Download, FileCheck, ShieldAlert 
} from 'lucide-react';

export default function AuditCompliance() {
  const complianceEvents = [
    { id: 'CMP-101', event: 'DPDP Access Log Audit', regulation: 'DPDP Act', severity: 'Low', status: 'Healthy', action: 'Annual Review', date: '2026-05-15' },
    { id: 'CMP-102', event: 'RBI Circular 42 Compliance', regulation: 'RBI Guidelines', severity: 'Critical', status: 'Action Required', action: 'Update Reporting', date: '2026-05-14' },
    { id: 'CMP-103', event: 'AML Threshold Review', regulation: 'AML Policy', severity: 'Medium', status: 'Warning', action: 'Verification', date: '2026-05-12' },
    { id: 'CMP-104', event: 'Data Retention Expiry', regulation: 'DPDP/RBI', severity: 'Low', status: 'Healthy', action: 'Auto-Purge', date: '2026-05-10' },
  ];

  const columns = [
    { header: 'Event ID', key: 'id' },
    { header: 'Compliance Event', key: 'event' },
    { header: 'Regulation', key: 'regulation' },
    { 
      header: 'Severity', 
      key: 'severity',
      render: (val) => <Badge type={val.toLowerCase()}>{val}</Badge>
    },
    { 
      header: 'Status', 
      key: 'status',
      render: (val) => <Badge type={val === 'Healthy' ? 'success' : val === 'Warning' ? 'medium' : 'critical'}>{val}</Badge>
    },
    { header: 'Action Required', key: 'action' },
    { header: 'Last Review', key: 'date' },
  ];

  return (
    <div className="audit-compliance">
      <PageHeader 
        title="Compliance Center" 
        subtitle="Manage and monitor regulatory compliance across RBI, DPDP, and internal policies"
        actions={
          <button className="btn-primary">
            <Download size={18} /> Regulation Report
          </button>
        }
      />

      <div className="grid kpis">
        <KPIWidget label="Compliance Health" value="94%" trend="+2%" icon={ShieldCheck} color="#10b981" />
        <KPIWidget label="Policy Violations" value="2" trend="-1" icon={ShieldAlert} color="#ef4444" />
        <KPIWidget label="Expiring Records" value="482" trend="+12" icon={History} color="#f59e0b" />
        <KPIWidget label="Retention Alerts" value="0" trend="Stable" icon={FileCheck} color="#6366f1" />
      </div>

      <div className="grid two" style={{ marginTop: '32px', display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '24px' }}>
        <Card title="Regulation Coverage">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '10px' }}>
            {[
              { label: 'RBI Master Directions', status: 'Compliant', color: '#10b981', coverage: 100 },
              { label: 'DPDP Data Privacy', status: 'Action Required', color: '#ef4444', coverage: 82 },
              { label: 'AML/KYC Norms', status: 'Healthy', color: '#10b981', coverage: 96 },
              { label: 'Internal Security', status: 'Healthy', color: '#10b981', coverage: 98 }
            ].map(item => (
              <div key={item.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 600 }}>{item.label}</span>
                  <span style={{ fontSize: '11px', color: item.color, fontWeight: 800 }}>{item.status.toUpperCase()}</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${item.coverage}%`, height: '100%', background: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div>
          <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
            <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
              <Search size={18} />
              <input type="text" placeholder="Filter by event or regulation..." />
            </div>
            <button className="btn-icon"><Filter size={18} /></button>
          </div>
          <EnterpriseTable columns={columns} data={complianceEvents} title="Regulatory Event Log" />
        </div>
      </div>
    </div>
  );
}
