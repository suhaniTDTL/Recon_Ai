import React from 'react';
import { Plus, Trash2, ArrowRight } from 'lucide-react';
import { handleAction } from '../utils/alert';


export default function RuleBuilder() {
  return (
    <div className="rule-builder" style={{ padding: '20px', background: '#f8fafc', borderRadius: '20px', border: '1px solid #e2e8f0' }}>
      <div className="builder-section">
        <h4 style={{ margin: '0 0 16px', fontSize: '14px', color: '#64748b', textTransform: 'uppercase' }}>Conditions (IF)</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <select className="form-select" style={{ flex: 1, padding: '10px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <option>Transaction Amount</option>
              <option>Customer Type</option>
              <option>Channel</option>
            </select>
            <select className="form-select" style={{ width: '100px', padding: '10px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <option>&gt;</option>
              <option>&lt;</option>
              <option>==</option>
            </select>
            <input type="text" className="form-input" placeholder="5,00,000" style={{ flex: 1, padding: '10px', borderRadius: '10px', border: '1px solid #e2e8f0' }} />
            <button className="btn-icon" style={{ color: '#ef4444' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}><Trash2 size={16} /></button>
          </div>
          <button className="btn-secondary" style={{ width: 'fit-content', fontSize: '12px', padding: '6px 12px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
            <Plus size={14} /> Add AND Condition
          </button>
        </div>
      </div>

      <div style={{ margin: '24px 0', display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '2px', height: '30px', background: '#e2e8f0', position: 'relative' }}>
          <div style={{ position: 'absolute', bottom: '-8px', left: '-4px' }}><ArrowRight size={16} color="#64748b" style={{ transform: 'rotate(90deg)' }} /></div>
        </div>
      </div>

      <div className="builder-section">
        <h4 style={{ margin: '0 0 16px', fontSize: '14px', color: '#64748b', textTransform: 'uppercase' }}>Actions (THEN)</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', background: '#fff', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '14px' }}>Move to Exception Queue</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Priority: Critical</div>
            </div>
            <button className="btn-icon" style={{ color: '#ef4444' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}><Trash2 size={16} /></button>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', background: '#fff', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '14px' }}>Send Fraud Alert</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>To: Security Team via WhatsApp</div>
            </div>
            <button className="btn-icon" style={{ color: '#ef4444' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}><Trash2 size={16} /></button>
          </div>
          <button className="btn-secondary" style={{ width: 'fit-content', fontSize: '12px', padding: '6px 12px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
            <Plus size={14} /> Add Action
          </button>
        </div>
      </div>
    </div>
  );
}
