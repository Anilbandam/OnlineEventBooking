const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Send OTP to mobile number
 * @param {string} phone - Phone number to send OTP
 * @returns {Promise<Object>} - Response with requestId
 */
export const sendOTP = async (phone) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/send-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phone }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to send OTP');
    }

    const data = await response.json();
    
    // Log demo OTP to console in development
    if (data.demo_otp) {
      console.log(`✅ OTP sent! Demo OTP for testing: ${data.demo_otp}`);
      console.log('📌 Check browser console above for the OTP code to enter');
    }
    
    return data;
  } catch (error) {
    console.error('Send OTP error:', error);
    throw error;
  }
};

/**
 * Verify OTP
 * @param {string} phone - Phone number
 * @param {string} otp - OTP code
 * @returns {Promise<Object>} - User data and token
 */
export const verifyOTP = async (phone, otp) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phone, otp }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Invalid OTP');
    }

    const data = await response.json();
    
    // Store token and user data
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    
    return data;
  } catch (error) {
    console.error('Verify OTP error:', error);
    throw error;
  }
};

/**
 * Resend OTP
 * @param {string} phone - Phone number
 * @returns {Promise<Object>} - Response with new request
 */
export const resendOTP = async (phone) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/resend-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phone }),
    });

    if (!response.ok) {
      throw new Error('Failed to resend OTP');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Resend OTP error:', error);
    throw error;
  }
};
