import { useEffect, useState } from 'react';
import { useApi } from './useApi';
import { dashboardApi } from '../api/dashboardApi';
import { auditApi } from '../api/auditApi';
import { ruleEngineApi } from '../api/ruleEngineApi';
import { roleApi } from '../api/roleApi';
import { uploadApi } from '../api/uploadApi';

export const useDashboardData = (type = 'admin') => {
  const { data, loading, error, execute } = useApi(
    type === 'admin' ? dashboardApi.getAdminDashboard :
    type === 'audit' ? dashboardApi.getAuditDashboard :
    type === 'finance' ? dashboardApi.getFinanceDashboard :
    dashboardApi.getOpsDashboard
  );

  useEffect(() => {
    execute();
    const intervalId = setInterval(execute, 30000); // 30s polling
    return () => clearInterval(intervalId);
  }, [execute, type]);

  return { data, loading, error, refetch: execute };
};

export const useAuditLogs = () => {
  const { data, loading, error, execute } = useApi(auditApi.getLogs);

  useEffect(() => {
    execute();
  }, [execute]);

  return { logs: data, loading, error, refetch: execute };
};

export const useRules = () => {
  const { data, loading, error, execute } = useApi(ruleEngineApi.getRules);

  useEffect(() => {
    execute();
  }, [execute]);

  return { rules: data, loading, error, refetch: execute };
};

export const useRoles = () => {
  const { data, loading, error, execute } = useApi(roleApi.getRoles);

  useEffect(() => {
    execute();
  }, [execute]);

  return { roles: data, loading, error, refetch: execute };
};

export const useUploadHistory = () => {
  const { data, loading, error, execute } = useApi(uploadApi.getUploadHistory);

  useEffect(() => {
    execute();
    const intervalId = setInterval(execute, 10000); // Poll every 10s for upload status
    return () => clearInterval(intervalId);
  }, [execute]);

  return { history: data, loading, error, refetch: execute };
};
