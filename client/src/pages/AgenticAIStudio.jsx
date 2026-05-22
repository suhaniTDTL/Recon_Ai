import React from 'react';
import { Bot, ShieldCheck, DatabaseZap, MessageSquare } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '../components/Card';
import { agents } from '../data/mockData';

export default function AgenticAIStudio() {
  const pieColors = ['#ef4444', '#f59e0b', '#10b981'];

  return (
    <section className="grid two" id="Agentic-AI-Studio">
      <Card>
        <h2>Agentic AI Studio</h2>
        {agents.map(a => (
          <div className="agent" key={a[0]}>
            <Bot size={18}/>
            <div>
              <b>{a[0]}</b>
              <p>{a[1]}</p>
              <div className="meter"><i style={{width: a[2] + '%'}}></i></div>
            </div>
            <span>{a[2]}%</span>
          </div>
        ))}
      </Card>
      
      <Card>
        <h2>Exception Mix</h2>
        <ResponsiveContainer height={250}>
          <PieChart>
            <Pie data={[{name:'Critical',value:18},{name:'Medium',value:42},{name:'Low',value:40}]} dataKey="value" nameKey="name" outerRadius={90} label>
              {[0, 1, 2].map((entry, index) => <Cell key={index} fill={pieColors[index % pieColors.length]}/>)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        
        <div className="insights">
          <p><ShieldCheck/> Maker-checker enabled for ledger-impacting actions.</p>
          <p><DatabaseZap/> API-ready connectors for LMS, banks, payment gateways, NACH/ECS, field apps.</p>
          <p><MessageSquare/> Customer and team notifications through SMS, WhatsApp, and email.</p>
        </div>
      </Card>
    </section>
  );
}
