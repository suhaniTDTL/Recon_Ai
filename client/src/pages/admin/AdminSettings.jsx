import React from 'react';
import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import { Settings, Shield, Bell, Cpu, Link, Globe, Lock, Save } from 'lucide-react';
import { handleAction } from '../../utils/alert';


import { PermissionGuard } from '../../auth/PermissionGuard';

export default function AdminSettings() {
  const sections = [
    { title: 'General Configuration', icon: Settings, desc: 'Base platform settings and regional parameters' },
    { title: 'AI & Machine Learning', icon: Cpu, desc: 'Thresholds, confidence scoring, and agent settings' },
    { title: 'Security & Access', icon: Shield, desc: 'Password policies, MFA, and session management' },
    { title: 'System Notifications', icon: Bell, desc: 'Email, SMS, and WhatsApp alert triggers' },
    { title: 'Bank Integrations', icon: Link, desc: 'API connectivity for real-time statement feeds' }
  ];

  return (
    <div className="admin-settings">
      <PageHeader 
        title="System Settings" 
        subtitle="Configure platform behavior and integration parameters"
        actions={
          <PermissionGuard action="edit">
            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
              <Save size={18} /> Save Changes
            </button>
          </PermissionGuard>
        }
      />

      <div className="grid two" style={{ gridTemplateColumns: '1fr 2fr', gap: '32px' }}>
        <div className="settings-nav">
          <Card title="Categories">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
              {sections.map((section, idx) => (
                <div 
                  key={section.title} 
                  style={{ 
                    padding: '16px', borderRadius: '16px', cursor: 'pointer',
                    background: idx === 1 ? '#6366f1' : 'transparent',
                    color: idx === 1 ? '#fff' : '#1e293b',
                    border: idx === 1 ? 'none' : '1px solid transparent',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <section.icon size={18} color={idx === 1 ? '#fff' : '#64748b'} />
                    <span style={{ fontWeight: 600, fontSize: '14px' }}>{section.title}</span>
                  </div>
                  {idx === 1 && <p style={{ fontSize: '11px', margin: '4px 0 0 30px', opacity: 0.8 }}>{section.desc}</p>}
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="settings-content">
          <Card title="AI Threshold Configuration" subtitle="Define the logic for autonomous matching and resolution">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '20px' }}>
              {[
                { label: 'Auto-Resolution Confidence', desc: 'Transactions with confidence above this will post automatically.', val: '92%' },
                { label: 'Fuzzy Matching Sensitivity', desc: 'Tolerance level for name and narration variations.', val: 'Medium' },
                { label: 'Duplicate Detection Window', desc: 'Time period to scan for potential duplicate credits.', val: '30 Days' },
                { label: 'Anomaly Sensitivity', desc: 'Strictness of fraud and field collection leakage detection.', val: 'High' }
              ].map(config => (
                <div key={config.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingBottom: '20px', borderBottom: '1px solid #f1f5f9' }}>
                  <div style={{ maxWidth: '70%' }}>
                    <div style={{ fontWeight: 700, marginBottom: '4px' }}>{config.label}</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>{config.desc}</div>
                  </div>
                  <div style={{ padding: '8px 16px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0', fontWeight: 700, fontSize: '14px' }}>
                    {config.val}
                  </div>
                </div>
              ))}

              <div style={{ padding: '20px', background: '#fff7ed', borderRadius: '16px', border: '1px solid #ffedd5' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <Globe size={18} color="#f59e0b" />
                  <span style={{ fontWeight: 700, color: '#9a3412', fontSize: '14px' }}>Expert Configuration</span>
                </div>
                <p style={{ fontSize: '13px', color: '#9a3412', margin: 0 }}>
                  Changing AI thresholds can significantly impact the matching rate. Consult your risk manager before applying these changes globally.
                </p>
              </div>
            </div>
          </Card>

          <div style={{ marginTop: '24px' }}>
            <Card title="External API Keys">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {['Bank Connect Pro', 'AWS Textract OCR', 'SendGrid Gateway'].map(api => (
                  <div key={api} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Lock size={16} color="#64748b" />
                      <span style={{ fontSize: '14px' }}>{api}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <code style={{ background: '#f1f5f9', padding: '4px 8px', borderRadius: '6px', fontSize: '12px' }}>••••••••••••••</code>
                      <button className="btn-secondary" style={{ fontSize: '11px', padding: '4px 8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>View</button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
