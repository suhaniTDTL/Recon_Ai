import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import RuleBuilder from '../../components/RuleBuilder';
import Badge from '../../components/Badge';
import { ChevronLeft, Zap, History, BarChart3, Bot, AlertTriangle, Save, Play, Power } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { handleAction } from '../../utils/alert';


import { PermissionGuard } from '../../auth/PermissionGuard';

const perfData = [
  { time: '09:00', triggers: 120, success: 118 },
  { time: '10:00', triggers: 450, success: 445 },
  { time: '11:00', triggers: 320, success: 310 },
  { time: '12:00', triggers: 840, success: 830 },
  { time: '13:00', triggers: 210, success: 205 },
];

export default function AdminRuleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="admin-rule-detail">
      <PageHeader 
        title={`Rule: ${id}`} 
        subtitle="Configure logic and monitor performance for this reconciliation rule"
        actions={
          <>
            <button className="btn-secondary" onClick={() => navigate('/app/rule-engine')}><ChevronLeft size={18} /> Back</button>
            <PermissionGuard action="edit">
              <button className="btn-secondary" style={{ color: '#ef4444' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}><Power size={18} /> Disable</button>
              <button className="btn-primary" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Save size={18} /> Save Changes</button>
            </PermissionGuard>
          </>
        }
      />

      <div className="grid two" style={{ gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div className="left-col" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card title="Visual Rule Builder" subtitle="Define IF-THEN logic for this automated workflow">
            <RuleBuilder />
          </Card>

          <Card title="Execution Logs" subtitle="Last 50 triggers of this rule">
            <div style={{ padding: '10px 0' }}>
              {[
                { id: 'TX-9921', time: '2m ago', status: 'Success', result: 'Auto-Matched' },
                { id: 'TX-9918', time: '15m ago', status: 'Success', result: 'Alert Sent' },
                { id: 'TX-9902', time: '1h ago', status: 'Failed', result: 'Manual Review' },
              ].map(log => (
                <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div style={{ fontWeight: 700 }}>{log.id}</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>{log.time}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>{log.result}</div>
                    <Badge type={log.status === 'Success' ? 'success' : 'critical'}>{log.status}</Badge>
                  </div>
                </div>
              ))}
              <button className="btn-secondary" style={{ width: '100%', marginTop: '16px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>View Full Logs</button>
            </div>
          </Card>
        </div>

        <div className="right-col" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card title="Performance Analytics">
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <LineChart data={perfData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="time" hide />
                  <YAxis hide />
                  <Tooltip />
                  <Line type="monotone" dataKey="triggers" stroke="#6366f1" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="success" stroke="#10b981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '16px' }}>
              <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '12px' }}>
                <div style={{ fontSize: '11px', color: '#64748b' }}>Success Rate</div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#10b981' }}>99.2%</div>
              </div>
              <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '12px' }}>
                <div style={{ fontSize: '11px', color: '#64748b' }}>Avg. TAT</div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#6366f1' }}>0.4s</div>
              </div>
            </div>
          </Card>

          <Card title="AI Recommendation" subtitle="Model suggestions for rule optimization">
            <div style={{ padding: '16px', background: '#eef2ff', borderRadius: '16px', border: '1px solid #e0e7ff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <Bot size={20} color="#6366f1" />
                <h4 style={{ margin: 0, fontSize: '14px' }}>Optimization Alert</h4>
              </div>
              <p style={{ fontSize: '13px', color: '#4338ca', margin: '0 0 12px', lineHeight: '1.5' }}>
                Lowering the confidence threshold from 95% to 92% could increase auto-resolution by 14% without affecting accuracy.
              </p>
              <button className="btn-primary" style={{ width: '100%', fontSize: '12px', padding: '8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>Apply Suggestion</button>
            </div>
          </Card>

          <Card title="Version History">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { v: 'v2.1', date: 'May 12, 2026', user: 'Admin' },
                { v: 'v2.0', date: 'April 20, 2026', user: 'Admin' },
                { v: 'v1.0', date: 'Jan 05, 2026', user: 'System' },
              ].map(ver => (
                <div key={ver.v} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                  <span style={{ fontWeight: 700 }}>{ver.v}</span>
                  <span style={{ color: '#64748b' }}>{ver.date}</span>
                  <button className="btn-icon" style={{ padding: '4px' }} title="Rollback" onClick={(e) => { e.stopPropagation(); handleAction(); }}><History size={14} /></button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
