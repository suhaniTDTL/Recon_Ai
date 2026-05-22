import React from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import { reportsList } from '../../data/mockData';
import { FileText, Download, Clock, BarChart3, Mail, Search, Filter, Calendar, CheckSquare } from 'lucide-react';

export default function AuditReports() {
  const columns = [
    { header: 'Report Name', key: 'name' },
    { header: 'Compliance Type', key: 'type' },
    { header: 'Frequency', key: 'period' },
    { header: 'Last Generated', key: 'lastGen' },
    { header: 'Format', key: 'format' },
    { 
      header: 'Actions', 
      key: 'id',
      render: () => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn-icon" title="Download"><Download size={16} /></button>
          <button className="btn-icon" title="Email"><Mail size={16} /></button>
        </div>
      )
    }
  ];

  return (
    <div className="audit-reports">
      <PageHeader 
        title="Audit Reports" 
        subtitle="Regulatory evidence and compliance intelligence exports"
        actions={
          <button className="btn-primary">
            <Calendar size={18} /> Schedule Report
          </button>
        }
      />

      <div className="grid kpis">
        <KPIWidget label="Compliance Reports" value="124" trend="+12" icon={FileText} color="#6366f1" />
        <KPIWidget label="Scheduled" value="18" trend="+2" icon={Clock} color="#10b981" />
        <KPIWidget label="Evidence Size" value="84 GB" trend="+5 GB" icon={BarChart3} color="#8b5cf6" />
        <KPIWidget label="Audit Ready" value="100%" trend="Stable" icon={CheckSquare} color="#f59e0b" />
      </div>

      <div style={{ marginTop: '32px' }}>
        <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
          <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
            <Search size={18} />
            <input type="text" placeholder="Search report library..." />
          </div>
          <button className="btn-icon"><Filter size={18} /></button>
        </div>
        <EnterpriseTable columns={columns} data={reportsList} title="Audit Intelligence Library" />
      </div>
    </div>
  );
}
