import { authApi } from '../api/authApi';
import { tokenService } from './tokenService';

export const authService = {
  login: async (username, password) => {
    try {
      const data = await authApi.login({ username, password });
      // The API response returns { refresh, access, role, username }
      if (data.access) {
        tokenService.setTokens(data.access, data.refresh);
        tokenService.setUsername(data.username);
        tokenService.setRole(data.role);
      }
      return data;
    } catch (error) {
      throw error;
    }
  },

  logout: async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout error', error);
    } finally {
      tokenService.clearAuth();
      window.location.href = '/login';
    }
  },

  isAuthenticated: () => {
    return !!tokenService.getToken();
  },

  registerUser: async (payload) => {
    try {
      const data = await authApi.registerUser(payload);
      return data;
    } catch (error) {
      throw error;
    }
  }
};
