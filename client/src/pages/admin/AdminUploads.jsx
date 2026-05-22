import React, { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import UploadMonitorTable from '../../components/UploadMonitorTable';
import Card from '../../components/Card';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Search, Filter, Download } from 'lucide-react';
import { handleAction } from '../../utils/alert';


import { PermissionGuard } from '../../auth/PermissionGuard';

export default function AdminUploads() {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="admin-uploads">
      <PageHeader
        title="Upload Statements"
        subtitle="Monitor and manage all financial statement ingestion"
        actions={
          <>
            <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
              <Download size={18} /> Export History
            </button>
            <PermissionGuard action="create">
              <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
                <UploadCloud size={18} /> Bulk Upload
              </button>
            </PermissionGuard>
          </>
        }
      />

      <div className="grid kpis">
        <KPIWidget label="Total Uploads" value="1,240" trend="+12" icon={FileText} color="#6366f1" />
        <KPIWidget label="Successful" value="1,210" trend="+8" icon={CheckCircle2} color="#10b981" />
        <KPIWidget label="Failed" value="30" trend="-2" icon={AlertCircle} color="#ef4444" />
        <KPIWidget label="AI Verified" value="98.2%" trend="+0.5%" icon={CheckCircle2} color="#8b5cf6" />
      </div>

      <div style={{ marginTop: '32px' }}>
        <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
          <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
            <Search size={18} />
            <input type="text" placeholder="Search by filename or uploader..." />
          </div>
          <button className="btn-icon" title="Filters" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Filter size={18} /></button>
        </div>
        <UploadMonitorTable />
      </div>

    </div>
  );
}
