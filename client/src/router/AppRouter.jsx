import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import { ProtectedRoute } from '../routes/ProtectedRoute';
import { RouteGuard } from '../routes/RouteGuard';
import DashboardRouter from '../routes/DashboardRouter';
import MainLayout from '../layouts/MainLayout';

// Admin Pages
import AuthPage from '../pages/AuthPage';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminUploads from '../pages/admin/AdminUploads';
import AdminExceptions from '../pages/admin/AdminExceptions';
import AdminTransactions from '../pages/admin/AdminTransactions';
import AdminReconciliation from '../pages/admin/AdminReconciliation';
import AdminAudit from '../pages/admin/AdminAudit';
import AdminAIStudio from '../pages/admin/AdminAIStudio';
import AdminRuleEngine from '../pages/admin/AdminRuleEngine';
import AdminRuleDetail from '../pages/admin/AdminRuleDetail';
import AdminRoleManager from '../pages/admin/AdminRoleManager';
import AdminRoleDetail from '../pages/admin/AdminRoleDetail';
import AdminUsers from '../pages/admin/AdminUsers';
import AdminReports from '../pages/admin/AdminReports';
import AdminSettings from '../pages/admin/AdminSettings';

// Audit Pages
import AuditDashboard from '../pages/audit/AuditDashboard';
import AuditLogs from '../pages/audit/AuditLogs';
import AuditUploadMonitor from '../pages/audit/AuditUploadMonitor';
import AuditCompliance from '../pages/audit/AuditCompliance';
import AuditAIDecisionTrace from '../pages/audit/AuditAIDecisionTrace';
import AuditExceptionAudit from '../pages/audit/AuditExceptionAudit';
import AuditApprovalTrail from '../pages/audit/AuditApprovalTrail';
import AuditRiskMonitoring from '../pages/audit/AuditRiskMonitoring';
import AuditReports from '../pages/audit/AuditReports';
import AuditDataRetention from '../pages/audit/AuditDataRetention';

// Finance / Ops Pages
import FinanceDashboard from '../pages/finance/FinanceDashboard';
import OpsDashboard from '../pages/ops/OpsDashboard';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage initialView="login" />} />
      <Route path="/register" element={<AuthPage initialView="register" />} />
      <Route path="/signup" element={<AuthPage initialView="register" />} />
      
      {/* Unified App Routes */}
      <Route path="/app" element={
        <ProtectedRoute allowedRoles={['Admin', 'Super Admin', 'Finance Head', 'Audit', 'Operations', 'CXO', 'admin', 'finance', 'audit', 'ops']}>
          <MainLayout />
        </ProtectedRoute>
      }>
        {/* Module specific routes using RouteGuard */}
        <Route path="dashboard" element={
          <RouteGuard module="dashboard"><DashboardRouter /></RouteGuard>
        } />
        
        <Route path="upload-statements" element={
          <RouteGuard module="upload"><AdminUploads /></RouteGuard>
        } />
        
        <Route path="exceptions" element={
          <RouteGuard module="exceptions"><AdminExceptions /></RouteGuard>
        } />
        
        <Route path="transactions" element={
          <RouteGuard module="transactions"><AdminTransactions /></RouteGuard>
        } />

        <Route path="reconciliation" element={
          <RouteGuard module="reconciliation"><AdminReconciliation /></RouteGuard>
        } />

        <Route path="audit-logs" element={
          <RouteGuard module="audit"><AuditLogs /></RouteGuard>
        } />

        <Route path="upload-monitor" element={
          <RouteGuard module="upload"><AuditUploadMonitor /></RouteGuard>
        } />

        <Route path="compliance" element={
          <RouteGuard module="compliance"><AuditCompliance /></RouteGuard>
        } />

        <Route path="ai-studio" element={
          <RouteGuard module="ai-studio"><AdminAIStudio /></RouteGuard>
        } />

        <Route path="rule-engine" element={
          <RouteGuard module="rules"><AdminRuleEngine /></RouteGuard>
        } />

        <Route path="rule-engine/:id" element={
          <RouteGuard module="rules"><AdminRuleDetail /></RouteGuard>
        } />

        <Route path="role-manager" element={
          <RouteGuard module="roles"><AdminRoleManager /></RouteGuard>
        } />

        <Route path="role-manager/:id" element={
          <RouteGuard module="roles"><AdminRoleDetail /></RouteGuard>
        } />

        <Route path="users" element={
          <RouteGuard module="users"><AdminUsers /></RouteGuard>
        } />

        <Route path="reports" element={
          <RouteGuard module="reports"><AdminReports /></RouteGuard>
        } />

        <Route path="settings" element={
          <RouteGuard module="settings"><AdminSettings /></RouteGuard>
        } />
        
        <Route path="unauthorized" element={
          <div style={{ padding: '40px', textAlign: 'center' }}>
            <h2>Unauthorized Access</h2>
            <p>You do not have permission to view this module.</p>
          </div>
        } />

        <Route path="*" element={<Navigate to="dashboard" />} />
      </Route>

      {/* Legacy redirects */}
      <Route path="/admin/*" element={<Navigate to="/app/dashboard" />} />
      <Route path="/finance/*" element={<Navigate to="/app/dashboard" />} />
      <Route path="/ops/*" element={<Navigate to="/app/dashboard" />} />
      <Route path="/audit/*" element={<Navigate to="/app/dashboard" />} />

      {/* Root Route */}
      <Route path="/" element={<LandingPage />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
