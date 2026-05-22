import {
  LayoutDashboard,
  UploadCloud,
  AlertOctagon,
  ShieldCheck,
  Cpu,
  Settings,
  FileText,
  Users,
  Zap,
  Shield,
  Landmark,
  Bot,
  Database,
  Briefcase
} from 'lucide-react';

export const permissions = {
  admin: {
    modules: [
      "dashboard",
      "upload",
      "transactions",
      "reconciliation",
      "exceptions",
      "audit",
      "users",
      "settings",
      "rules",
      "reports",
      "roles",
      "ai-studio",
      "ai-trace",
      "compliance",
      "retention"
    ],
    actions: ["create", "edit", "delete", "approve", "export", "view"]
  },
  finance: {
    modules: [
      "dashboard",
      "transactions",
      "reconciliation",
      "reports"
    ],
    actions: ["view", "edit", "approve", "export", "create"]
  },
  operations: {
    modules: [
      "dashboard",
      "exceptions",
      "transactions"
    ],
    actions: ["view", "edit", "process"]
  },
  audit: {
    modules: [
      "dashboard",
      "audit",
      "upload",
      "ai-trace",
      "reports",
      "compliance",
      "retention"
    ],
    actions: ["view", "export"]
  },
  cxo: {
    modules: [
      "dashboard",
      "reports"
    ],
    actions: ["view"]
  }
};

export const ALL_SIDEBAR_ITEMS = [
  { name: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard, module: 'dashboard' },
  // { name: 'Upload Statements', path: '/app/upload-statements', icon: UploadCloud, module: 'upload' },
  // { name: 'Transactions', path: '/app/transactions', icon: Briefcase, module: 'transactions' },
  { name: 'Reconciliation', path: '/app/reconciliation', icon: Landmark, module: 'reconciliation' },
  { name: 'Exception Queue', path: '/app/exceptions', icon: AlertOctagon, module: 'exceptions' },
  { name: 'Audit Logs', path: '/app/audit-logs', icon: ShieldCheck, module: 'audit' },
  // { name: 'Upload Monitor', path: '/app/upload-monitor', icon: Database, module: 'upload' }, // specific to audit
  { name: 'Compliance', path: '/app/compliance', icon: Landmark, module: 'compliance' },
  // { name: 'AI Studio', path: '/app/ai-studio', icon: Cpu, module: 'ai-studio' },
  { name: 'Rule Engine', path: '/app/rule-engine', icon: Zap, module: 'rules' },
  { name: 'Role Manager', path: '/app/role-manager', icon: Shield, module: 'roles' },
  { name: 'User Management', path: '/app/users', icon: Users, module: 'users' },
  { name: 'Reports', path: '/app/reports', icon: FileText, module: 'reports' },
  { name: 'Settings', path: '/app/settings', icon: Settings, module: 'settings' }
];

// Helper to get allowed sidebar items for a role
export const getSidebarForRole = (role) => {
  const roleKey = role?.toLowerCase().replace(' ', '') || '';
  let mappedRole = roleKey;
  if (roleKey.includes('admin')) mappedRole = 'admin';
  if (roleKey.includes('finance')) mappedRole = 'finance';
  if (roleKey.includes('operations') || roleKey.includes('ops')) mappedRole = 'operations';
  if (roleKey.includes('audit')) mappedRole = 'audit';
  if (roleKey.includes('cxo')) mappedRole = 'cxo';

  const rolePerms = permissions[mappedRole];
  if (!rolePerms) return [];

  const items = ALL_SIDEBAR_ITEMS.filter(item => rolePerms.modules.includes(item.module));

  return items;
};

// Helper to check if role has action permission
export const hasActionPermission = (role, action) => {
  let mappedRole = role?.toLowerCase().replace(' ', '') || '';
  if (mappedRole.includes('admin')) mappedRole = 'admin';
  if (mappedRole.includes('finance')) mappedRole = 'finance';
  if (mappedRole.includes('operations') || mappedRole.includes('ops')) mappedRole = 'operations';
  if (mappedRole.includes('audit')) mappedRole = 'audit';
  if (mappedRole.includes('cxo')) mappedRole = 'cxo';

  const rolePerms = permissions[mappedRole];
  if (!rolePerms) return false;

  return rolePerms.actions.includes(action);
};
