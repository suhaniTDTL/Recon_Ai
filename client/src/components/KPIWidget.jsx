import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Card from './Card';

export default function KPIWidget({ label, value, trend, icon: Icon, color }) {
  return (
    <Card animate={true}>
      <div className="kpi-card">
        <div className="kpi-icon" style={{ background: `${color}15` }}>
          <Icon size={24} color={color} />
        </div>
        <div className="kpi-info">
          <span className="kpi-label">{label}</span>
          <div className="kpi-value">{value}</div>
          {trend && (
            <div className={`kpi-trend ${trend.startsWith('+') ? 'trend-up' : 'trend-down'}`}>
              {trend.startsWith('+') ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {trend} vs last month
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
