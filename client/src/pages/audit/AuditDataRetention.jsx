import React from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import { Database, History, FileCheck, Trash2, Clock, Search, Filter } from 'lucide-react';

export default function AuditDataRetention() {
  const policies = [
    { type: 'Audit Logs', period: '7 Years', status: 'Active', storage: 'S3 Cold', lastPurge: '2026-01-01' },
    { type: 'Bank Statements', period: '5 Years', status: 'Active', storage: 'S3 Standard', lastPurge: '2026-04-01' },
    { type: 'AI Decision Trace', period: '3 Years', status: 'Active', storage: 'S3 Glacier', lastPurge: '2026-03-15' },
    { type: 'User Sessions', period: '90 Days', status: 'Auto-Purge', storage: 'Database', lastPurge: 'Yesterday' },
  ];

  return (
    <div className="audit-retention">
      <PageHeader 
        title="Data Retention" 
        subtitle="Manage storage governance and immutable record retention policies"
      />

      <div className="grid kpis">
        <KPIWidget label="Retention Health" value="100%" trend="Stable" icon={FileCheck} color="#10b981" />
        <KPIWidget label="Expiring Records" value="482" trend="+12" icon={Clock} color="#f59e0b" />
        <KPIWidget label="Archived Files" value="1.2 TB" trend="+40 GB" icon={Database} color="#6366f1" />
        <KPIWidget label="Last Auto-Purge" value="24h ago" trend="Success" icon={Trash2} color="#8b5cf6" />
      </div>

      <div className="grid two" style={{ marginTop: '32px', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <Card title="Active Retention Policies" subtitle="Regulatory storage requirements per data type">
          <div style={{ marginTop: '20px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #f1f5f9', textAlign: 'left' }}>
                  <th style={{ padding: '16px', fontSize: '12px', color: '#64748b' }}>Data Type</th>
                  <th style={{ padding: '16px', fontSize: '12px', color: '#64748b' }}>Retention</th>
                  <th style={{ padding: '16px', fontSize: '12px', color: '#64748b' }}>Storage Tier</th>
                  <th style={{ padding: '16px', fontSize: '12px', color: '#64748b' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {policies.map(p => (
                  <tr key={p.type} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '16px', fontWeight: 600 }}>{p.type}</td>
                    <td style={{ padding: '16px' }}>{p.period}</td>
                    <td style={{ padding: '16px', fontSize: '12px' }}>{p.storage}</td>
                    <td style={{ padding: '16px' }}><Badge type={p.status === 'Active' ? 'success' : 'medium'}>{p.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Storage Governance">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '10px' }}>
            <div style={{ padding: '20px', background: '#eef2ff', borderRadius: '16px', textAlign: 'center' }}>
              <div style={{ fontSize: '12px', color: '#6366f1', marginBottom: '4px' }}>Total Archived Volume</div>
              <div style={{ fontSize: '32px', fontWeight: 800, color: '#1e293b' }}>1,242 GB</div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h5 style={{ margin: 0, fontSize: '13px' }}>Regulatory Expiry Alerts</h5>
              {[
                { label: 'Q1-2019 Logs', date: 'In 12 days', status: 'Purge Ready' },
                { label: 'FY20-Recon Statements', date: 'In 45 days', status: 'Archiving' }
              ].map(alert => (
                <div key={alert.label} style={{ padding: '12px', border: '1px solid #f1f5f9', borderRadius: '12px' }}>
                  <div style={{ fontWeight: 700, fontSize: '13px' }}>{alert.label}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginTop: '4px' }}>
                    <span style={{ color: '#ef4444' }}>{alert.date}</span>
                    <span style={{ color: '#64748b' }}>{alert.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
