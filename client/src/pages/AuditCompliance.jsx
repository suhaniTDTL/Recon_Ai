import React from 'react';
import { FileText, ShieldCheck, Gauge } from 'lucide-react';
import Card from '../components/Card';

export default function AuditCompliance() {
  return (
    <section id="Audit-&-Compliance" className="grid three">
      <Card>
        <FileText/>
        <h3>Audit Trail</h3>
        <p>Every parse, match, AI suggestion, human override, approval, and ledger post is timestamped with user, role, source, confidence, and evidence.</p>
      </Card>
      <Card>
        <ShieldCheck/>
        <h3>Compliance</h3>
        <p>RBI-ready reconciliation reports, DPDP data minimization, encryption, access controls, retention policies, and immutable exception logs.</p>
      </Card>
      <Card>
        <Gauge/>
        <h3>SLA Controls</h3>
        <p>Configurable aging buckets, escalation matrix, breach prediction, and workload balancing across finance, collections, fraud ops, and audit.</p>
      </Card>
    </section>
  );
}
