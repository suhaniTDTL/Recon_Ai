import React, { useState, useEffect, useCallback, useRef } from 'react';
import Card from '../components/Card';
import DashboardCard from '../components/DashboardCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorState from '../components/ErrorState';
import { ReconTrend, ChannelAnalysis } from '../components/charts/ReconTrend';
import { channelData as mockChannel, agents as mockAgents } from '../data/mockData';
import { TrendingUp, TrendingDown, Bot, Zap, Activity, Clock, ArrowRight, Database, CheckCircle2, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDashboardData } from '../hooks/useDataHooks';
import { dashboardService } from '../services/dashboardService';

export default function Dashboard() {
  const { data, loading: otherLoading, error: otherError } = useDashboardData('admin');

  // Dashboard summary API state
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Keep a ref to the current summary state to prevent stale closures and infinite dependency loops
  const summaryRef = useRef(null);
  useEffect(() => {
    summaryRef.current = summary;
  }, [summary]);

  const fetchSummary = useCallback(async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    setError(null);
    try {
      const result = await dashboardService.getSummary();
      setSummary(result);
    } catch (err) {
      console.error('Dashboard summary fetch failed:', err);
      if (!isSilent || !summaryRef.current) {
        setError(err.message || 'Failed to connect to the reconciliation backend.');
      }
    } finally {
      if (!isSilent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isSubscribed = true;
    
    fetchSummary(false);

    // Auto refresh every 60 seconds
    const interval = setInterval(() => {
      if (isSubscribed) {
        fetchSummary(true);
      }
    }, 60000);

    return () => {
      isSubscribed = false;
      clearInterval(interval);
    };
  }, [fetchSummary]);

  const channelData = data?.channelData || mockChannel;
  const agents = data?.agents || mockAgents;

  // KPI dynamic fields
  const totalCollections = summary?.total_collections ?? 0;
  const matchedCases = summary?.matched_cases ?? 0;
  const exceptionCases = summary?.exception_cases ?? 0;
  const matchPercentage = summary?.match_percentage ?? 0;

  // Formatted numbers
  const formatNumber = (num) => {
    return Number(num || 0).toLocaleString('en-IN');
  };

  // Exception Percentage
  const exceptionPercentage = totalCollections > 0 ? (exceptionCases / totalCollections) * 100 : 0;

  return (
    <div className="dashboard-page" style={{ pointerEvents: loading ? 'none' : 'auto', opacity: loading ? 0.95 : 1 }}>
      <div className="page-header" style={{ marginBottom: '32px' }}>
        <h1 style={{ margin: 0 }}>Executive Overview</h1>
        <p className="card-subtitle">Real-time collection intelligence & reconciliation status</p>
      </div>

      <div className="grid kpis">
        {loading ? (
          <>
            <LoadingSkeleton />
            <LoadingSkeleton />
            <LoadingSkeleton />
            <LoadingSkeleton />
          </>
        ) : error && !summary ? (
          <ErrorState message={error} onRetry={() => fetchSummary(false)} />
        ) : (
          <>
            <DashboardCard 
              label="Total Collections" 
              value={formatNumber(totalCollections)} 
              icon={Database} 
              color="#6366f1"
              trend="+4.2%" 
              trendUp={true} 
            />
            <DashboardCard 
              label="Matched Cases" 
              value={formatNumber(matchedCases)} 
              icon={CheckCircle2} 
              color="#10b981"
              trend="+6.1%" 
              trendUp={true} 
            />
            <DashboardCard 
              label="Exception Cases" 
              value={formatNumber(exceptionCases)} 
              icon={AlertTriangle} 
              color="#f59e0b"
              trend="-12%" 
              trendUp={false}
              progress={exceptionPercentage}
              progressLabel="Exception Rate"
            />
            <DashboardCard 
              label="Match Percentage" 
              value={`${Number(matchPercentage).toFixed(2)}%`} 
              icon={TrendingUp} 
              color="#3b82f6"
              trend="+1.2%" 
              trendUp={true}
              progress={matchPercentage}
              progressLabel="Recon Accuracy"
            />
          </>
        )}
      </div>

      <div className="grid two" style={{ marginTop: '24px' }}>
        <Card title="Reconciliation Trend" subtitle="Auto vs Manual processing volume (Daily)">
          <ReconTrend />
        </Card>
        <Card title="Collection Channel Analysis" subtitle="Matched vs Exceptions by source">
          <ChannelAnalysis data={channelData} />
        </Card>
      </div>

      <div className="grid three" style={{ marginTop: '24px' }}>
        <Card title="AI Agent Insights" className="insights-card">
          <div className="agent-list" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {agents.slice(0, 4).map((agent, i) => (
              <div key={i} className="agent-item" style={{ display: 'flex', gap: '12px', paddingBottom: '12px', borderBottom: '1px solid #f1f5f9' }}>
                <div className="agent-icon" style={{ padding: '8px', background: '#f8fafc', borderRadius: '10px' }}>
                  <Bot size={20} color="#6366f1" />
                </div>
                <div>
                  <h4 style={{ margin: '0 0 4px', fontSize: '14px' }}>{agent[0]}</h4>
                  <div className="meter" style={{ background: '#e2e8f0', height: '6px', borderRadius: '3px', overflow: 'hidden', width: '100px' }}>
                    <div style={{ width: `${agent[2]}%`, background: '#6366f1', height: '100%' }}></div>
                  </div>
                  <span style={{ fontSize: '11px', color: '#64748b' }}>Confidence: {agent[2]}%</span>
                </div>
              </div>
            ))}
          </div>
          <button className="btn-ghost" style={{ width: '100%', marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            View AI Studio <ArrowRight size={16} />
          </button>
        </Card>

        <Card title="Recent Activity" subtitle="Real-time system events">
          <div className="activity-feed" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              { text: 'Auto-resolved 42 NEFT transactions', time: '2m ago', icon: Zap, color: '#10b981' },
              { text: 'High-value exception detected (₹4.2L)', time: '15m ago', icon: Activity, color: '#ef4444' },
              { text: 'Daily bank statement parsed successfully', time: '1h ago', icon: Clock, color: '#3b82f6' },
              { text: 'New fraud pattern identified by AI', time: '3h ago', icon: Bot, color: '#8b5cf6' },
            ].map((act, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px' }}>
                <div style={{ padding: '8px', background: act.color + '15', borderRadius: '50%', height: 'fit-content' }}>
                  <act.icon size={16} color={act.color} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: '0 0 2px', fontSize: '13px', fontWeight: 500 }}>{act.text}</p>
                  <span style={{ fontSize: '11px', color: '#94a3b8' }}>{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="SLA Monitoring" className="sla-card">
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <div style={{ fontSize: '48px', fontWeight: 800, color: '#102044' }}>11m</div>
            <p style={{ color: '#64748b', fontSize: '14px', margin: '4px 0 20px' }}>Avg. Resolution TAT</p>
            <div className="sla-status" style={{ background: '#ecfdf5', color: '#059669', padding: '10px', borderRadius: '12px', fontSize: '13px', fontWeight: 600 }}>
              98.2% within SLA
            </div>
          </div>
          <div style={{ marginTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '8px' }}>
              <span>Critical Exceptions</span>
              <span style={{ fontWeight: 600 }}>1h 12m avg</span>
            </div>
            <div className="meter"><i style={{ width: '85%' }}></i></div>
          </div>
        </Card>
      </div>
    </div>
  );
}
