import React, { useState } from 'react';
import Card from '../components/Card';
import FileUploader from '../components/upload/FileUploader';
import EnterpriseTable from '../components/tables/EnterpriseTable';
import Badge from '../components/Badge';
import { Cpu, CheckCircle2, AlertCircle, FileSpreadsheet, Eye } from 'lucide-react';

export default function UploadBankStatement() {
  const [parsing, setParsing] = useState(false);
  const [parsedData, setParsedData] = useState(null);

  const handleUpload = () => {
    setParsing(true);
    // Simulate AI parsing
    setTimeout(() => {
      setParsing(false);
      setParsedData([
        { id: 'TXN-001', date: '2026-05-15', narration: 'UPI/P2M/VPA-123/AMZ', amount: '₹1,240', ref: '2109482109', type: 'Credit', confidence: 98 },
        { id: 'TXN-002', date: '2026-05-15', narration: 'NEFT-RTN-SBIN001', amount: '₹14,500', ref: 'N1029412', type: 'Debit', confidence: 95 },
        { id: 'TXN-003', date: '2026-05-15', narration: 'IMPS/9128/FT/CASH', amount: '₹8,000', ref: '91284102', type: 'Credit', confidence: 64 },
        { id: 'TXN-004', date: '2026-05-14', narration: 'CHQ/DEP/ICICI/KOTAK', amount: '₹45,000', ref: '001928', type: 'Credit', confidence: 91 },
      ]);
    }, 2000);
  };

  const columns = [
    { header: 'Txn ID', key: 'id' },
    { header: 'Date', key: 'date' },
    { header: 'Narration', key: 'narration' },
    { header: 'Amount', key: 'amount' },
    { header: 'Reference', key: 'ref' },
    { 
      header: 'AI Confidence', 
      key: 'confidence',
      render: (val) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="meter" style={{ width: '60px', margin: 0 }}>
            <i style={{ width: `${val}%`, background: val > 80 ? '#10b981' : val > 60 ? '#f59e0b' : '#ef4444' }}></i>
          </div>
          <span style={{ fontSize: '12px', fontWeight: 600 }}>{val}%</span>
        </div>
      )
    },
    { 
      header: 'Status', 
      key: 'confidence',
      render: (val) => (
        <Badge type={val > 80 ? 'low' : val > 60 ? 'medium' : 'critical'}>
          {val > 80 ? 'Clean' : val > 60 ? 'Review Needed' : 'Exception'}
        </Badge>
      )
    }
  ];

  return (
    <div className="upload-page">
      <div className="page-header" style={{ marginBottom: '32px' }}>
        <h1 style={{ margin: 0 }}>Upload Bank Statement</h1>
        <p className="card-subtitle">AI-powered ingestion for automated reconciliation</p>
      </div>

      <div className="grid two">
        <Card title="Statement Ingestion" subtitle="Drop your PDF, Excel or CSV bank records">
          <FileUploader onUpload={handleUpload} />
          {parsedData === null && !parsing && (
            <button 
              className="btn-primary" 
              style={{ width: '100%', marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
              onClick={handleUpload}
            >
              <Cpu size={18} /> Start AI Parsing & Extraction
            </button>
          )}
        </Card>

        <Card title="Parsing Intelligence" subtitle="OCR & Transaction classification status">
          <div className="parsing-status">
            {parsing ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  style={{ display: 'inline-block', marginBottom: '20px' }}
                >
                  <Cpu size={48} color="#6366f1" />
                </motion.div>
                <h3>AI is analyzing statement structure...</h3>
                <p>Identifying narrations, reference IDs and matching schemas.</p>
              </div>
            ) : parsedData ? (
              <div className="parsing-results">
                <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', padding: '16px', background: '#ecfdf5', borderRadius: '16px' }}>
                  <CheckCircle2 size={24} color="#10b981" />
                  <div>
                    <h4 style={{ margin: '0 0 4px', color: '#065f46' }}>Parsing Complete</h4>
                    <p style={{ margin: 0, fontSize: '13px', color: '#065f46' }}>Successfully extracted 142 transactions with 94.2% overall confidence.</p>
                  </div>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                    <span style={{ fontSize: '12px', color: '#64748b' }}>Clean Records</span>
                    <div style={{ fontSize: '20px', fontWeight: 700 }}>128</div>
                  </div>
                  <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                    <span style={{ fontSize: '12px', color: '#64748b' }}>Exceptions Found</span>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: '#ef4444' }}>14</div>
                  </div>
                </div>

                <div style={{ marginTop: '24px', padding: '16px', border: '1px solid #e2e8f0', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <AlertCircle size={20} color="#f59e0b" />
                  <span style={{ fontSize: '13px' }}>2 duplicate credits detected in the last 30 days.</span>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#94a3b8' }}>
                <FileSpreadsheet size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                <p>No statement uploaded yet.</p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {parsedData && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginTop: '24px' }}
        >
          <Card title="Extracted Transaction Preview">
            <EnterpriseTable 
              columns={columns} 
              data={parsedData} 
              actions={false}
            />
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button className="btn-ghost">Cancel</button>
              <button className="btn-primary">Push to Exception Queue</button>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
