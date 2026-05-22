export const tokenService = {
  getToken: () => localStorage.getItem('accessToken'),
  getRefreshToken: () => localStorage.getItem('refreshToken'),
  setTokens: (accessToken, refreshToken) => {
    if (accessToken) localStorage.setItem('accessToken', accessToken);
    if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
  },
  removeTokens: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },
  getUsername: () => {
    return localStorage.getItem('username');
  },
  setUsername: (username) => {
    if (username) localStorage.setItem('username', username);
  },
  removeUsername: () => {
    localStorage.removeItem('username');
  },
  getRole: () => localStorage.getItem('userRole'),
  setRole: (role) => {
    if (role) localStorage.setItem('userRole', role);
  },
  clearAuth: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('username');
    localStorage.removeItem('userRole');
  }
};
