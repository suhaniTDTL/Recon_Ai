import React from 'react';
import KPIWidget from '../../components/KPIWidget';
import Card from '../../components/Card';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { Landmark, TrendingUp, AlertCircle, RefreshCw, FileText, CheckCircle2, DollarSign } from 'lucide-react';

const reconTrend = [
  { day: 'Mon', recon: 82 },
  { day: 'Tue', recon: 85 },
  { day: 'Wed', recon: 89 },
  { day: 'Thu', recon: 94 },
  { day: 'Fri', recon: 98 },
];

const settlementData = [
  { bank: 'HDFC', success: 98, failed: 2 },
  { bank: 'ICICI', success: 95, failed: 5 },
  { bank: 'SBI', success: 92, failed: 8 },
  { bank: 'Axis', success: 99, failed: 1 }
];

export default function FinanceDashboard() {
  return (
    <div className="finance-dashboard">
      <div className="page-header" style={{ marginBottom: '32px' }}>
        <h1 style={{ margin: 0 }}>Finance Workbench</h1>
        <p className="card-subtitle">Financial reconciliation & settlement management</p>
      </div>

      <div className="grid kpis" style={{ gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px' }}>
        <KPIWidget label="Total Collections" value="₹8.4 Cr" trend="+5.2%" icon={DollarSign} color="#10b981" />
        <KPIWidget label="Reconciled Amount" value="₹8.1 Cr" trend="+6.1%" icon={CheckCircle2} color="#6366f1" />
        <KPIWidget label="Pending Settlements" value="₹30 L" trend="-2.4%" icon={RefreshCw} color="#f59e0b" />
        <KPIWidget label="Recovery %" value="96.4%" trend="+1.2%" icon={TrendingUp} color="#8b5cf6" />
        <KPIWidget label="Failed Settlements" value="₹2.5 L" trend="-8.4%" icon={AlertCircle} color="#ef4444" />
        <KPIWidget label="Ledger Updates" value="1,204" trend="+42" icon={FileText} color="#0ea5e9" />
      </div>

      <div className="grid two" style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <Card title="Bank Reconciliation Trend" subtitle="Daily reconciliation success percentage">
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <AreaChart data={reconTrend}>
                <defs>
                  <linearGradient id="colorRecon" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} domain={[80, 100]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="recon" stroke="#6366f1" fillOpacity={1} fill="url(#colorRecon)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Settlement Success by Bank" subtitle="Matched vs Failed transactions">
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={settlementData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="bank" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="success" stackId="a" fill="#10b981" barSize={24} radius={[0, 0, 0, 0]} />
                <Bar dataKey="failed" stackId="a" fill="#ef4444" barSize={24} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid three" style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
        <Card title="Recovery Analytics">
          <div style={{ padding: '10px 0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: 600 }}>T+1 Recovery</span>
              <span style={{ color: '#10b981', fontSize: '14px', fontWeight: 700 }}>88%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: 600 }}>T+2 Recovery</span>
              <span style={{ color: '#6366f1', fontSize: '14px', fontWeight: 700 }}>9%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: 600 }}>Unrecovered</span>
              <span style={{ color: '#ef4444', fontSize: '14px', fontWeight: 700 }}>3%</span>
            </div>
          </div>
        </Card>
        
        <Card title="Ledger Updates Status">
          <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <div style={{ fontSize: '48px', fontWeight: 800, color: '#10b981' }}>100%</div>
            <p className="card-subtitle" style={{ margin: '8px 0 0 0' }}>All ledgers synced</p>
          </div>
        </Card>
        
        <Card title="Bank-wise Status">
          <div style={{ padding: '10px 0' }}>
            {['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank'].map(api => (
              <div key={api} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Landmark size={14} color="#64748b" /> {api}
                </span>
                <span style={{ color: '#10b981', fontSize: '12px', fontWeight: 700 }}>Reconciled</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
