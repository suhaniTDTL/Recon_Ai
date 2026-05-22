import React, { createContext, useState, useEffect } from 'react';
import { tokenService } from '../services/tokenService';
import { authService } from '../services/authService';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [username, setUsername] = useState(null);
  const [role, setRole] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = () => {
      if (tokenService.getToken()) {
        setUsername(tokenService.getUsername());
        setRole(tokenService.getRole());
        setIsAuthenticated(true);
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = async (usernameInput, password) => {
    try {
      const data = await authService.login(usernameInput, password);
      setUsername(data.username);
      setRole(data.role);
      setIsAuthenticated(true);
      return data;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    await authService.logout();
    setUsername(null);
    setRole(null);
    setIsAuthenticated(false);
  };

  if (loading) {
    return null; // Or a loading spinner
  }

  return (
    <AuthContext.Provider value={{ username, role, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
