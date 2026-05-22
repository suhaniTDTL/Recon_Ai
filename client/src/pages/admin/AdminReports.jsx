import React from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Card from '../../components/Card';
import { reportsList } from '../../data/mockData';
import { FileText, Download, Clock, BarChart3, Calendar, Mail, Search, Filter } from 'lucide-react';
import { handleAction } from '../../utils/alert';


export default function AdminReports() {
  const columns = [
    { header: 'Report Name', key: 'name' },
    { header: 'Type', key: 'type' },
    { header: 'Frequency', key: 'period' },
    { header: 'Last Generated', key: 'lastGen' },
    { header: 'Format', key: 'format' },
    { 
      header: 'Actions', 
      key: 'id',
      render: () => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn-icon" title="Download" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Download size={16} /></button>
          <button className="btn-icon" title="Email" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Mail size={16} /></button>
        </div>
      )
    }
  ];

  return (
    <div className="admin-reports">
      <PageHeader 
        title="Intelligence Reports" 
        subtitle="Generate and schedule enterprise reconciliation insights"
        actions={
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>
            <Calendar size={18} /> Schedule New Report
          </button>
        }
      />

      <div className="grid kpis">
        <KPIWidget label="Reports Generated" value="124" trend="+12" icon={FileText} color="#6366f1" />
        <KPIWidget label="Scheduled" value="18" trend="+2" icon={Clock} color="#10b981" />
        <KPIWidget label="Avg. Data Size" value="84 MB" trend="+5 MB" icon={BarChart3} color="#8b5cf6" />
        <KPIWidget label="Auto-Emailed" value="842" trend="+42" icon={Mail} color="#f59e0b" />
      </div>

      <div className="grid two" style={{ marginTop: '32px', gridTemplateColumns: '2.5fr 1fr' }}>
        <div className="reports-table">
          <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
            <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
              <Search size={18} />
              <input type="text" placeholder="Search by report name or category..." />
            </div>
            <button className="btn-icon" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Filter size={18} /></button>
          </div>
          <EnterpriseTable 
            columns={columns} 
            data={reportsList} 
            title="Available Reports Library"
          />
        </div>

        <div className="quick-exports">
          <Card title="Instant Export" subtitle="Select frequency and format">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '10px' }}>
              <div className="form-group">
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', marginBottom: '8px', display: 'block' }}>Report Type</label>
                <select style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc' }}>
                  <option>Reconciliation Summary</option>
                  <option>Exception Aging</option>
                  <option>AI Accuracy</option>
                </select>
              </div>
              <div className="form-group">
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', marginBottom: '8px', display: 'block' }}>Time Period</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['Daily', 'Weekly', 'Monthly'].map(p => (
                    <button key={p} style={{ flex: 1, padding: '10px', fontSize: '12px', borderRadius: '8px', border: '1px solid #e2e8f0', background: p === 'Daily' ? '#6366f1' : '#fff', color: p === 'Daily' ? '#fff' : '#64748b' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>{p}</button>
                  ))}
                </div>
              </div>
              <button className="btn-primary" style={{ width: '100%', marginTop: '10px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>Generate Report</button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
