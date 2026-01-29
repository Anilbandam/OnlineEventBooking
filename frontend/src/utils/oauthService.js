const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Handle Google OAuth login
 * @param {Object} credentialResponse - Response from Google OAuth
 * @returns {Promise<Object>} - User data and token
 */
export const handleGoogleLogin = async (credentialResponse) => {
  try {
    if (!credentialResponse || !credentialResponse.credential) {
      throw new Error('Invalid credential response from Google');
    }

    const response = await fetch(`${API_BASE_URL}/auth/google`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        token: credentialResponse.credential,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.message || `HTTP ${response.status}: Google login failed`;
      console.error('❌ Google login HTTP error:', response.status, errorMessage);
      throw new Error(errorMessage);
    }

    const data = await response.json();
    
    if (!data.token || !data.user) {
      throw new Error('Invalid response from Google login endpoint');
    }
    
    // Store token and user data with consistent key names
    localStorage.setItem('authToken', data.token);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    
    console.log('✅ Google login successful:', data.user.email);
    return data;
  } catch (error) {
    console.error('❌ Google login error:', error.message || error);
    throw error;
  }
};

/**
 * Get stored authentication token
 * @returns {String|null} - JWT token or null if not found
 */
export const getAuthToken = () => {
  return localStorage.getItem('token');
};

/**
 * Get stored user data
 * @returns {Object|null} - User object or null if not found
 */
export const getStoredUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

/**
 * Clear authentication data
 */
export const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('rememberMe');
};
