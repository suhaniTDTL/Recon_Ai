import React from 'react';
import Card from '../components/Card';
import EnterpriseTable from '../components/tables/EnterpriseTable';
import Badge from '../components/Badge';
import { Shield, Clock, User, Bot, Download, FileText, Search, Filter } from 'lucide-react';

export default function AuditDashboard() {
  const auditLogs = [
    { id: 'LOG-8812', event: 'AI Resolution Posted', user: 'System (AI)', timestamp: '2026-05-15 14:22:01', status: 'Success', impact: 'Ledger Updated' },
    { id: 'LOG-8811', event: 'Manual Exception Override', user: 'Sanjay Gupta', timestamp: '2026-05-15 13:45:12', status: 'Warning', impact: 'Manual Reversal' },
    { id: 'LOG-8810', event: 'Bulk Statement Upload', user: 'Priya Nair', timestamp: '2026-05-15 10:30:44', status: 'Success', impact: '1,420 Txns Added' },
    { id: 'LOG-8809', event: 'Role Matrix Changed', user: 'Admin (System)', timestamp: '2026-05-14 18:22:11', status: 'Critical', impact: 'RBAC Policy Update' },
    { id: 'LOG-8808', event: 'Fraud Alert Dismissed', user: 'Anil Kumar', timestamp: '2026-05-14 16:15:00', status: 'Success', impact: 'Risk Tag Removed' },
  ];

  const columns = [
    { header: 'ID', key: 'id' },
    { header: 'Event Name', key: 'event' },
    { 
      header: 'Performed By', 
      key: 'user',
      render: (val) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {val.includes('System') ? <Bot size={14} color="#6366f1" /> : <User size={14} color="#64748b" />}
          {val}
        </div>
      )
    },
    { header: 'Timestamp', key: 'timestamp' },
    { 
      header: 'Severity', 
      key: 'status',
      render: (val) => <Badge type={val.toLowerCase()}>{val}</Badge>
    },
    { header: 'Impact', key: 'impact' },
  ];

  return (
    <div className="audit-page">
      <div className="page-header" style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0 }}>Audit & Compliance</h1>
          <p className="card-subtitle">Immutable trace of all AI and manual decisions</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-ghost" style={{ border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Download size={18} /> Export Evidence
          </button>
          <button className="btn-primary">Generate RBI Report</button>
        </div>
      </div>

      <div className="grid three kpis" style={{ marginBottom: '24px' }}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', background: '#eef2ff', borderRadius: '12px' }}>
              <Shield size={24} color="#6366f1" />
            </div>
            <div>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Compliance Score</span>
              <div style={{ fontSize: '24px', fontWeight: 700 }}>99.8%</div>
            </div>
          </div>
        </Card>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', background: '#ecfdf5', borderRadius: '12px' }}>
              <Clock size={24} color="#10b981" />
            </div>
            <div>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Audit Log Retention</span>
              <div style={{ fontSize: '24px', fontWeight: 700 }}>7 Years</div>
            </div>
          </div>
        </Card>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', background: '#fff7ed', borderRadius: '12px' }}>
              <FileText size={24} color="#f59e0b" />
            </div>
            <div>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Open Findings</span>
              <div style={{ fontSize: '24px', fontWeight: 700 }}>0</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid two" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <Card title="Activity Trail" subtitle="Complete history of system interactions">
          <EnterpriseTable columns={columns} data={auditLogs} />
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card title="AI Decision Trace" subtitle="Transparency & Explainability">
            <div className="trace-timeline" style={{ paddingLeft: '10px' }}>
              {[
                { time: '14:22:01', title: 'Data Normalized', desc: 'Narrations cleaned using FuzzyMatch engine.' },
                { time: '14:22:05', title: 'Pattern Match', desc: 'Identified 98% match with LN-24001822.' },
                { time: '14:22:10', title: 'Ledger Post', desc: 'Auto-posted to Treasury Oracle GL.' },
              ].map((step, i) => (
                <div key={i} style={{ position: 'relative', paddingLeft: '24px', paddingBottom: '20px', borderLeft: i === 2 ? 'none' : '2px solid #e2e8f0' }}>
                  <div style={{ position: 'absolute', left: '-7px', top: '0', width: '12px', height: '12px', borderRadius: '50%', background: '#6366f1', border: '2px solid white' }}></div>
                  <span style={{ fontSize: '11px', color: '#94a3b8' }}>{step.time}</span>
                  <h4 style={{ margin: '2px 0', fontSize: '14px' }}>{step.title}</h4>
                  <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>{step.desc}</p>
                </div>
              ))}
            </div>
            <button className="btn-ghost" style={{ width: '100%', marginTop: '10px', fontSize: '12px' }}>Download Full Traceability JSON</button>
          </Card>

          <Card title="Compliance Checklist">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                'DPDP Act Compliance',
                'RBI Security Guidelines',
                'ISO 27001 Certification',
                'Immutable Logging Active'
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}>
                  <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#ecfdf5', color: '#10b981', display: 'grid', placeItems: 'center' }}>
                    <Shield size={10} />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
