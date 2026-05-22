import { CheckCircle2, Bot, AlertTriangle, Clock3, Zap, ShieldAlert, Activity, FileText, Database, Users, Shield } from 'lucide-react';

export const kpis = [
  { label: 'Reconciliation Accuracy', value: '98.7%', trend: '+1.2%', icon: CheckCircle2 },
  { label: 'Auto-Recon Rate', value: '87.4%', trend: '+6.1%', icon: Bot },
  { label: 'Open Exceptions', value: '1,284', trend: '-18%', icon: AlertTriangle },
  { label: 'Processing TAT', value: '11 min', trend: '-92%', icon: Clock3 }
];

export const channelData = [
  { name: 'UPI', matched: 4200, exceptions: 120 },
  { name: 'NEFT', matched: 2100, exceptions: 85 },
  { name: 'NACH', matched: 3400, exceptions: 210 },
  { name: 'Cash', matched: 980, exceptions: 180 },
  { name: 'PG', matched: 2600, exceptions: 74 },
  { name: 'Cheque', matched: 720, exceptions: 96 }
];

export const trendData = [
  { day: 'Mon', auto: 78, manual: 22 },
  { day: 'Tue', auto: 82, manual: 18 },
  { day: 'Wed', auto: 85, manual: 15 },
  { day: 'Thu', auto: 87, manual: 13 },
  { day: 'Fri', auto: 89, manual: 11 },
  { day: 'Sat', auto: 86, manual: 14 }
];

export const exceptions = [
  { id: 'EX-10029', loan: 'LN-24001822', customer: 'Ramesh Kulkarni', type: 'Cash not deposited', severity: 'Critical', amount: '₹82,000', confidence: 91, owner: 'Fraud Ops', sla: '2h', status: 'Escalated' },
  { id: 'EX-10030', loan: 'LN-24001893', customer: 'Priya Nair', type: 'Amount mismatch', severity: 'Medium', amount: '₹14,500', confidence: 74, owner: 'Finance', sla: '8h', status: 'Review' },
  { id: 'EX-10031', loan: 'LN-24001944', customer: 'Amit Shah', type: 'Missing reference ID', severity: 'Low', amount: '₹9,850', confidence: 68, owner: 'Recon Ops', sla: '24h', status: 'AI Suggested' },
  { id: 'EX-10032', loan: 'LN-24002001', customer: 'Farhan Khan', type: 'Duplicate credit', severity: 'Medium', amount: '₹23,000', confidence: 83, owner: 'Audit', sla: '6h', status: 'Hold Posting' },
  { id: 'EX-10033', loan: 'LN-24002077', customer: 'Meena Patil', type: 'Chargeback', severity: 'Critical', amount: '₹1,18,400', confidence: 94, owner: 'Treasury', sla: '1h', status: 'Reverse Ledger' }
];

export const agents = [
  ['Collection Intake Agent', 'Normalizes LMS, payment gateway, UPI, wallet, NACH, and field collection feeds.', 92],
  ['Bank Statement Parsing Agent', 'Extracts narration, UTR, cheque number, IMPS reference, and credit entries from PDF/Excel/MT940/API.', 89],
  ['Matching & Reconciliation Agent', 'Runs exact, fuzzy, and probabilistic matching with confidence scoring.', 87],
  ['Exception Detection Agent', 'Classifies partial payments, overpayments, duplicates, unidentified credits, reversals, and field fraud.', 91],
  ['Auto-Resolution Agent', 'Posts high-confidence adjustments, tags accounts, initiates refund/reversal workflows.', 76],
  ['Audit & Compliance Agent', 'Maintains tamper-proof logs, RBI/DPDP evidence, reports, and aging dashboards.', 96],
  ['Communication Agent', 'Sends SMS, WhatsApp, email alerts to customers and internal teams.', 84]
];

export const usersList = [
  { id: 1, name: 'John Admin', email: 'admin@reconai.com', role: 'Admin', dept: 'IT Security', status: 'Active', lastLogin: '2h ago' },
  { id: 2, name: 'Sara Auditor', email: 'audit@reconai.com', role: 'Audit', dept: 'Compliance', status: 'Active', lastLogin: '5h ago' },
  { id: 3, name: 'Mark Finance', email: 'finance@reconai.com', role: 'Finance', dept: 'Accounts', status: 'Active', lastLogin: '1d ago' },
  { id: 4, name: 'Operations Exec', email: 'ops@reconai.com', role: 'Ops', dept: 'Operations', status: 'Active', lastLogin: '10m ago' },
  { id: 5, name: 'Amit Kumar', email: 'amit@reconai.com', role: 'Ops', dept: 'Operations', status: 'Inactive', lastLogin: '1w ago' },
];

export const auditLogs = [
  { id: 'LOG-8812', event: 'AI Resolution Posted', user: 'System (AI)', timestamp: '2026-05-15 14:22', action: 'Modified AI Threshold', ip: '192.168.1.42', status: 'Success', aiRef: 'AI-MATCH-99' },
  { id: 'LOG-8811', event: 'Manual Override', user: 'admin@reconai.com', timestamp: '2026-05-15 13:45', action: 'Manual Exception Override', ip: '192.168.1.42', status: 'Warning', aiRef: '-' },
  { id: 'LOG-8810', event: 'Upload Success', user: 'ops@reconai.com', timestamp: '2026-05-15 10:30', action: 'Bulk Statement Upload', ip: '10.0.4.12', status: 'Success', aiRef: '-' },
  { id: 'LOG-8809', event: 'Security Event', user: 'system_bot', timestamp: '2026-05-15 09:12', action: 'Failed Login Attempt', ip: '42.102.3.9', status: 'Critical', aiRef: '-' },
];

