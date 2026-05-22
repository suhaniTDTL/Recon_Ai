import React from 'react';
import KPIWidget from '../../components/KPIWidget';
import Card from '../../components/Card';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area
} from 'recharts';
import { TrendingUp, AlertTriangle, ShieldAlert, CheckCircle2, DollarSign } from 'lucide-react';

const recoveryTrend = [
  { month: 'Jan', recovery: 8200000 },
  { month: 'Feb', recovery: 8500000 },
  { month: 'Mar', recovery: 8900000 },
  { month: 'Apr', recovery: 9400000 },
  { month: 'May', recovery: 9800000 },
];

const fraudExposure = [
  { month: 'Jan', exposure: 210000 },
  { month: 'Feb', exposure: 180000 },
  { month: 'Mar', exposure: 150000 },
  { month: 'Apr', exposure: 90000 },
  { month: 'May', exposure: 45000 },
];

export default function CXODashboard() {
  return (
    <div className="cxo-dashboard">
      <div className="page-header" style={{ marginBottom: '32px' }}>
        <h1 style={{ margin: 0 }}>Executive Intelligence Dashboard</h1>
        <p className="card-subtitle">Platform-wide reconciliation KPIs and risk metrics</p>
      </div>

      <div className="grid kpis" style={{ gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px' }}>
        <KPIWidget label="Total Recovery" value="₹4.5 Cr" trend="+8.5%" icon={DollarSign} color="#10b981" />
        <KPIWidget label="Revenue Leakage" value="₹12.4 L" trend="-15.2%" icon={AlertTriangle} color="#f59e0b" />
        <KPIWidget label="Fraud Exposure" value="₹4.5 L" trend="-42.1%" icon={ShieldAlert} color="#ef4444" />
        <KPIWidget label="Recon Accuracy" value="98.2%" trend="+2.4%" icon={CheckCircle2} color="#6366f1" />
        <KPIWidget label="Collection Efficiency" value="96.5%" trend="+1.1%" icon={TrendingUp} color="#8b5cf6" />
      </div>

      <div className="grid two" style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <Card title="Recovery Trends (YTD)" subtitle="Total settled and matched volume">
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <AreaChart data={recoveryTrend}>
                <defs>
                  <linearGradient id="colorRecovery" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `₹${value/100000}L`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                  formatter={(value) => [`₹${(value/100000).toFixed(1)}L`, 'Recovery']}
                />
                <Area type="monotone" dataKey="recovery" stroke="#10b981" fillOpacity={1} fill="url(#colorRecovery)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        
        <Card title="Fraud Exposure Prevention" subtitle="Financial risk mitigated by AI rules">
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={fraudExposure}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `₹${value/1000}K`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                  formatter={(value) => [`₹${(value/1000).toFixed(1)}K`, 'Exposure']}
                  cursor={{fill: '#f8fafc'}}
                />
                <Bar dataKey="exposure" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid three" style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
        <Card title="Business Performance">
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '42px', fontWeight: 800, color: '#10b981' }}>+24%</div>
            <p className="card-subtitle">YoY Processing Volume</p>
          </div>
        </Card>
        <Card title="Operational Efficiency">
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '42px', fontWeight: 800, color: '#6366f1' }}>-68%</div>
            <p className="card-subtitle">Manual Review Time</p>
          </div>
        </Card>
        <Card title="Compliance Health">
          <div style={{ padding: '20px 0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: 600 }}>SLA Breaches</span>
              <span style={{ color: '#10b981', fontSize: '14px', fontWeight: 700 }}>0 (Target: &lt;5)</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: 600 }}>Audit Exceptions</span>
              <span style={{ color: '#10b981', fontSize: '14px', fontWeight: 700 }}>2 (Target: &lt;10)</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
