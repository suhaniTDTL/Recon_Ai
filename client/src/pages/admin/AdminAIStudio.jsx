import React from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import Card from '../../components/Card';
import { aiAgentsData } from '../../data/mockData';
import { Cpu, Zap, Activity, ShieldCheck, Play, Settings2, BarChart3, Bot } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { handleAction } from '../../utils/alert';


const learningData = [
  { day: '01', acc: 88 }, { day: '02', acc: 89 }, { day: '03', acc: 89.5 },
  { day: '04', acc: 91 }, { day: '05', acc: 90.5 }, { day: '06', acc: 92 },
  { day: '07', acc: 94 }, { day: '08', acc: 93.5 }, { day: '09', acc: 95 },
  { day: '10', acc: 96 },
];

export default function AdminAIStudio() {
  return (
    <div className="admin-ai-studio">
      <PageHeader 
        title="AI Studio" 
        subtitle="Monitor and tune autonomous reconciliation agents"
        actions={
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
            <Settings2 size={18} /> Model Configuration
          </button>
        }
      />

      <div className="grid kpis">
        <KPIWidget label="Global Accuracy" value="96.2%" trend="+2.4%" icon={Zap} color="#10b981" />
        <KPIWidget label="AI Throughput" value="14.2k/hr" trend="+1.1k" icon={Activity} color="#6366f1" />
        <KPIWidget label="Self-Correction" value="42%" trend="+5%" icon={ShieldCheck} color="#8b5cf6" />
        <KPIWidget label="Active Agents" value="6" trend="Stable" icon={Cpu} color="#1e293b" />
      </div>

      <div className="grid two" style={{ marginTop: '32px', gridTemplateColumns: '1.5fr 1fr' }}>
        <Card title="Agent Ecosystem" subtitle="Status and performance of specialized models">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '10px' }}>
            {aiAgentsData.map(agent => (
              <div key={agent.name} style={{ padding: '20px', background: '#f8fafc', borderRadius: '20px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{ width: '40px', height: '40px', background: '#fff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
                    <agent.icon size={20} color="#6366f1" />
                  </div>
                  <div style={{ padding: '4px 10px', background: '#ecfdf5', color: '#10b981', borderRadius: '20px', fontSize: '10px', fontWeight: 800 }}>ACTIVE</div>
                </div>
                <h4 style={{ margin: '0 0 4px', fontSize: '15px' }}>{agent.name}</h4>
                <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '16px', lineHeight: '1.5', height: '36px', overflow: 'hidden' }}>{agent.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>Accuracy</span>
                  <span style={{ fontWeight: 700, color: '#102044' }}>{agent.accuracy}%</span>
                </div>
                <div style={{ width: '100%', height: '4px', background: '#e2e8f0', borderRadius: '2px', marginTop: '6px' }}>
                  <div style={{ width: `${agent.accuracy}%`, height: '100%', background: '#6366f1' }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card title="Learning Curve" subtitle="Accuracy improvement over last 10 days">
            <div style={{ width: '100%', height: 220, marginTop: '10px' }}>
              <ResponsiveContainer>
                <AreaChart data={learningData}>
                  <defs>
                    <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" hide />
                  <YAxis hide domain={[85, 100]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="acc" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorAcc)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Model Health">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { label: 'Latency', val: '120ms', status: 'Optimal' },
                { label: 'CPU Usage', val: '42%', status: 'Normal' },
                { label: 'Memory', val: '8.4 GB', status: 'Healthy' }
              ].map(stat => (
                <div key={stat.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', color: '#64748b' }}>{stat.label}</span>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700 }}>{stat.val}</div>
                    <div style={{ fontSize: '10px', color: '#10b981', fontWeight: 800 }}>{stat.status}</div>
                  </div>
                </div>
              ))}
              <button className="btn-secondary" style={{ width: '100%', marginTop: '10px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
                <Play size={16} /> Run Diagnostics
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
