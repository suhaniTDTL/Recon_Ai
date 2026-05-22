import React from 'react';
import { Workflow } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { kpis, channelData, trendData } from '../data/mockData';

export default function CommandCenter({ role }) {
  return (
    <>
      <section className="hero" id="Command-Center">
        <div>
          <Badge>Role: {role}</Badge>
          <h1>Agentic AI-Based Collection to Bank Statement Reconciliation System</h1>
          <p>Operational UI for autonomous collection matching, bank credit parsing, exception classification, case routing, ledger posting, and audit evidence.</p>
        </div>
        <button><Workflow size={18}/> Run Daily Recon</button>
      </section>
      
      <section className="grid kpis">
        {kpis.map(k => {
          const Icon = k.icon; 
          return (
            <Card key={k.label}>
              <div className="kpi-icon"><Icon size={24}/></div>
              <span>{k.label}</span>
              <b>{k.value}</b>
              <em>{k.trend}</em>
            </Card>
          );
        })}
      </section>
      
      <section className="grid two">
        <Card>
          <h2>Channel Reconciliation Volume</h2>
          <ResponsiveContainer height={280}>
            <BarChart data={channelData}>
              <CartesianGrid strokeDasharray="3 3"/>
              <XAxis dataKey="name"/>
              <YAxis/>
              <Tooltip/>
              <Bar dataKey="matched" fill="#38bdf8" />
              <Bar dataKey="exceptions" fill="#f43f5e" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        
        <Card>
          <h2>Auto vs Manual Trend</h2>
          <ResponsiveContainer height={280}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3"/>
              <XAxis dataKey="day"/>
              <YAxis/>
              <Tooltip/>
              <Line dataKey="auto" strokeWidth={3} stroke="#10b981" />
              <Line dataKey="manual" strokeWidth={3} stroke="#f59e0b" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </section>
    </>
  );
}
