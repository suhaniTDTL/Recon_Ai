import React from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Badge from '../../components/Badge';
import { AlertOctagon, Clock, CheckCircle2, History, Search, Filter, MoreVertical } from 'lucide-react';

export default function AuditExceptionAudit() {
  const exceptions = [
    { id: 'EX-10029', tx: 'TX-44912', severity: 'Critical', team: 'Fraud Ops', status: 'Resolved', approval: 'Approved', time: '2026-05-15 14:20' },
    { id: 'EX-10030', tx: 'TX-44982', severity: 'Medium', team: 'Finance', status: 'Pending', approval: 'Review', time: '2026-05-15 13:45' },
    { id: 'EX-10031', tx: 'TX-45001', severity: 'Low', team: 'Ops', status: 'Open', approval: 'None', time: '2026-05-15 10:12' },
    { id: 'EX-10032', tx: 'TX-45012', severity: 'High', team: 'Treasury', status: 'Escalated', approval: 'Pending', time: '2026-05-15 09:30' },
  ];

  const columns = [
    { header: 'Exception ID', key: 'id' },
    { header: 'Transaction', key: 'tx' },
    { 
      header: 'Severity', 
      key: 'severity',
      render: (val) => <Badge type={val.toLowerCase()}>{val}</Badge>
    },
    { header: 'Assigned Team', key: 'team' },
    { 
      header: 'Status', 
      key: 'status',
      render: (val) => <Badge type={val === 'Resolved' ? 'success' : val === 'Open' ? 'critical' : 'medium'}>{val}</Badge>
    },
    { 
      header: 'Approval', 
      key: 'approval',
      render: (val) => <Badge type={val === 'Approved' ? 'success' : 'medium'}>{val}</Badge>
    },
    { header: 'Last Action', key: 'time' },
    { header: 'Actions', key: 'id', render: () => <button className="btn-icon"><MoreVertical size={16} /></button> }
  ];

  return (
    <div className="audit-exceptions">
      <PageHeader 
        title="Exception Audit" 
        subtitle="Track the lifecycle and resolution integrity of all transaction exceptions"
      />

      <div className="grid kpis">
        <KPIWidget label="Total Exceptions" value="1,284" trend="+42" icon={AlertOctagon} color="#6366f1" />
        <KPIWidget label="Avg. Resolution" value="4.2h" trend="-12m" icon={Clock} color="#10b981" />
        <KPIWidget label="Resolution Integrity" value="98.2%" trend="+0.5%" icon={CheckCircle2} color="#8b5cf6" />
        <KPIWidget label="Escalations" value="12" trend="-2" icon={History} color="#ef4444" />
      </div>

      <div style={{ marginTop: '32px' }}>
        <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
          <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
            <Search size={18} />
            <input type="text" placeholder="Audit by exception ID or transaction..." />
          </div>
          <button className="btn-icon"><Filter size={18} /></button>
        </div>
        <EnterpriseTable columns={columns} data={exceptions} title="Exception Lifecycle Audit" />
      </div>
    </div>
  );
}
