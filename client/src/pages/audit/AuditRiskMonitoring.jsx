import React from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import Card from '../../components/Card';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Badge from '../../components/Badge';
import { ShieldAlert, Zap, AlertTriangle, Activity, Search, Filter, Lock, UserCheck, Globe, MoreVertical } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const riskData = [
  { region: 'Mumbai', high: 12, medium: 45, low: 240 },
  { region: 'Delhi', high: 8, medium: 32, low: 180 },
  { region: 'Bangalore', high: 15, medium: 28, low: 310 },
  { region: 'Chennai', high: 5, medium: 18, low: 150 },
  { region: 'Pune', high: 7, medium: 24, low: 220 },
];

const securityLogs = [
  { id: 'SEC-881', user: 'admin@reconai.com', ip: '192.168.1.42', device: 'Chrome / Win11', loc: 'Mumbai, IN', result: 'Success', time: '2026-05-15 14:20' },
  { id: 'SEC-882', user: 'ops_rahul', ip: '10.0.4.12', device: 'Edge / MacOS', loc: 'Delhi, IN', result: 'Success', time: '2026-05-15 13:45' },
  { id: 'SEC-883', user: 'unknown_bot', ip: '42.102.3.9', device: 'Python / Linux', loc: 'Pyongyang, KP', result: 'Failed (MFA)', time: '2026-05-15 12:12' },
];

export default function AuditRiskMonitoring() {
  const securityColumns = [
    { header: 'Event ID', key: 'id' },
    { header: 'User Identity', key: 'user' },
    { header: 'IP Address', key: 'ip' },
    { header: 'Location', key: 'loc' },
    { 
      header: 'Login Result', 
      key: 'result',
      render: (val) => <Badge type={val === 'Success' ? 'success' : 'critical'}>{val}</Badge>
    },
    { header: 'Timestamp', key: 'time' },
  ];

  return (
    <div className="audit-risk">
      <PageHeader 
        title="Risk Monitoring & Security" 
        subtitle="Unified dashboard for fraud detection, anomaly alerts, and security audits"
      />

      <div className="grid kpis">
        <KPIWidget label="Global Risk Score" value="Low" trend="Stable" icon={Activity} color="#10b981" />
        <KPIWidget label="Fraud Alerts" value="12" trend="+2" icon={ShieldAlert} color="#ef4444" />
        <KPIWidget label="MFA Compliance" value="100%" trend="Stable" icon={Lock} color="#6366f1" />
        <KPIWidget label="Suspicious TX" value="84" trend="+12" icon={Zap} color="#8b5cf6" />
      </div>

      <div className="grid two" style={{ marginTop: '32px', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
        <Card title="Regional Risk Distribution" subtitle="High vs Medium risk events by branch/region">
          <div style={{ width: '100%', height: 350, marginTop: '20px' }}>
            <ResponsiveContainer>
              <BarChart data={riskData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="region" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="high" fill="#ef4444" stackId="a" radius={[0, 0, 0, 0]} />
                <Bar dataKey="medium" fill="#f59e0b" stackId="a" radius={[0, 0, 0, 0]} />
                <Bar dataKey="low" fill="#10b981" stackId="a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card title="Anomaly Indicators">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '10px' }}>
              {[
                { label: 'Amount Variance', risk: 'High', count: 12 },
                { label: 'Unidentified Credits', risk: 'Medium', count: 45 },
                { label: 'Off-hours Uploads', risk: 'Medium', count: 8 }
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f8fafc', borderRadius: '12px' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '14px' }}>{item.label}</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>Detected {item.count} times</div>
                  </div>
                  <Badge type={item.risk.toLowerCase()}>{item.risk}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Risk Heatmap" subtitle="Active fraud patterns identified by AI">
            <div style={{ padding: '20px', textAlign: 'center', background: '#fff7ed', borderRadius: '16px', border: '1px solid #ffedd5' }}>
              <Zap size={32} color="#f59e0b" style={{ marginBottom: '12px' }} />
              <div style={{ fontWeight: 800, color: '#9a3412' }}>Pattern Match: Velocity Alert</div>
              <p style={{ fontSize: '12px', color: '#9a3412', margin: '4px 0 0' }}>Multiple high-value UPI transfers from same branch in &lt; 10 mins.</p>
            </div>
          </Card>
        </div>
      </div>

      <div style={{ marginTop: '32px' }}>
        <EnterpriseTable 
          columns={securityColumns} 
          data={securityLogs} 
          title="Security Access Audit (Unified)"
        />
      </div>
    </div>
  );
}
