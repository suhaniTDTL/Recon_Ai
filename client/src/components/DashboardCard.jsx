import React from 'react';
import Card from './Card';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function DashboardCard({ label, value, icon: Icon, color, progress, progressLabel, trend, trendUp, highlight }) {
  if (highlight) {
    return (
      <Card animate={true} className="kpi-highlight-card">
        <div className="kpi-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '100%' }}>
            <div className="kpi-icon" style={{ background: 'rgba(255, 255, 255, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '44px', height: '44px', borderRadius: '12px' }}>
              <Icon size={24} color="#ffffff" />
            </div>
            <div className="kpi-info" style={{ flex: 1 }}>
              <span className="kpi-label" style={{ fontSize: '13px', color: '#c7d2fe', display: 'block', fontWeight: 500 }}>{label}</span>
              <div className="kpi-value" style={{ fontSize: '26px', fontWeight: 900, color: '#ffffff', margin: '4px 0 0', textShadow: '0 2px 10px rgba(0,0,0,0.15)' }}>{value}</div>
            </div>
          </div>
          {progress !== undefined && (
            <div style={{ marginTop: '12px', width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#c7d2fe', marginBottom: '4px' }}>
                <span>{progressLabel || 'Rate'}</span>
                <span style={{ fontWeight: 600, color: '#ffffff' }}>{progress.toFixed(2)}%</span>
              </div>
              <div className="meter" style={{ background: 'rgba(255, 255, 255, 0.2)', height: '6px', borderRadius: '3px', overflow: 'hidden', width: '100%' }}>
                <div style={{ width: `${Math.min(100, Math.max(0, progress))}%`, background: '#ffffff', height: '100%', borderRadius: '3px', transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)' }}></div>
              </div>
            </div>
          )}
          {trend && (
            <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 600, color: '#38bdf8' }}>
              {trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              <span>{trend} vs last month</span>
            </div>
          )}
        </div>
      </Card>
    );
  }

  return (
    <Card animate={true}>
      <div className="kpi-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '100%' }}>
          <div className="kpi-icon" style={{ background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '44px', height: '44px', borderRadius: '12px' }}>
            <Icon size={24} color={color} />
          </div>
          <div className="kpi-info" style={{ flex: 1 }}>
            <span className="kpi-label" style={{ fontSize: '13px', color: '#63718a', display: 'block' }}>{label}</span>
            <div className="kpi-value" style={{ fontSize: '24px', fontWeight: 800, color: '#102044', margin: '4px 0 0' }}>{value}</div>
          </div>
        </div>
        {progress !== undefined && (
          <div style={{ marginTop: '12px', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#63718a', marginBottom: '4px' }}>
              <span>{progressLabel || 'Rate'}</span>
              <span style={{ fontWeight: 600, color: color }}>{progress.toFixed(2)}%</span>
            </div>
            <div className="meter" style={{ background: '#e2e8f0', height: '6px', borderRadius: '3px', overflow: 'hidden', width: '100%' }}>
              <div style={{ width: `${Math.min(100, Math.max(0, progress))}%`, background: color, height: '100%', borderRadius: '3px', transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)' }}></div>
            </div>
          </div>
        )}
        {trend && (
          <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 500 }} className={`kpi-trend ${trendUp ? 'trend-up' : 'trend-down'}`}>
            {trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>{trend} vs last month</span>
          </div>
        )}
      </div>
    </Card>
  );
}
