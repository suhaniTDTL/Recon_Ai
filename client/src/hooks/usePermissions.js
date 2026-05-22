import { useAuth } from './useAuth';

export const usePermissions = () => {
  const { role, permissions } = useAuth();

  const hasPermission = (permission) => {
    // Admin has all permissions or customize this logic
    if (role === 'admin') return true;
    return permissions.includes(permission);
  };

  const hasRole = (checkRole) => {
    return role === checkRole;
  };

  return { hasPermission, hasRole, role, permissions };
};
