import api from './axios';

let summaryPromise = null;
let systemSummaryPromise = null;

export const dashboardApi = {
  getSystemSummary: async () => {
    if (systemSummaryPromise) {
      return systemSummaryPromise;
    }

    systemSummaryPromise = (async () => {
      try {
        const token = localStorage.getItem('accessToken');
        
        if (!token) {
          window.location.href = '/login';
          throw new Error('No access token available');
        }

        const baseUrl = import.meta.env.VITE_API_BASE_URL || '';
        const formattedBaseUrl = baseUrl ? (baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`) : '';
        const response = await fetch(
          `${formattedBaseUrl}api/dashboard/system-summary/`,
          {
            method: "GET",
            headers: {
              "Authorization": `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (response.status === 401) {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          localStorage.removeItem('username');
          localStorage.removeItem('userRole');
          window.location.href = '/login';
          throw new Error('Unauthorized');
        }

        if (response.status === 403) {
          throw new Error('You do not have permission to access this dashboard');
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.detail || errorData.message || 'Failed to fetch system summary');
        }

        return await response.json();
      } finally {
        systemSummaryPromise = null;
      }
    })();

    return systemSummaryPromise;
  },
  getDashboardSummary: async () => {
    if (summaryPromise) {
      return summaryPromise;
    }

    summaryPromise = (async () => {
      try {
        const token = localStorage.getItem('accessToken');
        
        if (!token) {
          window.location.href = '/login';
          throw new Error('No access token available');
        }

        const baseUrl = import.meta.env.VITE_API_BASE_URL || '';
        const formattedBaseUrl = baseUrl ? (baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`) : '';
        const response = await fetch(
          `${formattedBaseUrl}api/dashboard/summary/`,
          {
            method: "GET",
            headers: {
              "Authorization": `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (response.status === 401) {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          localStorage.removeItem('username');
          localStorage.removeItem('userRole');
          window.location.href = '/login';
          throw new Error('Unauthorized');
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.detail || errorData.message || 'Failed to fetch dashboard summary');
        }

        return await response.json();
      } finally {
        summaryPromise = null;
      }
    })();

    return summaryPromise;
  },
  getAdminDashboard: async () => {
    const response = await api.get('/dashboard/admin');
    return response.data;
  },
  getAuditDashboard: async () => {
    const response = await api.get('/dashboard/audit');
    return response.data;
  },
  getFinanceDashboard: async () => {
    const response = await api.get('/dashboard/finance');
    return response.data;
  },
  getOpsDashboard: async () => {
    const response = await api.get('/dashboard/ops');
    return response.data;
  }
};
