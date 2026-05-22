import React, { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import Card from '../../components/Card';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Badge from '../../components/Badge';
import { 
  FileText, CheckCircle2, XCircle, Copy, AlertTriangle, Clock, 
  Search, Filter, MoreHorizontal, Download, Eye, Bot, Shield 
} from 'lucide-react';

export default function AuditUploadMonitor() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const uploadHistory = [

    { id: 'F-881', file: 'Bank_Statement_May_2026.xlsx', bank: 'HDFC Bank', size: '2.4 MB', branch: 'Mumbai-Main', user: 'ops_rahul', time: '2026-05-15 14:20', valScore: 98, recon: 'Matched', exceptions: 0, risk: 'Low', status: 'Verified' },
    { id: 'F-882', file: 'Bulk_UPI_Logs_H1.csv', bank: 'ICICI Bank', size: '15.8 MB', branch: 'Delhi-NCR', user: 'ops_priya', time: '2026-05-15 13:12', valScore: 74, recon: 'Exceptions', exceptions: 12, risk: 'Medium', status: 'Pending Review' },
    { id: 'F-883', file: 'MT940_Treasury_Feed.txt', bank: 'SBI', size: '420 KB', branch: 'Chennai-Corp', user: 'system_bot', time: '2026-05-15 10:45', valScore: 92, recon: 'Partial', exceptions: 2, risk: 'Low', status: 'Verified' },
    { id: 'F-884', file: 'Statement_Q2_Recon.pdf', bank: 'Axis Bank', size: '8.2 MB', branch: 'Pune-East', user: 'ops_rahul', time: '2026-05-15 09:30', valScore: 42, recon: 'Failed', exceptions: 84, risk: 'High', status: 'AI Rejected' },
  ];

  const columns = [
    { 
      header: 'File Name', 
      key: 'file',
      render: (val, row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '32px', height: '32px', background: '#f1f5f9', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText size={16} color="#64748b" />
          </div>
          <div>
            <div style={{ fontWeight: 600 }}>{val}</div>
            <div style={{ fontSize: '11px', color: '#94a3b8' }}>{row.bank} • {row.size}</div>
          </div>
        </div>
      )
    },
    { header: 'Branch', key: 'branch' },
    { header: 'Uploaded By', key: 'user' },
    { header: 'Time', key: 'time' },
    { 
      header: 'Val. Score', 
      key: 'valScore',
      render: (val) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: 700, fontSize: '12px', color: val > 90 ? '#10b981' : val > 70 ? '#f59e0b' : '#ef4444' }}>{val}%</span>
          <div style={{ width: '40px', height: '4px', background: '#f1f5f9', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ width: `${val}%`, height: '100%', background: val > 90 ? '#10b981' : val > 70 ? '#f59e0b' : '#ef4444' }} />
          </div>
        </div>
      )
    },
    { 
      header: 'Recon Status', 
      key: 'recon',
      render: (val) => <Badge type={val === 'Matched' ? 'success' : val === 'Exceptions' ? 'medium' : 'critical'}>{val}</Badge>
    },
    { 
      header: 'Audit Risk', 
      key: 'risk',
      render: (val) => <Badge type={val.toLowerCase()}>{val}</Badge>
    },
    { 
      header: 'Status', 
      key: 'status',
      render: (val) => <Badge type={val === 'Verified' ? 'success' : val === 'AI Rejected' ? 'critical' : 'medium'}>{val}</Badge>
    },
    { 
      header: 'Actions', 
      key: 'id',
      render: (id, row) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn-icon" onClick={() => setSelectedFile(row)}><Eye size={16} /></button>
          <button className="btn-icon"><Download size={16} /></button>
        </div>
      )
    }
  ];

  return (
    <div className="audit-upload-monitor">
      <PageHeader 
        title="Upload Statement" 
        subtitle="Securely ingest and verify financial statements for automated audit"
        actions={
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Download size={18} /> Bulk Export
          </button>
        }
      />

      <div className="grid kpis" style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>
        <KPIWidget label="Total Files" value="1,240" trend="+12" icon={FileText} color="#6366f1" />
        <KPIWidget label="Verified" value="1,210" trend="+8" icon={CheckCircle2} color="#10b981" />
        <KPIWidget label="AI Rejected" value="18" trend="-2" icon={XCircle} color="#ef4444" />
        <KPIWidget label="Duplicates" value="4" trend="0" icon={Copy} color="#f59e0b" />
        <KPIWidget label="Parse Fail" value="2" trend="-1" icon={AlertTriangle} color="#f97316" />
        <KPIWidget label="Pending" value="6" trend="+2" icon={Clock} color="#8b5cf6" />
      </div>

      <div style={{ marginTop: '32px' }}>
        <Card title="Direct Statement Ingestion" subtitle="Drag & drop or select files to start automated audit parsing">
          <div 
            className={`upload-zone ${isDragging ? 'dragging' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); }}
            style={{
              border: `2px dashed ${isDragging ? '#6366f1' : '#e2e8f0'}`,
              borderRadius: '20px',
              padding: '40px',
              textAlign: 'center',
              background: isDragging ? '#f5f7ff' : '#fff',
              transition: 'all 0.3s ease'
            }}
          >
            <div style={{ 
              width: '60px', height: '60px', borderRadius: '50%', background: '#f8fafc', 
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', 
              justifyContent: 'center', margin: '0 auto 16px'
            }}>
              <Download size={30} color="#6366f1" style={{ transform: 'rotate(180deg)' }} />
            </div>
            <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>Upload New Statement</h3>
            <p className="card-subtitle" style={{ fontSize: '13px' }}>Support for PDF, XLSX, MT940. Max 50MB per file.</p>
            <button className="btn-primary" style={{ marginTop: '16px', padding: '8px 24px' }}>Select Files</button>
          </div>
        </Card>
      </div>

      <div style={{ marginTop: '32px' }}>

        <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
          <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
            <Search size={18} />
            <input type="text" placeholder="Search by filename, bank, or uploader..." />
          </div>
          <button className="btn-icon"><Filter size={18} /></button>
        </div>
        <EnterpriseTable columns={columns} data={uploadHistory} />
      </div>

      {selectedFile && (
        <div className="audit-drawer-overlay" onClick={() => setSelectedFile(null)} style={{ position: 'fixed', top: 0, right: 0, bottom: 0, left: 0, background: 'rgba(0,0,0,0.4)', zIndex: 1000, display: 'flex', justifyContent: 'flex-end' }}>
          <div className="audit-drawer" onClick={e => e.stopPropagation()} style={{ width: '600px', height: '100%', background: '#fff', boxShadow: '-10px 0 30px rgba(0,0,0,0.1)', padding: '32px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ margin: 0, fontSize: '24px' }}>Audit Details</h2>
              <button className="btn-icon" onClick={() => setSelectedFile(null)}><XCircle size={24} /></button>
            </div>

            <div style={{ display: 'flex', gap: '16px', padding: '20px', background: '#f8fafc', borderRadius: '16px', marginBottom: '32px' }}>
              <div style={{ width: '48px', height: '48px', background: '#fff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={24} color="#6366f1" />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '18px' }}>{selectedFile.file}</div>
                <div style={{ fontSize: '12px', color: '#64748b' }}>{selectedFile.id} • {selectedFile.bank}</div>
              </div>
            </div>

            <div className="drawer-sections" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <section>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <Shield size={18} color="#6366f1" /> Processing Evidence
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  {[
                    { label: 'AI Validation', val: `${selectedFile.valScore}%`, status: 'Verified' },
                    { label: 'Duplicate Check', val: 'Pass', status: 'Unique' },
                    { label: 'Recon Result', val: selectedFile.recon, status: 'Completed' },
                    { label: 'Exception Count', val: selectedFile.exceptions, status: 'Tracked' }
                  ].map(item => (
                    <div key={item.label} style={{ padding: '16px', border: '1px solid #f1f5f9', borderRadius: '12px' }}>
                      <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase' }}>{item.label}</div>
                      <div style={{ fontWeight: 700, margin: '4px 0' }}>{item.val}</div>
                      <div style={{ fontSize: '10px', color: '#10b981', fontWeight: 800 }}>{item.status}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <Bot size={18} color="#6366f1" /> AI Explainability Trace
                </h4>
                <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '16px', borderLeft: '4px solid #6366f1' }}>
                  <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#475569', margin: 0 }}>
                    AI Parser successfully identified 1,242 line items. Narration mapping confidence is 94.2%. 
                    Rule "Exact Ref Match" applied to 82% of records. High risk flag raised for 2 entries 
                    due to amount variance &gt; 20% compared to last 3 statements.
                  </p>
                </div>
              </section>

              <section>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <Clock size={18} color="#6366f1" /> Audit Timeline
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { event: 'Upload Received', time: selectedFile.time, user: selectedFile.user },
                    { event: 'AI Validation Started', time: '2m later', user: 'System (AI)' },
                    { event: 'Duplicate Check Passed', time: '3m later', user: 'System' },
                    { event: 'Processing Completed', time: '5m later', user: 'System' }
                  ].map((step, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#6366f1', marginTop: '4px', position: 'relative' }}>
                        {idx !== 3 && <div style={{ position: 'absolute', top: '12px', left: '5px', width: '2px', height: '30px', background: '#e2e8f0' }} />}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '14px' }}>{step.event}</div>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>{step.user} • {step.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
