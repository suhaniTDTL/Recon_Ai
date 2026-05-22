import React from 'react';
import { useAuth } from '../hooks/useAuth';
import AdminDashboard from '../pages/admin/AdminDashboard';
import FinanceDashboard from '../pages/finance/FinanceDashboard';
import OpsDashboard from '../pages/ops/OpsDashboard';
import AuditDashboard from '../pages/audit/AuditDashboard';
import CXODashboard from '../pages/cxo/CXODashboard';

export default function DashboardRouter() {
  const { role } = useAuth();

  let roleKey = role?.toLowerCase().replace(' ', '') || '';
  
  if (roleKey.includes('admin')) return <AdminDashboard />;
  if (roleKey.includes('finance')) return <FinanceDashboard />;
  if (roleKey.includes('operations') || roleKey.includes('ops')) return <OpsDashboard />;
  if (roleKey.includes('audit')) return <AuditDashboard />;
  if (roleKey.includes('cxo')) return <CXODashboard />;
  
  return <AdminDashboard />;
}
