import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { hasActionPermission } from './permissions';

export const PermissionGuard = ({ action, children, fallback = null }) => {
  const { role } = useAuth();
  
  if (hasActionPermission(role, action)) {
    return <>{children}</>;
  }
  
  return fallback;
};
