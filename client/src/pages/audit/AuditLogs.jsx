import React, { useState, useEffect, useMemo } from 'react';
import PageHeader from '../../components/PageHeader';
import EnterpriseTable from '../../components/tables/EnterpriseTable';
import Badge from '../../components/Badge';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import { auditApi } from '../../api/auditApi';
import { Download, ShieldAlert, History, Search, Filter } from 'lucide-react';

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchLogs = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await auditApi.getLogs();
        setLogs(data);
      } catch (err) {
        console.error('Failed to fetch audit logs:', err);
        if (err.response && (err.response.status === 403 || err.response.status === 401)) {
          setError(err.response.data?.detail || 'You do not have permission to access these logs.');
        } else {
          setError('Failed to fetch audit logs. Please try again later.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString('en-IN', {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  const getActionBadge = (action) => {
    if (!action) return <Badge type="info">UNKNOWN</Badge>;
    const act = action.toUpperCase();
    if (act.includes('MATCHED') || act.includes('SUCCESS') || act.includes('CREATED')) return <Badge type="success">{action}</Badge>;
    if (act.includes('DELETE') || act.includes('FAILED') || act.includes('ERROR')) return <Badge type="critical">{action}</Badge>;
    if (act.includes('UPDATE') || act.includes('WARNING') || act.includes('PENDING')) return <Badge type="medium">{action}</Badge>;
    return <Badge type="info">{action}</Badge>;
  };

  const columns = [
    { header: 'Audit ID', key: 'audit_id' },
    { header: 'Entity Type', key: 'entity_type' },
    { 
      header: 'Action', 
      key: 'action',
      render: (val) => getActionBadge(val)
    },
    { header: 'Performed By', key: 'performed_by' },
    { 
      header: 'Timestamp', 
      key: 'timestamp',
      render: (val) => formatDate(val)
    },
  ];

  const filteredLogs = useMemo(() => {
    if (!searchTerm) return logs;
    const lower = searchTerm.toLowerCase();
    return logs.filter(log => 
      (log.audit_id && log.audit_id.toLowerCase().includes(lower)) ||
      (log.entity_type && log.entity_type.toLowerCase().includes(lower)) ||
      (log.action && log.action.toLowerCase().includes(lower)) ||
      (log.performed_by && log.performed_by.toLowerCase().includes(lower))
    );
  }, [logs, searchTerm]);

  if (error && (error.includes('permission') || error.includes('403') || error.includes('Forbidden'))) {
    return (
      <div className="audit-logs" style={{ padding: '40px', maxWidth: '800px', margin: '40px auto', textAlign: 'center' }}>
        <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', padding: '32px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(239, 68, 68, 0.08)' }}>
          <div style={{ background: '#fecaca', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <ShieldAlert size={32} color="#ef4444" />
          </div>
          <h2 style={{ color: '#991b1b', margin: '0 0 8px 0', fontSize: '22px', fontWeight: 800 }}>Access Forbidden</h2>
          <p style={{ color: '#b91c1c', fontSize: '15px', margin: '0 0 24px', lineHeight: 1.5 }}>
            {error}
          </p>
          <button className="btn-primary" onClick={() => window.location.href = '/login'} style={{ background: '#ef4444', borderColor: '#ef4444' }}>
            Return to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="audit-logs">
      <PageHeader 
        title="Audit Logs" 
        subtitle="Immutable ledger of all administrative actions and system events"
        actions={
          <button className="btn-secondary">
            <Download size={18} /> Export CSV
          </button>
        }
      />

      {error && !logs.length && (
        <div style={{ color: '#ef4444', padding: '20px', background: '#fee2e2', borderRadius: '8px', marginTop: '20px' }}>
          {error}
        </div>
      )}

      {!error && (
        <div style={{ marginTop: '32px' }}>
          <div className="table-filters" style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
            <div className="search-bar" style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0' }}>
              <Search size={18} />
              <input 
                type="text" 
                placeholder="Search logs by ID, entity, action, or user..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="btn-icon"><Filter size={18} /></button>
          </div>
          
          {loading ? (
            <div style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <LoadingSkeleton />
              <LoadingSkeleton />
              <LoadingSkeleton />
            </div>
          ) : (
            <EnterpriseTable 
              columns={columns} 
              data={filteredLogs} 
              title="Full System Audit Trail" 
              actions={false} 
            />
          )}
        </div>
      )}
    </div>
  );
}
