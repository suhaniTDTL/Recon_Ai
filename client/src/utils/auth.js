/**
 * Authentication Utility
 * 
 * Provides access to stored authentication tokens and headers
 * for secure API communications.
 */

// 6. Authentication utility to get access token
export const getAccessToken = () => {
  const token = localStorage.getItem("accessToken");
  return token;
};

// 7. Get Authorization header for protected APIs
export const getAuthHeaders = () => {
  const token = getAccessToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { "Authorization": `Bearer ${token}` } : {})
  };
};
