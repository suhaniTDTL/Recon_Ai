import React, { useState } from 'react';
import Card from '../components/Card';
import EnterpriseTable from '../components/tables/EnterpriseTable';
import Badge from '../components/Badge';
import { exceptions } from '../data/mockData';
import { Bot, Check, X, AlertTriangle, MessageSquare, Clock, Filter, ListFilter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ExceptionQueue() {
  const [selectedException, setSelectedException] = useState(null);

  const columns = [
    { header: 'ID', key: 'id' },
    { 
      header: 'Customer', 
      key: 'customer',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 600 }}>{val}</div>
          <div style={{ fontSize: '11px', color: '#94a3b8' }}>{row.loan}</div>
        </div>
      )
    },
    { header: 'Type', key: 'type' },
    { header: 'Amount', key: 'amount' },
    { 
      header: 'Severity', 
      key: 'severity',
      render: (val) => <Badge type={val.toLowerCase()}>{val}</Badge>
    },
    { 
      header: 'SLA', 
      key: 'sla',
      render: (val) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: val === '1h' ? '#ef4444' : '#64748b' }}>
          <Clock size={12} /> {val}
        </div>
      )
    },
    { 
      header: 'AI Suggestion', 
      key: 'status',
      render: (val) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6366f1', fontWeight: 500 }}>
          <Bot size={14} /> {val}
        </div>
      )
    }
  ];

  return (
    <div className="exceptions-page">
      <div className="page-header" style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ margin: 0 }}>Exception Workbench</h1>
          <p className="card-subtitle">Manage and resolve unmatched collection records</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-ghost" style={{ border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ListFilter size={18} /> Bulk Resolve
          </button>
          <button className="btn-primary">Post All Clean Records</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '24px' }}>
        <div style={{ flex: selectedException ? 2 : 1, transition: 'flex 0.3s' }}>
          <Card>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
              <button className="badge low">All (1,284)</button>
              <button className="badge" style={{ background: '#f8fafc', color: '#64748b' }}>Critical (42)</button>
              <button className="badge" style={{ background: '#f8fafc', color: '#64748b' }}>Unidentified (156)</button>
              <button className="badge" style={{ background: '#f8fafc', color: '#64748b' }}>Amount Mismatch (89)</button>
            </div>
            <EnterpriseTable 
              columns={columns} 
              data={exceptions} 
              actions={true}
              onRowClick={(row) => setSelectedException(row)}
            />
          </Card>
        </div>

        <AnimatePresence>
          {selectedException && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={{ flex: 1 }}
            >
              <Card title="Resolution Panel" subtitle={`Case: ${selectedException.id}`}>
                <div className="ai-recommendation" style={{ background: '#f5f7ff', padding: '20px', borderRadius: '16px', border: '1px solid #e0e7ff', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', color: '#6366f1' }}>
                    <Bot size={20} />
                    <h4 style={{ margin: 0 }}>AI Recommendation</h4>
                  </div>
                  <p style={{ fontSize: '14px', margin: '0 0 16px', color: '#475569', lineHeight: '1.5' }}>
                    The narration <b>"UPI/P2M/VPA-123/AMZ"</b> matches customer <b>"Ramesh Kulkarni"</b> with 91% confidence based on historical reference ID <b>"AMZ-9921"</b>.
                  </p>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button className="btn-primary" style={{ flex: 1, fontSize: '13px' }}>Approve & Post</button>
                    <button className="btn-ghost" style={{ border: '1px solid #cbd5e1', flex: 1, fontSize: '13px' }}>Reject</button>
                  </div>
                </div>

                <div className="exception-details" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <span style={{ fontSize: '12px', color: '#94a3b8' }}>Transaction Evidence</span>
                    <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '10px', marginTop: '4px', fontSize: '13px', fontFamily: 'monospace' }}>
                      2026-05-15 10:42:01 | CREDIT | ₹82,000<br/>
                      REF: AMZ-9921-X99<br/>
                      LOC: MUMBAI_ANDHERI_W
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div style={{ padding: '12px', border: '1px solid #f1f5f9', borderRadius: '10px' }}>
                      <span style={{ fontSize: '11px', color: '#94a3b8' }}>Owner</span>
                      <div style={{ fontSize: '13px', fontWeight: 600 }}>{selectedException.owner}</div>
                    </div>
                    <div style={{ padding: '12px', border: '1px solid #f1f5f9', borderRadius: '10px' }}>
                      <span style={{ fontSize: '11px', color: '#94a3b8' }}>Account Status</span>
                      <div style={{ fontSize: '13px', fontWeight: 600 }}>Active - Overdue</div>
                    </div>
                  </div>

                  <div>
                    <span style={{ fontSize: '12px', color: '#94a3b8' }}>Comments</span>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#e2e8f0', display: 'grid', placeItems: 'center' }}>
                        <MessageSquare size={12} />
                      </div>
                      <div style={{ flex: 1, background: '#f8fafc', padding: '10px', borderRadius: '10px', fontSize: '12px' }}>
                        "Potential field fraud. Cash not deposited by agent since 3 days."
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  className="btn-ghost" 
                  style={{ width: '100%', marginTop: '24px', color: '#ef4444' }}
                  onClick={() => setSelectedException(null)}
                >
                  Close Panel
                </button>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
