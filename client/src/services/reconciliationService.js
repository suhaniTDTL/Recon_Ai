export const reconciliationService = {
  getAllCases: async () => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      throw new Error('Unauthorized');
    }

    const response = await fetch(
      "https://tdtlworld.com/recon-backend/api/reconciliation/all-cases/",
      {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('userRole');
      localStorage.removeItem('username');
      throw new Error('Unauthorized');
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || errorData.detail || errorData.message || 'Failed to fetch reconciliation cases');
    }

    return await response.json();
  },

  getOpenCases: async () => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      throw new Error('Unauthorized');
    }

    const response = await fetch(
      "https://tdtlworld.com/recon-backend/api/reconciliation/open-cases/",
      {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (response.status === 401 || response.status === 403) {
      const errorData = await response.json().catch(() => ({}));
      if (errorData.detail === "You do not have permission to perform this action." || response.status === 403) {
        throw new Error("You do not have permission to view open cases");
      }
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('userRole');
      localStorage.removeItem('username');
      throw new Error('Unauthorized');
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || errorData.detail || errorData.message || 'Failed to fetch open cases');
    }

    return await response.json();
  },

  getCaseDetails: async (caseId) => {
    const token = localStorage.getItem('accessToken');
    if (!token) throw new Error('Unauthorized');

    const response = await fetch(
      "https://tdtlworld.com/recon-backend/api/reconciliation/case/" + caseId + "/",
      {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (response.status === 401 || response.status === 403) {
      throw new Error('Unauthorized');
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || errorData.detail || 'Failed to fetch case details');
    }

    return await response.json();
  },

  resolveCase: async (payload) => {
    const token = localStorage.getItem('accessToken');
    if (!token) throw new Error('Unauthorized');

    const response = await fetch(
      "https://tdtlworld.com/recon-backend/api/reconciliation/resolve/",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload)
      }
    );

    if (response.status === 401 || response.status === 403) {
      throw new Error('Unauthorized');
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || errorData.detail || 'Failed to resolve case');
    }

    return await response.json();
  }
};
