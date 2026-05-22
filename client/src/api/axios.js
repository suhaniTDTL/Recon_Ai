import axios from 'axios';
import { tokenService } from '../services/tokenService';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL,
  timeout: 30000,
});

api.interceptors.request.use(
  (config) => {
    const token = tokenService.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // Handle Network Errors or Timeouts
    if (!error.response) {
      console.error('Network Error or Timeout:', error.message);
      // Could show global toast notification here
      return Promise.reject(error);
    }

    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = tokenService.getRefreshToken();
        if (refreshToken) {
          const res = await axios.post(`${baseURL}auth/refresh`, { refreshToken });
          if (res.data.token) {
            tokenService.setTokens(res.data.token, res.data.refreshToken);
            api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
            return api(originalRequest);
          }
        }
      } catch (refreshError) {
        tokenService.clearAuth();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
      tokenService.clearAuth();
      window.location.href = '/login';
    }
    
    if (error.response.status === 403) {
      console.error('Forbidden access:', error.response.data);
      // Could trigger a forbidden page redirect or toast
    }

    if (error.response.status >= 500) {
      console.error('Server error:', error.response.data);
      // Could trigger a server error toast
    }

    return Promise.reject(error);
  }
);

export default api;
