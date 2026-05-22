import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { permissions } from '../auth/permissions';

export const RouteGuard = ({ module, children }) => {
  const { role } = useAuth();
  
  let roleKey = role?.toLowerCase().replace(' ', '') || '';
  let mappedRole = roleKey;
  if (roleKey.includes('admin')) mappedRole = 'admin';
  if (roleKey.includes('finance')) mappedRole = 'finance';
  if (roleKey.includes('operations') || roleKey.includes('ops')) mappedRole = 'operations';
  if (roleKey.includes('audit')) mappedRole = 'audit';
  if (roleKey.includes('cxo')) mappedRole = 'cxo';

  const rolePerms = permissions[mappedRole];

  if (!rolePerms || !rolePerms.modules.includes(module)) {
    return <Navigate to="/app/unauthorized" replace />;
  }

  return children;
};
