import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import PermissionMatrix from '../../components/PermissionMatrix';
import Badge from '../../components/Badge';
import { ChevronLeft, Save, Users, History, AlertCircle, ShieldCheck } from 'lucide-react';
import { handleAction } from '../../utils/alert';
import { PermissionGuard } from '../../auth/PermissionGuard';


export default function AdminRoleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="admin-role-detail">
      <PageHeader 
        title={`Role: ${id}`} 
        subtitle="Manage module access and granular operation permissions"
        actions={
          <>
            <button className="btn-secondary" onClick={() => navigate('/app/role-manager')}><ChevronLeft size={18} /> Back</button>
            <PermissionGuard action="edit">
              <button className="btn-primary" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Save size={18} /> Update Permissions</button>
            </PermissionGuard>
          </>
        }
      />

      <div className="grid two" style={{ gridTemplateColumns: '2.5fr 1fr', gap: '32px' }}>
        <div className="left-col" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card title="Module Permission Matrix" subtitle="Define View/Create/Edit/Delete rights for each platform module">
            <PermissionMatrix />
          </Card>
          
          <Card title="Approval Authority" subtitle="Configure maker-checker limits for this role">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '10px 0' }}>
              {[
                { type: 'Manual Matching', limit: '₹10,00,000', approval: 'Required > ₹5L' },
                { type: 'Exception Write-off', limit: '₹5,000', approval: 'Required Always' },
                { type: 'Rule Modification', limit: 'Unlimited', approval: 'Maker-Checker' }
              ].map(item => (
                <div key={item.type} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #f1f5f9', borderRadius: '16px' }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{item.type}</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>Limit: {item.limit}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <Badge type="medium">{item.approval}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="right-col" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card title="Role Overview">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ padding: '20px', background: '#f8fafc', borderRadius: '20px', textAlign: 'center' }}>
                <div style={{ width: '60px', height: '60px', background: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}>
                  <Users size={30} color="#6366f1" />
                </div>
                <h4 style={{ margin: 0 }}>42 Active Users</h4>
                <p className="card-subtitle" style={{ fontSize: '12px' }}>Assigned to this role</p>
                <button className="btn-secondary" style={{ width: '100%', marginTop: '16px' }} onClick={(e) => { e.stopPropagation(); handleAction(); }}>View Users</button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: '#64748b' }}>Hierarchy Level</span>
                  <span style={{ fontWeight: 700 }}>L2 (Operational)</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: '#64748b' }}>Portal Access</span>
                  <span style={{ fontWeight: 700 }}>Ops Portal</span>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Security Policy">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ShieldCheck size={18} color="#10b981" />
                <span style={{ fontSize: '13px', fontWeight: 600 }}>MFA Required</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ShieldCheck size={18} color="#10b981" />
                <span style={{ fontSize: '13px', fontWeight: 600 }}>IP Restricted Access</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <AlertCircle size={18} color="#f59e0b" />
                <span style={{ fontSize: '13px', fontWeight: 600 }}>SLA Tracking Active</span>
              </div>
            </div>
          </Card>

          <Card title="Activity Log">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { event: 'Permissions Updated', user: 'Admin', time: '2d ago' },
                { event: 'Role Created', user: 'System', time: '4mo ago' },
              ].map(log => (
                <div key={log.time} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <div style={{ marginTop: '4px' }}><History size={14} color="#94a3b8" /></div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600 }}>{log.event}</div>
                    <div style={{ fontSize: '11px', color: '#94a3b8' }}>by {log.user} • {log.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
