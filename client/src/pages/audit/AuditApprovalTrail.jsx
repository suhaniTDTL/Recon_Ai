import React from 'react';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import { CheckSquare, Users, Clock, AlertTriangle, Search, Filter, MoreVertical, ChevronRight } from 'lucide-react';

export default function AuditApprovalTrail() {
  const approvals = [
    { id: 'REQ-991', requester: 'ops_rahul', approver: 'finance_head', level: 'L2', type: 'Manual Match', status: 'Approved', time: '2026-05-15 14:20' },
    { id: 'REQ-992', requester: 'ops_priya', approver: 'audit_manager', level: 'L3', type: 'Exception Write-off', status: 'Pending', time: '2026-05-15 13:12' },
    { id: 'REQ-993', requester: 'admin_sys', approver: 'security_lead', level: 'L2', type: 'Rule Modification', status: 'Rejected', time: '2026-05-15 10:45' },
    { id: 'REQ-994', requester: 'ops_rahul', approver: 'finance_lead', level: 'L1', type: 'Manual Match', status: 'Approved', time: '2026-05-15 09:30' },
  ];

  const columns = [
    { header: 'Request ID', key: 'id' },
    { header: 'Submitted By', key: 'requester' },
    { header: 'Approved By', key: 'approver' },
    { 
      header: 'Level', 
      key: 'level',
      render: (val) => <Badge type="medium">{val}</Badge>
    },
    { header: 'Request Type', key: 'type' },
    { 
      header: 'Status', 
      key: 'status',
      render: (val) => <Badge type={val === 'Approved' ? 'success' : val === 'Rejected' ? 'critical' : 'medium'}>{val}</Badge>
    },
    { header: 'Timestamp', key: 'time' },
    { header: 'Action', key: 'id', render: () => <button className="btn-icon"><MoreVertical size={16} /></button> }
  ];

  return (
    <div className="audit-approvals">
      <PageHeader 
        title="Approval Trail" 
        subtitle="Immutable record of all multi-level administrative and operational approvals"
      />

      <div className="grid kpis">
        <KPIWidget label="Approval Requests" value="482" trend="+12" icon={CheckSquare} color="#6366f1" />
        <KPIWidget label="Active Approvers" value="24" trend="0" icon={Users} color="#10b981" />
        <KPIWidget label="Avg. Wait Time" value="1.2h" trend="-15m" icon={Clock} color="#f59e0b" />
        <KPIWidget label="Rejections" value="14" trend="+2" icon={AlertTriangle} color="#ef4444" />
      </div>

      <div className="grid two" style={{ marginTop: '32px', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div>
          <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
            <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
              <Search size={18} />
              <input type="text" placeholder="Trace by request ID or user..." />
            </div>
            <button className="btn-icon"><Filter size={18} /></button>
          </div>
          <EnterpriseTable columns={columns} data={approvals} title="Master Approval Ledger" />
        </div>

        <Card title="Approval Hierarchy" subtitle="Current multi-level flow for Manual Matching">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '20px' }}>
            {[
              { level: 'L1: Ops Manager', user: 'Verified by Lead', status: 'done' },
              { level: 'L2: Finance Head', user: 'Pending Approval', status: 'active' },
              { level: 'L3: Treasury Dir', user: 'Waiting for L2', status: 'next' }
            ].map((step, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ 
                  width: '32px', height: '32px', borderRadius: '50%', 
                  background: step.status === 'done' ? '#10b981' : step.status === 'active' ? '#6366f1' : '#f1f5f9',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: step.status === 'next' ? '#94a3b8' : '#fff',
                  fontWeight: 800, fontSize: '12px'
                }}>
                  {idx + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: step.status === 'next' ? '#94a3b8' : '#1e293b' }}>{step.level}</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>{step.user}</div>
                </div>
                {idx !== 2 && <ChevronRight size={16} color="#e2e8f0" />}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
