import React from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import Card from '../../components/Card';
import { 
  ShieldCheck, Bot, Clock, AlertTriangle, Activity, 
  Database, UserCheck, ShieldAlert, Zap, Search, Filter, Download
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  CartesianGrid, PieChart, Pie, Cell, BarChart, Bar 
} from 'recharts';

const auditTrend = [
  { day: 'Mon', logs: 420, risk: 12 },
  { day: 'Tue', logs: 580, risk: 45 },
  { day: 'Wed', logs: 940, risk: 18 },
  { day: 'Thu', logs: 720, risk: 85 },
  { day: 'Fri', logs: 1200, risk: 22 },
  { day: 'Sat', logs: 840, risk: 14 }
];

const complianceData = [
  { name: 'Healthy', value: 85, color: '#10b981' },
  { name: 'Warning', value: 10, color: '#f59e0b' },
  { name: 'Critical', value: 5, color: '#ef4444' }
];

export default function AuditDashboard() {
  return (
    <div className="audit-dashboard">
      <PageHeader 
        title="Audit Intelligence" 
        subtitle="Comprehensive platform for banking compliance, risk, and AI traceability"
        actions={
          <button className="btn-secondary">
            <Download size={18} /> Export Compliance Report
          </button>
        }
      />

      <div className="grid kpis" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <KPIWidget label="Compliance Score" value="96.4%" trend="+1.2%" icon={ShieldCheck} color="#10b981" />
        <KPIWidget label="AI Decisions Logged" value="842k" trend="+12k" icon={Bot} color="#6366f1" />
        <KPIWidget label="SLA Violations" value="14" trend="-2" icon={Clock} color="#f59e0b" />
        <KPIWidget label="Suspicious TX" value="82" trend="+5" icon={ShieldAlert} color="#ef4444" />
        <KPIWidget label="Failed Validations" value="156" trend="-18" icon={Zap} color="#8b5cf6" />
        <KPIWidget label="Manual Overrides" value="24" trend="Stable" icon={UserCheck} color="#1e293b" />
        <KPIWidget label="Audit Escalations" value="8" trend="+1" icon={AlertTriangle} color="#f97316" />
        <KPIWidget label="Data Integrity" value="100%" trend="0" icon={Database} color="#06b6d4" />
      </div>

      <div className="grid two" style={{ marginTop: '32px', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
        <Card title="Audit Activity Trend" subtitle="Volume of logs vs. Risk events over time">
          <div style={{ width: '100%', height: 300, marginTop: '20px' }}>
            <ResponsiveContainer>
              <AreaChart data={auditTrend}>
                <defs>
                  <linearGradient id="colorLogs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="logs" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorLogs)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Compliance Health" subtitle="Current distribution of regulation status">
          <div style={{ width: '100%', height: 300, display: 'flex', alignItems: 'center' }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={complianceData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {complianceData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ paddingLeft: '20px' }}>
              {complianceData.map(item => (
                <div key={item.name} style={{ marginBottom: '12px' }}>
                  <div style={{ fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }} />
                    {item.name}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '18px' }}>{item.value}%</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid three" style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
        <Card title="Fraud Anomaly Trend">
          <div style={{ height: 180, marginTop: '10px' }}>
            <ResponsiveContainer>
              <BarChart data={auditTrend}>
                <Bar dataKey="risk" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card title="AI Confidence Trend">
          <div style={{ height: 180, marginTop: '10px' }}>
            <ResponsiveContainer>
              <AreaChart data={auditTrend}>
                <Area type="monotone" dataKey="logs" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card title="Risk Severity Distribution">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '10px' }}>
            {[
              { label: 'Critical', val: '4%', color: '#ef4444' },
              { label: 'Medium', val: '12%', color: '#f59e0b' },
              { label: 'Low', val: '84%', color: '#10b981' }
            ].map(item => (
              <div key={item.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                  <span>{item.label}</span>
                  <span style={{ fontWeight: 700 }}>{item.val}</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: '#f1f5f9', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: item.val, height: '100%', background: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
