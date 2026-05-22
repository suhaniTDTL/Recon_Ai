import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import KPIWidget from '../../components/KPIWidget';
import Card from '../../components/Card';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import ErrorState from '../../components/ErrorState';
import { reconciliationService } from '../../services/reconciliationService';
import {
  CheckCircle2, AlertTriangle, ShieldAlert, Database, Search,
  ArrowUpDown, ChevronLeft, ChevronRight, RefreshCw, Download
} from 'lucide-react';

export default function AdminReconciliation() {
  const navigate = useNavigate();

  // State
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');

  // Sorting state
  const [sortBy, setSortBy] = useState('case_id');
  const [sortOrder, setSortOrder] = useState('asc');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Fetch Cases from API
  const fetchCases = useCallback(async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    setError(null);
    try {
      const data = await reconciliationService.getAllCases();
      setCases(data || []);
    } catch (err) {
      console.error('Failed to fetch reconciliation cases:', err);
      if (err.message === 'Unauthorized') {
        navigate('/login');
      } else {
        setError(err.message || 'Failed to fetch reconciliation cases.');
      }
    } finally {
      if (!isSilent) setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchCases(false);
  }, [fetchCases]);

  // Handle Search & Filter logic
  const filteredCases = cases.filter(c => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      (c.case_id || '').toLowerCase().includes(term) ||
      (c.loan_account_no || '').toLowerCase().includes(term) ||
      (c.bank_txn_id || '').toLowerCase().includes(term) ||
      (c.status || '').toLowerCase().includes(term) ||
      (c.exception_type || '').toLowerCase().includes(term);

    const matchesSeverity = severityFilter === 'ALL' || c.severity === severityFilter;
    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
    const matchesType = typeFilter === 'ALL' || c.exception_type === typeFilter;

    return matchesSearch && matchesSeverity && matchesStatus && matchesType;
  });

  // Severity logical weighting for sorting
  const getSeverityValue = (sev) => {
    switch (sev?.toUpperCase()) {
      case 'LOW': return 1;
      case 'MEDIUM': return 2;
      case 'HIGH': return 3;
      default: return 0;
    }
  };

  // Sorting logic
  const sortedCases = [...filteredCases].sort((a, b) => {
    let valA = a[sortBy];
    let valB = b[sortBy];

    if (sortBy === 'severity') {
      valA = getSeverityValue(a.severity);
      valB = getSeverityValue(b.severity);
    } else if (sortBy === 'matching_confidence') {
      valA = Number(a.matching_confidence || 0);
      valB = Number(b.matching_confidence || 0);
    } else {
      valA = String(valA || '').toLowerCase();
      valB = String(valB || '').toLowerCase();
    }

    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  // Pagination logic
  const totalItems = sortedCases.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const paginatedCases = sortedCases.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, severityFilter, statusFilter, typeFilter, pageSize]);

  // Helper to render sorting headers
  const renderSortHeader = (label, key) => {
    const isSorted = sortBy === key;
    return (
      <th
        onClick={() => handleSort(key)}
        style={{ cursor: 'pointer', userSelect: 'none' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {label}
          <ArrowUpDown
            size={14}
            style={{
              color: isSorted ? '#3b82f6' : '#94a3b8',
              opacity: isSorted ? 1 : 0.6,
              transition: 'all 0.2s'
            }}
          />
        </div>
      </th>
    );
  };

  const handleSort = (key) => {
    if (sortBy === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(key);
      setSortOrder('asc');
    }
  };

  // Dynamic status styling
  const badgeStyles = {
    'AUTO_MATCHED': { bg: '#ecfdf5', color: '#059669', border: '#a7f3d0' },
    'MANUAL_REVIEW': { bg: '#fffbeb', color: '#d97706', border: '#fde68a' },
    'UNMATCHED': { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },
    'OPEN': { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },
    'IN_PROGRESS': { bg: '#fffbeb', color: '#d97706', border: '#fde68a' },
    'RESOLVED': { bg: '#ecfdf5', color: '#059669', border: '#a7f3d0' },

    'LOW': { bg: '#ecfdf5', color: '#059669', border: '#a7f3d0' },
    'MEDIUM': { bg: '#fffbeb', color: '#d97706', border: '#fde68a' },
    'HIGH': { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },

    'MATCHED': { bg: '#ecfdf5', color: '#059669', border: '#a7f3d0' },
    'MISMATCH': { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },
    'PARTIAL_MATCH': { bg: '#fffbeb', color: '#d97706', border: '#fde68a' }
  };

  const renderBadge = (val) => {
    if (!val) return null;
    const key = String(val).toUpperCase();
    const style = badgeStyles[key] || { bg: '#f1f5f9', color: '#475569', border: '#cbd5e1' };
    return (
      <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '4px 10px',
        fontSize: '11px',
        fontWeight: 700,
        borderRadius: '8px',
        backgroundColor: style.bg,
        color: style.color,
        border: `1px solid ${style.border}`,
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {val.replace('_', ' ')}
      </span>
    );
  };

  const renderConfidence = (val) => {
    const percent = Number(val || 0);
    const color = percent >= 90 ? '#10b981' : percent >= 75 ? '#f59e0b' : '#ef4444';
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ width: '50px', height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{ width: `${percent}%`, height: '100%', background: color }} />
        </div>
        <span style={{ fontSize: '12px', fontWeight: 700, color: '#102044' }}>{percent.toFixed(1)}%</span>
      </div>
    );
  };

  // CSV Export
  const handleExportCSV = () => {
    if (filteredCases.length === 0) return;

    const headers = ['Case ID', 'Collection Txn ID', 'Loan Account No', 'Bank Txn ID', 'Exception Type', 'Matching Confidence', 'Severity', 'Status'];
    const rows = filteredCases.map(c => [
      c.case_id,
      c.collection_txn_id,
      c.loan_account_no,
      c.bank_txn_id,
      c.exception_type,
      `${c.matching_confidence}%`,
      c.severity,
      c.status
    ]);

    const csvContent = "data:text/csv;charset=utf-8,"
      + [headers.join(','), ...rows.map(e => e.map(val => `"${val || ''}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `all_cases_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="admin-reconciliation" style={{ opacity: loading ? 0.95 : 1 }}>
      <style>{`
        @keyframes pulse {
          0% { opacity: 0.6; }
          50% { opacity: 1; }
          100% { opacity: 0.6; }
        }
        .skeleton-line {
          height: 16px;
          background-color: #e2e8f0;
          border-radius: 4px;
          animation: pulse 1.5s infinite ease-in-out;
        }
      `}</style>

      <PageHeader
        title="Reconciliation Workbench"
        subtitle="Manage matched, unmatched, and AI suggested bank statement reconciliations"
        actions={
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              className="btn-secondary"
              onClick={handleExportCSV}
              disabled={filteredCases.length === 0 || loading}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Download size={18} /> Export CSV
            </button>
            <button
              className="btn-primary"
              onClick={() => fetchCases(false)}
              disabled={loading}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <RefreshCw size={18} className={loading ? 'spin' : ''} /> Refresh Data
            </button>
          </div>
        }
      />

      {/* KPI Cards Section */}
      <div className="grid kpis" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        {loading ? (
          <>
            <LoadingSkeleton />
            <LoadingSkeleton />
            <LoadingSkeleton />
            <LoadingSkeleton />
          </>
        ) : (
          <>
            <KPIWidget label="Total Cases" value={cases.length.toString()} icon={Database} color="#3b82f6" />
            <KPIWidget label="Open Cases" value={cases.filter(c => c.status === 'OPEN' || c.status === 'UNMATCHED').length.toString()} icon={AlertTriangle} color="#f59e0b" />
            <KPIWidget label="Matched Cases" value={cases.filter(c => c.exception_type === 'MATCHED').length.toString()} icon={CheckCircle2} color="#10b981" />
            <KPIWidget label="High Severity" value={cases.filter(c => c.severity === 'HIGH').length.toString()} icon={ShieldAlert} color="#ef4444" />
          </>
        )}
      </div>

      {error ? (
        <ErrorState message={error} onRetry={() => fetchCases(false)} />
      ) : (
        <Card animate={true}>
          <div className="table-filters" style={{ marginBottom: '24px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
            <div className="search-bar" style={{ flex: 1, minWidth: '260px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Search size={18} color="#64748b" />
              <input
                type="text"
                placeholder="Search case ID, account no, txn ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ border: 'none', outline: 'none', width: '100%', fontSize: '14px', color: '#102044' }}
                disabled={loading}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>Severity:</span>
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', fontSize: '13px', fontWeight: 600, color: '#102044', outline: 'none' }}
                disabled={loading}
              >
                <option value="ALL">All Severity</option>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', fontSize: '13px', fontWeight: 600, color: '#102044', outline: 'none' }}
                disabled={loading}
              >
                <option value="ALL">All Status</option>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>Type:</span>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', fontSize: '13px', fontWeight: 600, color: '#102044', outline: 'none' }}
                disabled={loading}
              >
                <option value="ALL">All Types</option>
                <option value="MATCHED">Matched</option>
                <option value="UNMATCHED">Unmatched</option>
                <option value="MANUAL_REVIEW">Manual Review</option>
              </select>
            </div>
          </div>

          <div className="enterprise-table-container" style={{ margin: 0, padding: 0, border: 'none', boxShadow: 'none' }}>
            <div className="table-responsive">
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                    {renderSortHeader('Case ID', 'case_id')}
                    <th>Collection Txn ID</th>
                    <th>Loan Account No</th>
                    <th>Bank Txn ID</th>
                    {renderSortHeader('Exception Type', 'exception_type')}
                    {renderSortHeader('Confidence', 'matching_confidence')}
                    {renderSortHeader('Severity', 'severity')}
                    {renderSortHeader('Status', 'status')}
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    [...Array(pageSize)].map((_, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td><div className="skeleton-line" style={{ width: '110px' }}></div></td>
                        <td><div className="skeleton-line" style={{ width: '130px' }}></div></td>
                        <td><div className="skeleton-line" style={{ width: '90px' }}></div></td>
                        <td><div className="skeleton-line" style={{ width: '130px' }}></div></td>
                        <td><div className="skeleton-line" style={{ width: '85px', height: '24px', borderRadius: '8px' }}></div></td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div className="skeleton-line" style={{ width: '50px', height: '6px' }}></div>
                            <div className="skeleton-line" style={{ width: '30px' }}></div>
                          </div>
                        </td>
                        <td><div className="skeleton-line" style={{ width: '70px', height: '24px', borderRadius: '8px' }}></div></td>
                        <td><div className="skeleton-line" style={{ width: '95px', height: '24px', borderRadius: '8px' }}></div></td>
                      </tr>
                    ))
                  ) : paginatedCases.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign: 'center', padding: '64px 20px', color: '#64748b', fontWeight: 600 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                          <AlertTriangle size={32} color="#94a3b8" />
                          <span>No reconciliation cases found</span>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paginatedCases.map((row, idx) => (
                      <tr key={row.case_id || idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ fontWeight: 700, color: '#4f46e5' }}>{row.case_id}</td>
                        <td style={{ color: '#475569', fontFamily: 'monospace', fontSize: '13px' }}>{row.collection_txn_id}</td>
                        <td style={{ fontWeight: 600, color: '#102044' }}>{row.loan_account_no}</td>
                        <td style={{ color: '#475569', fontFamily: 'monospace', fontSize: '13px' }}>{row.bank_txn_id}</td>
                        <td>{renderBadge(row.exception_type)}</td>
                        <td>{renderConfidence(row.matching_confidence)}</td>
                        <td>{renderBadge(row.severity)}</td>
                        <td>{renderBadge(row.status)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {!loading && totalItems > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', flexWrap: 'wrap', gap: '16px' }}>
                <div style={{ fontSize: '14px', color: '#64748b', fontWeight: 600 }}>
                  Showing <span style={{ color: '#102044' }}>{Math.min(totalItems, (currentPage - 1) * pageSize + 1)}</span> to{' '}
                  <span style={{ color: '#102044' }}>{Math.min(totalItems, currentPage * pageSize)}</span> of{' '}
                  <span style={{ color: '#102044' }}>{totalItems}</span> cases
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  {/* Page Size Selector */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>Rows per page:</span>
                    <select
                      value={pageSize}
                      onChange={(e) => setPageSize(5)}
                      style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#fff', fontSize: '13px', fontWeight: 600, color: '#102044', outline: 'none' }}
                    >
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                      <option value={50}>50</option>
                    </select>
                  </div>

                  {/* Navigation Buttons */}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      className="btn-icon"
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      style={{ padding: '8px', borderRadius: '8px' }}
                    >
                      <ChevronLeft size={18} />
                    </button>

                    <span style={{ display: 'flex', alignItems: 'center', fontSize: '14px', fontWeight: 700, color: '#102044', padding: '0 8px' }}>
                      Page {currentPage} of {totalPages}
                    </span>

                    <button
                      className="btn-icon"
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                      style={{ padding: '8px', borderRadius: '8px' }}
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
