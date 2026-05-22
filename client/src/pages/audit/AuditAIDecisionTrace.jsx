import React from 'react';
import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import KPIWidget from '../../components/KPIWidget';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Badge from '../../components/Badge';
import { Bot, Zap, History, Shield, Search, Filter, Eye, MoreVertical } from 'lucide-react';

export default function AuditAIDecisionTrace() {
  const decisions = [
    { id: 'AI-881', txId: 'TX-10029', confidence: 98.4, rule: 'Exact Match', result: 'Auto-Matched', override: 'No', time: '2026-05-15 14:22' },
    { id: 'AI-882', txId: 'TX-10035', confidence: 74.2, rule: 'Fuzzy Narration', result: 'Suggested', override: 'Yes', time: '2026-05-15 14:15' },
    { id: 'AI-883', txId: 'TX-10042', confidence: 92.1, rule: 'Ref ID Pattern', result: 'Auto-Matched', override: 'No', time: '2026-05-15 13:50' },
    { id: 'AI-884', txId: 'TX-10051', confidence: 88.7, rule: 'Amount variance', result: 'Flagged Exception', override: 'No', time: '2026-05-15 13:30' },
  ];

  const columns = [
    { header: 'Decision ID', key: 'id' },
    { header: 'TX ID', key: 'txId' },
    { 
      header: 'Confidence', 
      key: 'confidence',
      render: (val) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '40px', height: '6px', background: '#f1f5f9', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${val}%`, height: '100%', background: val > 90 ? '#10b981' : '#f59e0b' }} />
          </div>
          <span style={{ fontSize: '12px', fontWeight: 700 }}>{val}%</span>
        </div>
      )
    },
    { header: 'Rule Applied', key: 'rule' },
    { 
      header: 'Decision Result', 
      key: 'result',
      render: (val) => <Badge type={val.includes('Auto') ? 'success' : val.includes('Flagged') ? 'critical' : 'medium'}>{val}</Badge>
    },
    { header: 'Human Override', key: 'override' },
    { header: 'Timestamp', key: 'time' },
    { header: 'Action', key: 'id', render: () => <button className="btn-icon"><Eye size={16} /></button> }
  ];

  return (
    <div className="audit-ai-trace">
      <PageHeader 
        title="AI Decision Trace" 
        subtitle="Explainable AI logs and logic transparency for automated reconciliation"
      />

      <div className="grid kpis">
        <KPIWidget label="AI Decisions" value="842k" trend="+12k" icon={Bot} color="#6366f1" />
        <KPIWidget label="Confidence Avg" value="92.4%" trend="+0.5%" icon={Zap} color="#10b981" />
        <KPIWidget label="Auto-Matched" value="84%" trend="+2%" icon={Shield} color="#8b5cf6" />
        <KPIWidget label="Override Rate" value="2.1%" trend="-0.2%" icon={History} color="#f59e0b" />
      </div>

      <div className="grid two" style={{ marginTop: '32px', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div>
          <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
            <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
              <Search size={18} />
              <input type="text" placeholder="Trace by TX ID or Decision ID..." />
            </div>
            <button className="btn-icon"><Filter size={18} /></button>
          </div>
          <EnterpriseTable columns={columns} data={decisions} title="Decision Explainability Log" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card title="Explain AI Logic" subtitle="Evidence for Decision ID: AI-881">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '10px' }}>
              <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '16px', borderLeft: '4px solid #10b981' }}>
                <h5 style={{ margin: '0 0 8px', fontSize: '13px' }}>Matching Evidence</h5>
                <p style={{ fontSize: '12px', color: '#64748b', margin: 0, lineHeight: '1.6' }}>
                  Transaction "UTR-99212" from Bank Feed exactly matched LMS entry "LN-240018". 
                  Confidence: 99.9%. Rule "Exact Ref ID" triggered successfully.
                </p>
              </div>
              
              <div className="logic-timeline" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h5 style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>Decision Pipeline</h5>
                {[
                  { step: 'Data Normalization', status: 'Success' },
                  { step: 'Reference Extraction', status: 'Success' },
                  { step: 'Rule Selection', status: 'Exact Match' },
                  { step: 'Resolution Posting', status: 'Success' }
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                    <span>{item.step}</span>
                    <span style={{ fontWeight: 700, color: '#10b981' }}>{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card title="Risk Analysis">
            <div style={{ textAlign: 'center', padding: '10px 0' }}>
              <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '8px' }}>Average Anomaly Detection Confidence</div>
              <div style={{ fontSize: '32px', fontWeight: 800, color: '#6366f1' }}>88.2%</div>
              <p className="card-subtitle" style={{ fontSize: '11px', marginTop: '4px' }}>Based on 1.2M historical patterns</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
