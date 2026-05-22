import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { trendData } from '../../data/mockData';

export function ReconTrend({ data = trendData }) {
  const firstItem = data && data[0];
  const keys = firstItem ? Object.keys(firstItem).filter(k => k !== 'day' && k !== 'month') : ['auto', 'manual'];

  const config = {
    'auto': { stroke: '#6366f1', fill: '#6366f1', type: 'area', label: 'Auto Recon' },
    'manual': { stroke: '#94a3b8', fill: 'transparent', type: 'line', strokeDasharray: '5 5', label: 'Manual Recon' },
    'Bank Entries': { stroke: '#06b6d4', fill: '#06b6d4', type: 'area', label: 'Bank Entries' },
    'Total Cases': { stroke: '#3b82f6', fill: '#3b82f6', type: 'area', label: 'Total Cases' },
    [keys[0]]: { stroke: '#6366f1', fill: '#6366f1', type: 'area', label: keys[0] },
    [keys[1]]: { stroke: '#94a3b8', fill: 'transparent', type: 'line', strokeDasharray: '5 5', label: keys[1] }
  };

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
          <defs>
            {keys.map(key => {
              const color = config[key]?.stroke || '#6366f1';
              return (
                <linearGradient key={key} id={`color-${key.replace(/\s+/g, '-')}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={color} stopOpacity={0}/>
                </linearGradient>
              );
            })}
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey={firstItem && 'day' in firstItem ? 'day' : 'month'} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{fill: '#64748b', fontSize: 12}}
            tickFormatter={(value) => value >= 1000 ? `${(value / 1000).toFixed(0)}k` : value}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
            formatter={(value) => [typeof value === 'number' ? value.toLocaleString('en-IN') : value]}
          />
          <Legend verticalAlign="top" height={36} iconType="circle" />
          {keys.map(key => {
            const keyConfig = config[key] || { stroke: '#6366f1', type: 'area', label: key };
            if (keyConfig.type === 'line') {
              return (
                <Area 
                  key={key} 
                  type="monotone" 
                  dataKey={key} 
                  name={keyConfig.label}
                  stroke={keyConfig.stroke} 
                  strokeWidth={2} 
                  fill="transparent" 
                  strokeDasharray={keyConfig.strokeDasharray} 
                />
              );
            } else {
              return (
                <Area 
                  key={key} 
                  type="monotone" 
                  dataKey={key} 
                  name={keyConfig.label}
                  stroke={keyConfig.stroke} 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill={`url(#color-${key.replace(/\s+/g, '-')})`} 
                />
              );
            }
          })}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ChannelAnalysis({ data }) {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
          <XAxis type="number" axisLine={false} tickLine={false} hide />
          <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} width={60} />
          <Tooltip 
            cursor={{fill: '#f8fafc'}}
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
          />
          <Bar dataKey="matched" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={20} />
          <Bar dataKey="exceptions" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
