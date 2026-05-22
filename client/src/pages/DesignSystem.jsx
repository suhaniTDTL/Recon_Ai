import React from 'react';
import Card from '../components/Card';

export default function DesignSystem() {
  return (
    <section id="Design-System">
      <h2>Design System</h2>
      <Card>
        <div className="design-grid">
          <div>
            <h3>UX Principles</h3>
            <p>Exception-first workflow, evidence-backed AI suggestions, role-specific dashboards, minimal clicks for case closure, and clear audit traceability.</p>
          </div>
          <div>
            <h3>Information Architecture</h3>
            <p>Command Center → Workbench → Case Detail → AI Evidence → Approval → Ledger Posting → Audit Report.</p>
          </div>
          <div>
            <h3>Components</h3>
            <p>KPI cards, risk badges, confidence meters, case tables, agent status panels, SLA chips, drill-down drawers, approval modals, report builders.</p>
          </div>
        </div>
      </Card>
    </section>
  );
}
