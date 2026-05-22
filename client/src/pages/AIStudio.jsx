import React from 'react';
import Card from '../components/Card';
import { Bot, Cpu, Zap, Settings, Play, Database, Shield } from 'lucide-react';
import { agents } from '../data/mockData';

export default function AIStudio() {
  return (
    <div className="ai-studio-page">
      <div className="page-header" style={{ marginBottom: '32px' }}>
        <h1 style={{ margin: 0 }}>Agentic AI Studio</h1>
        <p className="card-subtitle">Configure and monitor autonomous reconciliation agents</p>
      </div>

      <div className="grid three">
        {agents.map((agent, i) => (
          <Card key={i} title={agent[0]} animate={true}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p style={{ fontSize: '13px', color: '#64748b', minHeight: '60px', margin: 0 }}>{agent[1]}</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '12px', fontWeight: 600, color: '#10b981' }}>
                  <Zap size={14} style={{ marginRight: '4px' }} /> Active
                </div>
                <div style={{ fontSize: '12px', color: '#94a3b8' }}>Confidence: {agent[2]}%</div>
              </div>

              <div className="meter"><i style={{ width: `${agent[2]}%` }}></i></div>

              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                <button className="btn-ghost" style={{ flex: 1, border: '1px solid #e2e8f0', fontSize: '12px' }}><Settings size={14} /> Config</button>
                <button className="btn-ghost" style={{ flex: 1, border: '1px solid #e2e8f0', fontSize: '12px' }}><Play size={14} /> Train</button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div style={{ marginTop: '24px' }}>
        <Card title="Global Model Configuration">
          <div className="grid three" style={{ marginTop: '0' }}>
            <div style={{ padding: '20px', border: '1px solid #f1f5f9', borderRadius: '16px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
                <Database size={20} color="#6366f1" />
                <h4 style={{ margin: 0 }}>Vector Engine</h4>
              </div>
              <p style={{ fontSize: '12px', color: '#64748b' }}>Connected to Enterprise Knowledge Graph for semantic matching.</p>
              <Badge type="low">Healthy</Badge>
            </div>
            <div style={{ padding: '20px', border: '1px solid #f1f5f9', borderRadius: '16px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
                <Shield size={20} color="#10b981" />
                <h4 style={{ margin: 0 }}>Guardrails</h4>
              </div>
              <p style={{ fontSize: '12px', color: '#64748b' }}>Ensuring AI decisions adhere to RBI transaction limit policies.</p>
              <Badge type="low">Active</Badge>
            </div>
            <div style={{ padding: '20px', border: '1px solid #f1f5f9', borderRadius: '16px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
                <Cpu size={20} color="#f59e0b" />
                <h4 style={{ margin: 0 }}>LLM Provider</h4>
              </div>
              <p style={{ fontSize: '12px', color: '#64748b' }}>Custom fine-tuned Llama-3-70B for Banking Terminology.</p>
              <Badge type="low">Latency: 240ms</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
