import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const ProtectedRoute = ({ allowedRoles = ['Admin', 'Super Admin', 'Finance Head'], children }) => {
  const { isAuthenticated, role, loading } = useAuth();

  if (loading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && allowedRoles.length > 0) {
    const userRoleKey = role?.toLowerCase() || '';
    const hasRole = allowedRoles.some(r => r.toLowerCase() === userRoleKey || userRoleKey.includes(r.toLowerCase()));
    if (!hasRole && !allowedRoles.includes(role)) {
      return <Navigate to="/app/unauthorized" replace />;
    }
  }

  return children ? children : <Outlet />;
};
