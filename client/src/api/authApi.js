import api from './axios';

export const authApi = {
  login: async (credentials) => {
    const { username, password } = credentials;
    const baseUrl = import.meta.env.VITE_API_BASE_URL || '';
    const formattedBaseUrl = baseUrl ? (baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`) : '';
    const loginUrl = `${formattedBaseUrl}api/accounts/login/`;

    // Send a POST request to the API using fetch
    const response = await fetch(
      loginUrl,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.detail || errorData.message || 'Invalid credentials or connection error';
      const error = new Error(errorMessage);
      error.response = { data: errorData };
      throw error;
    }

    const data = await response.json();
    // Success response format: { refresh: "jwt_refresh_token", access: "jwt_access_token" }

    // Deduce username and role for local authorization if not inside decoded token
    let role = 'Super Admin';
    const lowerUsername = username?.toLowerCase() || '';
    if (lowerUsername.includes('finance')) role = 'Finance';
    else if (lowerUsername.includes('ops') || lowerUsername.includes('operations')) role = 'Operations';
    else if (lowerUsername.includes('audit')) role = 'Audit';
    else if (lowerUsername.includes('cxo')) role = 'CXO';

    try {
      const base64Url = data.access.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(window.atob(base64));

      return {
        access: data.access,
        refresh: data.refresh,
        username: payload.username || payload.email || username || 'AdminUser',
        role: payload.role || role
      };
    } catch (e) {
      return {
        access: data.access,
        refresh: data.refresh,
        username: username || 'AdminUser',
        role: role
      };
    }
  },
  logout: async () => {
    // Mock logout or clear session
    return { message: 'Logged out' };
  },
  getCurrentUser: async () => {
    const token = localStorage.getItem('accessToken');
    if (!token) return null;

    const username = localStorage.getItem('username') || 'AdminUser';
    const role = localStorage.getItem('userRole') || 'Super Admin';
    return { username, role };
  },
  registerUser: async (payload) => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || '';
    const formattedBaseUrl = baseUrl ? (baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`) : '';
    const response = await fetch(
      `${formattedBaseUrl}api/accounts/register/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: payload.username,
          email: payload.email,
          password: payload.password,
          employee_id: payload.employee_id,
          phone: payload.phone,
          role: Number(payload.role),
        }),
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMessage = data.detail || data.message || 'Registration failed';
      const error = new Error(errorMessage);
      error.response = { data };
      throw error;
    }

    return data;
  }
};

export const registerUser = async (payload) => {
  return await authApi.registerUser(payload);
};
