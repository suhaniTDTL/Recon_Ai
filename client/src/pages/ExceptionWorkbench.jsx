import React from 'react';
import { Search } from 'lucide-react';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { exceptions } from '../data/mockData';

export default function ExceptionWorkbench() {
  return (
    <section id="Exception-Workbench">
      <div className="section-title">
        <h2>Exception Workbench</h2>
        <div className="search">
          <Search size={16}/>
          <input placeholder="Search loan, UTR, customer, exception..."/>
        </div>
      </div>
      <Card>
        <table>
          <thead>
            <tr>
              <th>Case</th>
              <th>Loan/Customer</th>
              <th>Exception</th>
              <th>Severity</th>
              <th>Amount</th>
              <th>AI Confidence</th>
              <th>Owner/SLA</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {exceptions.map(e => (
              <tr key={e.id}>
                <td><b>{e.id}</b></td>
                <td>{e.loan}<br/><small>{e.customer}</small></td>
                <td>{e.type}</td>
                <td><Badge type={e.severity.toLowerCase()}>{e.severity}</Badge></td>
                <td>{e.amount}</td>
                <td>
                  <div className="meter">
                    <i style={{width: e.confidence + '%'}}></i>
                  </div>
                  {e.confidence}%
                </td>
                <td>{e.owner}<br/><small>{e.sla}</small></td>
                <td>{e.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </section>
  );
}
