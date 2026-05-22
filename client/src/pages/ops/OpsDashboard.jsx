import React, { useState, useEffect, useCallback } from 'react';
import KPIWidget from '../../components/KPIWidget';
import Card from '../../components/Card';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import ErrorState from '../../components/ErrorState';
import { reconciliationService } from '../../services/reconciliationService';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, ComposedChart
} from 'recharts';
import { AlertOctagon, Clock, UserCheck, Zap, Activity, Search, ShieldAlert, AlertTriangle, ArrowUpDown, Layers, Download, RefreshCw, ChevronLeft, ChevronRight, Eye, X, Database, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const exceptionTrend = [
  { time: '09:00', new: 45, resolved: 30 },
  { time: '11:00', new: 85, resolved: 50 },
  { time: '13:00', new: 65, resolved: 70 },
  { time: '15:00', new: 40, resolved: 95 },
  { time: '17:00', new: 20, resolved: 60 },
];

const queueStatus = [
  { status: 'Unassigned', count: 42 },
  { status: 'In Review', count: 85 },
  { status: 'Pending Info', count: 18 },
  { status: 'Escalated', count: 12 }
];

export default function OpsDashboard() {
  const navigate = useNavigate();
  
  // API State
  const [openCases, setOpenCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal State
  const [selectedCaseId, setSelectedCaseId] = useState(null);
  const [caseDetails, setCaseDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState(null);
  
  // Resolve Case State
  const [resolveRemarks, setResolveRemarks] = useState('');
  const [resolving, setResolving] = useState(false);
  const [resolveError, setResolveError] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleViewDetails = async (caseId) => {
    setSelectedCaseId(caseId);
    setDetailsLoading(true);
    setDetailsError(null);
    setCaseDetails(null);
    setResolveRemarks('');
    setResolveError(null);
    setShowConfirmModal(false);
    try {
      const data = await reconciliationService.getCaseDetails(caseId);
      setCaseDetails(data);
    } catch (err) {
      console.error('Failed to fetch details:', err);
      setDetailsError(err.message || 'Failed to fetch details');
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleResolveCaseClick = () => {
    if (!selectedCaseId) return;
    if (!resolveRemarks.trim()) {
      setResolveError("Remarks are required to resolve the case.");
      return;
    }
    setResolveError(null);
    setShowConfirmModal(true);
  };

  const confirmResolveCase = async () => {
    setShowConfirmModal(false);
    setResolving(true);
    setResolveError(null);
    try {
      await reconciliationService.resolveCase({
        case_id: selectedCaseId,
        status: "RESOLVED",
        remarks: resolveRemarks
      });
      // Close modal and refresh data
      setSelectedCaseId(null);
      setResolveRemarks('');
      fetchOpenCases(true);
    } catch (err) {
      console.error('Failed to resolve case:', err);
      setResolveError(err.message || 'Failed to resolve case');
    } finally {
      setResolving(false);
    }
  };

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
  const [pageSize, setPageSize] = useState(5);

  const fetchOpenCases = useCallback(async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    setError(null);
    try {
      const data = await reconciliationService.getOpenCases();
      setOpenCases(data || []);
    } catch (err) {
      console.error('Failed to fetch open cases:', err);
      if (err.message === 'Unauthorized') {
        navigate('/login');
      } else {
        setError(err.message || 'Failed to fetch open cases.');
      }
    } finally {
      if (!isSilent) setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchOpenCases(false);
  }, [fetchOpenCases]);

  // Handle Search & Filter logic
  const filteredCases = openCases.filter(c => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = 
      (c.case_id || '').toLowerCase().includes(term) ||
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
    'UNMATCHED': { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },
    'OPEN': { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },
    'IN_PROGRESS': { bg: '#fffbeb', color: '#d97706', border: '#fde68a' },
    'RESOLVED': { bg: '#ecfdf5', color: '#059669', border: '#a7f3d0' },
    'LOW': { bg: '#ecfdf5', color: '#059669', border: '#a7f3d0' },
    'MEDIUM': { bg: '#fffbeb', color: '#d97706', border: '#fde68a' },
    'HIGH': { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },
    'MATCHED': { bg: '#ecfdf5', color: '#059669', border: '#a7f3d0' },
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

  // CSV Export
  const handleExportCSV = () => {
    if (filteredCases.length === 0) return;
    
    const headers = ['Case ID', 'Exception Type', 'Severity', 'Status'];
    const rows = filteredCases.map(c => [
      c.case_id,
      c.exception_type,
      c.severity,
      c.status
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${val || ''}"`).join(','))].join('\n');
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `open_cases_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="ops-dashboard">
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
      
      <div className="page-header" style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0 }}>Operations Center</h1>
          <p className="card-subtitle">Exception management and manual review workflow</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            className="btn-secondary" 
            onClick={handleExportCSV} 
            disabled={filteredCases.length === 0 || loading}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Download size={18} /> Export Open Cases
          </button>
          <button 
            className="btn-primary" 
            onClick={() => fetchOpenCases(false)} 
            disabled={loading}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <RefreshCw size={18} className={loading ? 'spin' : ''} /> Refresh Data
          </button>
        </div>
      </div>

      {loading ? (
        <div className="grid kpis" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
          <LoadingSkeleton />
          <LoadingSkeleton />
          <LoadingSkeleton />
          <LoadingSkeleton />
        </div>
      ) : (
        <div className="grid kpis" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
          <KPIWidget label="Open Cases Count" value={openCases.length.toString()} icon={Layers} color="#3b82f6" />
          <KPIWidget label="High Severity" value={openCases.filter(c => c.severity === 'HIGH').length.toString()} icon={ShieldAlert} color="#dc2626" />
          <KPIWidget label="Unmatched Open" value={openCases.filter(c => c.exception_type === 'UNMATCHED').length.toString()} icon={AlertTriangle} color="#f59e0b" />
          <KPIWidget label="Open Status" value={openCases.filter(c => c.status === 'OPEN').length.toString()} icon={AlertOctagon} color="#ef4444" />
        </div>
      )}

      {error ? (
        <ErrorState message={error} onRetry={() => fetchOpenCases(false)} />
      ) : (
        <Card title="Open Reconciliation Cases" subtitle="Manage and review unresolved cases" animate={true}>
          <div className="table-filters" style={{ marginBottom: '24px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
            {/* Search Input */}
            <div className="search-bar" style={{ flex: 1, minWidth: '260px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Search size={18} color="#64748b" />
              <input 
                type="text" 
                placeholder="Search case ID, status, type..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ border: 'none', outline: 'none', width: '100%', fontSize: '14px', color: '#102044' }}
                disabled={loading}
              />
            </div>

            {/* Severity Filter */}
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

            {/* Status Filter */}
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

            {/* Exception Type Filter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>Type:</span>
              <select 
                value={typeFilter} 
                onChange={(e) => setTypeFilter(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', fontSize: '13px', fontWeight: 600, color: '#102044', outline: 'none' }}
                disabled={loading}
              >
                <option value="ALL">All Types</option>
                <option value="UNMATCHED">Unmatched</option>
                <option value="PARTIAL_MATCH">Partial Match</option>
              </select>
            </div>
          </div>

          <div className="enterprise-table-container" style={{ margin: 0, padding: 0, border: 'none', boxShadow: 'none' }}>
            <div className="table-responsive">
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                    {renderSortHeader('Case ID', 'case_id')}
                    {renderSortHeader('Exception Type', 'exception_type')}
                    {renderSortHeader('Severity', 'severity')}
                    {renderSortHeader('Status', 'status')}
                    <th style={{ width: '60px', textAlign: 'center' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    [...Array(pageSize)].map((_, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td><div className="skeleton-line" style={{ width: '110px' }}></div></td>
                        <td><div className="skeleton-line" style={{ width: '85px', height: '24px', borderRadius: '8px' }}></div></td>
                        <td><div className="skeleton-line" style={{ width: '70px', height: '24px', borderRadius: '8px' }}></div></td>
                        <td><div className="skeleton-line" style={{ width: '95px', height: '24px', borderRadius: '8px' }}></div></td>
                        <td style={{ textAlign: 'center' }}><div className="skeleton-line" style={{ width: '32px', height: '32px', borderRadius: '8px', margin: '0 auto' }}></div></td>
                      </tr>
                    ))
                  ) : paginatedCases.length === 0 ? (
                    <tr>
                      <td colSpan={5} style={{ textAlign: 'center', padding: '64px 20px', color: '#64748b', fontWeight: 600 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                          <AlertTriangle size={32} color="#94a3b8" />
                          <span>No open reconciliation cases found</span>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paginatedCases.map((row, idx) => (
                      <tr key={row.case_id || idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ fontWeight: 700, color: '#4f46e5' }}>{row.case_id}</td>
                        <td>{renderBadge(row.exception_type)}</td>
                        <td>{renderBadge(row.severity)}</td>
                        <td>{renderBadge(row.status)}</td>
                        <td style={{ textAlign: 'center' }}>
                          <button 
                            onClick={() => handleViewDetails(row.case_id)} 
                            className="btn-icon" 
                            style={{ padding: '6px', borderRadius: '6px', color: '#64748b', border: 'none', background: 'transparent', cursor: 'pointer' }}
                            title="View Details"
                            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
                            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                          >
                            <Eye size={18} />
                          </button>
                        </td>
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>Rows per page:</span>
                    <select
                      value={pageSize}
                      onChange={(e) => setPageSize(Number(e.target.value))}
                      style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#fff', fontSize: '13px', fontWeight: 600, color: '#102044', outline: 'none' }}
                    >
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                    </select>
                  </div>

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

      <div className="grid two" style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <Card title="Exception Processing Trend" subtitle="New vs Resolved over today">
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <ComposedChart data={exceptionTrend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="new" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={24} name="New Exceptions" />
                <Line type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={3} name="Resolved" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Current Queue Status" subtitle="Breakdown of active operations workload">
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={queueStatus} layout="vertical" margin={{ top: 0, right: 20, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="status" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="count" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid three" style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
        <Card title="SLA Performance">
          <div style={{ padding: '10px 0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: 600 }}>Within 2 Hrs</span>
              <span style={{ color: '#10b981', fontSize: '14px', fontWeight: 700 }}>82%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: 600 }}>Within 4 Hrs</span>
              <span style={{ color: '#f59e0b', fontSize: '14px', fontWeight: 700 }}>14%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: 600 }}>Breached (&gt;4 Hrs)</span>
              <span style={{ color: '#ef4444', fontSize: '14px', fontWeight: 700 }}>4%</span>
            </div>
          </div>
        </Card>
        
        <Card title="Average Processing Time">
          <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <div style={{ fontSize: '48px', fontWeight: 800, color: '#6366f1' }}>18m</div>
            <p className="card-subtitle" style={{ margin: '8px 0 0 0' }}>Per exception resolution</p>
          </div>
        </Card>
        
        <Card title="Top Resolution Actions">
          <div style={{ padding: '10px 0' }}>
            {['Force Match', 'Amount Correction', 'Refund Trigger', 'Escalate to Bank'].map((action, idx) => (
              <div key={action} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {idx + 1}. {action}
                </span>
                <span style={{ color: '#64748b', fontSize: '12px' }}>{Math.floor(Math.random() * 40) + 10}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Modal for Case Details */}
      {selectedCaseId && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: '24px'
        }}>
          <div style={{
            background: '#ffffff', borderRadius: '16px', width: '100%', maxWidth: '700px',
            maxHeight: '90vh', display: 'flex', flexDirection: 'column', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            {/* Modal Header */}
            <div style={{ padding: '24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>Case Details</h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#64748b' }}>{selectedCaseId}</p>
              </div>
              <button 
                onClick={() => setSelectedCaseId(null)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px', color: '#64748b', borderRadius: '8px', display: 'flex' }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Modal Body */}
            <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
              {detailsLoading ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="skeleton-line" style={{ height: '80px' }} />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="skeleton-line" style={{ height: '140px' }} />
                    <div className="skeleton-line" style={{ height: '140px' }} />
                  </div>
                </div>
              ) : detailsError ? (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: '#dc2626' }}>
                  <AlertTriangle size={32} style={{ margin: '0 auto 12px' }} />
                  <p style={{ fontWeight: 600 }}>{detailsError}</p>
                </div>
              ) : caseDetails ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {/* Case Info */}
                  <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Case Status</h4>
                    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                      <div>
                        <span style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '4px' }}>Exception Type</span>
                        {renderBadge(caseDetails.case?.exception_type)}
                      </div>
                      <div>
                        <span style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '4px' }}>Status</span>
                        {renderBadge(caseDetails.case?.status)}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    {/* Collection Transaction */}
                    <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px' }}>
                      <h4 style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Database size={16} color="#3b82f6" /> Internal System
                      </h4>
                      {caseDetails.collection_transaction ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <div>
                            <span style={{ fontSize: '12px', color: '#64748b', display: 'block' }}>Txn ID</span>
                            <span style={{ fontSize: '14px', fontWeight: 600, color: '#1e293b', fontFamily: 'monospace' }}>{caseDetails.collection_transaction.collection_txn_id}</span>
                          </div>
                          <div>
                            <span style={{ fontSize: '12px', color: '#64748b', display: 'block' }}>Loan Account</span>
                            <span style={{ fontSize: '14px', fontWeight: 600, color: '#1e293b' }}>{caseDetails.collection_transaction.loan_account_no}</span>
                          </div>
                          <div>
                            <span style={{ fontSize: '12px', color: '#64748b', display: 'block' }}>Amount</span>
                            <span style={{ fontSize: '16px', fontWeight: 700, color: '#10b981' }}>
                              ₹{Number(caseDetails.collection_transaction.collected_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <p style={{ fontSize: '13px', color: '#64748b', fontStyle: 'italic', margin: 0 }}>No internal record found.</p>
                      )}
                    </div>

                    {/* Bank Entry */}
                    <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px' }}>
                      <h4 style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Zap size={16} color="#8b5cf6" /> Bank Statement
                      </h4>
                      {caseDetails.bank_entry ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <div>
                            <span style={{ fontSize: '12px', color: '#64748b', display: 'block' }}>Bank Txn ID</span>
                            <span style={{ fontSize: '14px', fontWeight: 600, color: '#1e293b', fontFamily: 'monospace' }}>{caseDetails.bank_entry.bank_txn_id}</span>
                          </div>
                          <div>
                            <span style={{ fontSize: '12px', color: '#64748b', display: 'block' }}>Bank Name</span>
                            <span style={{ fontSize: '14px', fontWeight: 600, color: '#1e293b' }}>{caseDetails.bank_entry.bank_name || 'Unknown'}</span>
                          </div>
                          <div>
                            <span style={{ fontSize: '12px', color: '#64748b', display: 'block' }}>Credit Amount</span>
                            <span style={{ fontSize: '16px', fontWeight: 700, color: '#10b981' }}>
                              ₹{Number(caseDetails.bank_entry.credit_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <p style={{ fontSize: '13px', color: '#64748b', fontStyle: 'italic', margin: 0 }}>No matching bank entry found.</p>
                      )}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
            
            {/* Modal Footer */}
            <div style={{ padding: '16px 24px', borderTop: '1px solid #e2e8f0', background: '#f8fafc', borderRadius: '0 0 16px 16px' }}>
              {caseDetails && caseDetails.case?.status !== 'RESOLVED' && (
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Resolution Remarks <span style={{ color: '#ef4444' }}>*</span></label>
                  <textarea 
                    value={resolveRemarks}
                    onChange={(e) => {
                      setResolveRemarks(e.target.value);
                      if (resolveError) setResolveError(null);
                    }}
                    placeholder="E.g., Verified manually with bank statement. Amount matches exactly."
                    style={{ width: '100%', minHeight: '80px', padding: '12px', borderRadius: '8px', border: `1px solid ${resolveError ? '#ef4444' : '#e2e8f0'}`, outline: 'none', fontSize: '14px', fontFamily: 'inherit', resize: 'vertical' }}
                    disabled={resolving}
                  />
                  {resolveError && <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#ef4444' }}>{resolveError}</p>}
                </div>
              )}
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  className="btn-secondary" 
                  onClick={() => setSelectedCaseId(null)}
                  disabled={resolving}
                >
                  Close
                </button>
                {caseDetails && caseDetails.case?.status !== 'RESOLVED' && (
                  <button 
                    className="btn-primary" 
                    onClick={handleResolveCaseClick}
                    disabled={resolving || !resolveRemarks.trim()}
                    style={{ background: '#10b981', display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    {resolving ? <RefreshCw size={16} className="spin" /> : <CheckCircle2 size={16} />}
                    {resolving ? 'Resolving...' : 'Resolve Case'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(2px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000, padding: '24px'
        }}>
          <div style={{
            background: '#ffffff', borderRadius: '16px', width: '100%', maxWidth: '400px',
            display: 'flex', flexDirection: 'column', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', overflow: 'hidden'
          }}>
            <div style={{ padding: '24px', textAlign: 'center' }}>
              <div style={{ width: '48px', height: '48px', background: '#fef2f2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <AlertTriangle size={24} color="#ef4444" />
              </div>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>Confirm Resolution</h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#64748b', lineHeight: '1.5' }}>
                Are you sure you want to resolve case <strong style={{ color: '#1e293b' }}>{selectedCaseId}</strong>? This action will mark it as resolved and cannot be easily undone.
              </p>
            </div>
            <div style={{ padding: '16px 24px', background: '#f8fafc', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'center', gap: '12px' }}>
              <button 
                className="btn-secondary" 
                onClick={() => setShowConfirmModal(false)}
                style={{ flex: 1 }}
              >
                Cancel
              </button>
              <button 
                className="btn-primary" 
                onClick={confirmResolveCase}
                style={{ flex: 1, background: '#10b981' }}
              >
                Yes, Resolve It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
