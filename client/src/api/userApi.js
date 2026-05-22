import api from './axios';

let usersPromise = null;

export const userApi = {
  getUsers: async () => {
    if (usersPromise) {
      return usersPromise;
    }

    usersPromise = (async () => {
      try {
        const token = localStorage.getItem('accessToken');
        
        // Redirect to login if token is missing
        if (!token) {
          window.location.href = '/login';
          throw new Error('No access token available');
        }

        const baseUrl = import.meta.env.VITE_API_BASE_URL || '';
        const formattedBaseUrl = baseUrl ? (baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`) : '';
        const response = await fetch(
          `${formattedBaseUrl}api/accounts/users/`,
          {
            method: "GET",
            headers: {
              "Authorization": `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        // Redirect to login on 401 Unauthorized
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
          throw new Error(errorData.detail || errorData.message || 'Failed to fetch users');
        }

        return await response.json();
      } finally {
        usersPromise = null;
      }
    })();

    return usersPromise;
  },
  createUser: async (userData) => {
    const response = await api.post('/users', userData);
    return response.data;
  },
  updateUser: async (id, userData) => {
    const response = await api.put(`/users/${id}`, userData);
    return response.data;
  },
  deleteUser: async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  }
};