export const reportsList = [
  { id: 'REP-01', name: 'Daily Reconciliation Summary', type: 'Reconciliation', period: 'Daily', lastGen: '2026-05-15', format: 'PDF/Excel' },
  { id: 'REP-02', name: 'AI Prediction Accuracy Report', type: 'AI Intelligence', period: 'Weekly', lastGen: '2026-05-12', format: 'PDF' },
  { id: 'REP-03', name: 'Exception Aging Analysis', type: 'Operations', period: 'Monthly', lastGen: '2026-05-01', format: 'Excel' },
  { id: 'REP-04', name: 'Regulatory Compliance Audit', type: 'Audit', period: 'Quarterly', lastGen: '2026-04-01', format: 'PDF' },
];

export const aiAgentsData = [
  { name: 'Collection Intake Agent', desc: 'Normalizes LMS, payment gateway, UPI, and NACH feeds.', accuracy: 98.4, status: 'Active', throughput: '1.2k/min', icon: Database },
  { name: 'Parsing Agent', desc: 'Extracts narrations and reference IDs from PDF/Excel statements.', accuracy: 95.2, status: 'Active', throughput: '400/min', icon: Bot },
  { name: 'Matching Agent', desc: 'Runs exact, fuzzy, and probabilistic matching with confidence scoring.', accuracy: 92.7, status: 'Active', throughput: '2k/min', icon: Zap },
  { name: 'Exception Detection Agent', desc: 'Classifies partial payments, overpayments, and field fraud.', accuracy: 89.1, status: 'Active', throughput: '800/min', icon: Activity },
  { name: 'Auto Resolution Agent', desc: 'Posts high-confidence adjustments and initiates workflows.', accuracy: 84.5, status: 'Active', throughput: '500/min', icon: CheckCircle2 },
];

export const rulesList = [
  { id: 'RL-101', name: 'High Value Fraud Check', type: 'Fraud Rule', desc: 'Flags transactions > ₹5L for manual verification.', priority: 'High', status: 'Active', triggerCount: 1240, successRate: 98.2, createdBy: 'admin@reconai.com' },
  { id: 'RL-102', name: 'Exact Ref ID Match', type: 'Matching Rule', desc: 'Auto-resolves if UTR and Loan ID match perfectly.', priority: 'Critical', status: 'Active', triggerCount: 45200, successRate: 99.9, createdBy: 'system' },
  { id: 'RL-103', name: 'Duplicate Credit Detection', type: 'Validation Rule', desc: 'Checks for same amount/date within 30 days.', priority: 'Medium', status: 'Active', triggerCount: 842, successRate: 92.4, createdBy: 'admin@reconai.com' },
  { id: 'RL-104', name: 'Partial Payment SLA', type: 'SLA Rule', desc: 'Alerts Ops if partial payment is not resolved in 24h.', priority: 'Medium', status: 'Disabled', triggerCount: 124, successRate: 0, createdBy: 'audit@reconai.com' },
  { id: 'RL-105', name: 'AI Narration Parser', type: 'AI Rule', desc: 'Uses LLM to extract customer name from fuzzy narrations.', priority: 'High', status: 'Active', triggerCount: 12500, successRate: 94.7, createdBy: 'admin@reconai.com' },
];

export const rolesList = [
  { id: 'ROL-01', name: 'Admin Portal', desc: 'Full system access, rule creation, and RBAC management.', totalUsers: 4, permissions: 'All Modules', status: 'Active', lastUpdated: '2026-05-15' },
  { id: 'ROL-02', name: 'Finance/CXO Dashboard', desc: 'Strategic KPIs, leakage reports, and treasury views.', totalUsers: 12, permissions: 'Dashboard, Reports', status: 'Active', lastUpdated: '2026-05-14' },
  { id: 'ROL-03', name: 'Operations Portal', desc: 'Exception workbench, manual matching, and SLA tracking.', totalUsers: 156, permissions: 'Exceptions, Uploads', status: 'Active', lastUpdated: '2026-05-15' },
  { id: 'ROL-04', name: 'Audit (KYC Officer)', desc: 'Read-only logs, compliance evidence, and AI traceability.', totalUsers: 8, permissions: 'Audit, History', status: 'Active', lastUpdated: '2026-05-10' },
  { id: 'ROL-05', name: 'Customer Self-Service', desc: 'View payment status and raise reconciliation tickets.', totalUsers: '42k+', permissions: 'My Portal', status: 'Active', lastUpdated: '2026-05-12' },
];

export const permissionMatrixData = [
  { module: 'Dashboard', admin: 'CRUD', finance: 'View', ops: 'View', audit: 'View', customer: 'View' },
  { module: 'Upload Statements', admin: 'CRUD', finance: 'None', ops: 'Create/View', audit: 'View', customer: 'None' },
  { module: 'Exception Queue', admin: 'CRUD', finance: 'None', ops: 'Edit/View', audit: 'View', customer: 'None' },
  { module: 'Rule Engine', admin: 'CRUD', finance: 'None', ops: 'None', audit: 'View', customer: 'None' },
  { module: 'Audit Dashboard', admin: 'View', finance: 'None', ops: 'None', audit: 'CRUD', customer: 'None' },
  { module: 'User Management', admin: 'CRUD', finance: 'None', ops: 'None', audit: 'None', customer: 'None' },
];
