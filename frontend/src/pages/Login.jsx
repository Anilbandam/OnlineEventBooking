import React, { useState, useEffect } from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { handleGoogleLogin } from '../utils/oauthService';
import { sendOTP, verifyOTP, resendOTP } from '../utils/otpService';
import API_BASE_URL from '../utils/apiConfig';
import Navbar from '../components/Navbar';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID_HERE';

const Login = ({ onLoginSuccess, onNavigateToSignup, onNavigateToAdminDashboard, user }) => {
  useEffect(() => {
    // Prevent admins from accessing the user login page
    if (user && user.isAdmin) {
      onNavigateToAdminDashboard();
    }
  }, [user, onNavigateToAdminDashboard]);
  
  const [loginMethod, setLoginMethod] = useState('email'); // 'email' or 'otp'
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    phone: ''
  });
  const [otpData, setOtpData] = useState({
    otp: '',
    phone: ''
  });
  const [otpStep, setOtpStep] = useState(false); // false: enter phone, true: enter OTP
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);

  // OTP Timer effect
  useEffect(() => {
    if (otpTimer > 0) {
      const timer = setTimeout(() => setOtpTimer(otpTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [otpTimer]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleOTPChange = (e) => {
    const { name, value } = e.target;
    setOtpData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (!formData.phone || formData.phone.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    setIsLoading(true);
    try {
      await sendOTP(formData.phone);
      setOtpData({ otp: '', phone: formData.phone });
      setOtpStep(true);
      setOtpTimer(120); // 2 minutes
      setError('');
      console.log('✅ OTP sent successfully!');
    } catch (err) {
      console.error('❌ Send OTP error:', err);
      setError('Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    if (!otpData.otp || otpData.otp.length < 4) {
      setError('Please enter a valid OTP');
      return;
    }

    setIsLoading(true);
    try {
      const result = await verifyOTP(otpData.phone, otpData.otp);
      
      // Parse name into firstName and lastName
      const nameParts = (result.user.name || '').split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';

      const userData = {
        id: result.user._id,
        email: result.user.email,
        name: result.user.name,
        firstName: firstName,
        lastName: lastName,
        phone: result.user.phone,
        interests: result.user.interests || [],
        token: result.token,
        isOrganiser: result.user.isOrganiser,
        isApproved: result.user.isApproved,
        createdAt: result.user.createdAt || new Date().toISOString(),
        loginTime: new Date().toISOString()
      };

      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('authToken', result.token);
      
      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      }
      
      setIsLoading(false);
      setError('');
      onLoginSuccess(userData);
    } catch (err) {
      console.error('❌ Verify OTP error:', err);
      setError('Invalid OTP. Please try again.');
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    try {
      await resendOTP(otpData.phone);
      setOtpTimer(120);
      setError('');
      console.log('✅ OTP resent successfully!');
    } catch (err) {
      console.error('❌ Resend OTP error:', err);
      setError('Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoBack = () => {
    setOtpStep(false);
    setOtpData({ otp: '', phone: '' });
    setFormData({ ...formData, phone: '' });
    setError('');
    setOtpTimer(0);
  };

  const validateForm = () => {
    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address');
      return false;
    }
    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      console.log('🔐 Attempting login...');
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        setError(errorData.message || 'Login failed');
        setIsLoading(false);
        return;
      }

      const { token, user } = await response.json();
      console.log('✅ Login successful!');

      // Parse name into firstName and lastName
      const nameParts = (user.name || '').split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';

      const userData = {
        id: user._id,
        email: user.email,
        name: user.name,
        firstName: firstName,
        lastName: lastName,
        phone: user.phone || '',
        interests: user.interests || [],
        token: token,
        isOrganiser: user.isOrganiser,
        isApproved: user.isApproved,
        createdAt: user.createdAt || new Date().toISOString(),
        loginTime: new Date().toISOString()
      };

      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('authToken', token);
      
      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      }
      
      setIsLoading(false);
      setError('');
      onLoginSuccess(userData);
    } catch (err) {
      console.error('❌ Login error:', err);
      setError('Login failed. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-2xl font-bold text-red-500">✨ Eventify</div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4 py-8">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-gradient-to-b from-gray-900 to-gray-950 border border-gray-800 rounded-2xl shadow-2xl p-8">
            {/* Title */}
            <h1 className="text-4xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-gray-400 mb-8">Sign in to book amazing events</p>
            
            {/* Error Message */}
            {error && (
              <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 mb-6">
                <p className="text-red-400 text-sm">❌ {error}</p>
              </div>
            )}

            {/* Login Method Tabs */}
            {!otpStep && (
              <div className="flex gap-2 mb-8">
                <button
                  type="button"
                  onClick={() => { setLoginMethod('email'); setError(''); }}
                  className={`flex-1 py-3 rounded-lg font-semibold transition ${
                    loginMethod === 'email'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  📧 Email
                </button>
                <button
                  type="button"
                  onClick={() => { setLoginMethod('otp'); setError(''); }}
                  className={`flex-1 py-3 rounded-lg font-semibold transition ${
                    loginMethod === 'otp'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  📱 OTP
                </button>
              </div>
            )}

            {/* Email Login Form */}
            {loginMethod === 'email' && !otpStep && (
              <form onSubmit={handleLogin} className="space-y-5">
                {/* Email Input */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  />
                </div>

                {/* Password Input */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  />
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex justify-between items-center pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded bg-gray-800 border-gray-700 text-red-500 cursor-pointer"
                    />
                    <span className="text-sm text-gray-300">Remember me</span>
                  </label>
                  <a href="#forgot" className="text-sm text-red-500 hover:text-red-400 font-semibold transition">
                    Forgot password?
                  </a>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-bold hover:from-red-700 hover:to-red-800 transition-all mt-6 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-red-600/50"
                >
                  {isLoading ? '⏳ Signing in...' : '🔐 Sign In'}
                </button>
              </form>
            )}

            {/* OTP Login Form - Phone Input */}
            {loginMethod === 'otp' && !otpStep && (
              <form onSubmit={handleSendOTP} className="space-y-5">
                {/* Phone Input */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  />
                </div>

                {/* Send OTP Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-bold hover:from-red-700 hover:to-red-800 transition-all mt-6 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-red-600/50"
                >
                  {isLoading ? '⏳ Sending OTP...' : '📨 Send OTP'}
                </button>
              </form>
            )}

            {/* OTP Verification Form */}
            {otpStep && (
              <form onSubmit={handleVerifyOTP} className="space-y-5">
                {/* OTP Input */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Enter OTP
                  </label>
                  <p className="text-xs text-gray-400 mb-3">OTP sent to {otpData.phone}</p>
                  <input
                    type="text"
                    name="otp"
                    placeholder="000000"
                    maxLength="6"
                    value={otpData.otp}
                    onChange={handleOTPChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition text-center text-2xl tracking-widest"
                  />
                </div>

                {/* Timer */}
                <div className="text-center">
                  {otpTimer > 0 ? (
                    <p className="text-sm text-gray-400">Expires in {otpTimer}s</p>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendOTP}
                      disabled={isLoading}
                      className="text-sm text-red-500 hover:text-red-400 font-semibold transition disabled:opacity-50"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>

                {/* Verify Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-bold hover:from-red-700 hover:to-red-800 transition-all mt-6 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-red-600/50"
                >
                  {isLoading ? '⏳ Verifying...' : '✓ Verify OTP'}
                </button>

                {/* Go Back Button */}
                <button
                  type="button"
                  onClick={handleGoBack}
                  disabled={isLoading}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition disabled:opacity-50"
                >
                  ← Back
                </button>
              </form>
            )}

            {/* Divider */}
            {!otpStep && (
              <>
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-700"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-gray-900 text-gray-400">Or continue with</span>
                  </div>
                </div>

                {/* Social Login - Google Only */}
                <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                  <GoogleLogin
                    onSuccess={async (credentialResponse) => {
                      try {
                        setIsLoading(true);
                        const result = await handleGoogleLogin(credentialResponse);
                        const userData = {
                          id: result.user._id,
                          name: result.user.name,
                          email: result.user.email,
                          avatar: result.user.avatar,
                          provider: 'google',
                          loginTime: new Date().toISOString()
                        };
                        localStorage.setItem('user', JSON.stringify(userData));
                        setIsLoading(false);
                        onLoginSuccess(userData);
                      } catch (err) {
                        setError('Google login failed. Please try again.');
                        setIsLoading(false);
                      }
                    }}
                    onError={() => {
                      setError('Google login failed');
                    }}
                    render={(renderProps) => (
                      <button
                        onClick={renderProps.onClick}
                        disabled={renderProps.disabled}
                        className="w-full py-3 border border-gray-700 bg-gray-800 hover:bg-gray-700 rounded-lg transition font-semibold text-white flex items-center justify-center gap-2"
                      >
                        <span className="text-lg">🔵</span> Google
                      </button>
                    )}
                  />
                </GoogleOAuthProvider>
              </>
            )}

            {/* Sign Up Link */}
            {!otpStep && (
              <p className="text-center text-gray-400 mt-8">
                Don't have an account?{' '}
                <button
                  onClick={onNavigateToSignup}
                  className="text-red-500 font-bold hover:text-red-400 transition"
                >
                  Sign Up
                </button>
              </p>
            )}
          </div>

          {/* Footer Text */}
          <div className="text-center mt-8 text-gray-500 text-sm space-y-1">
            <p>🔒 Your data is secure and encrypted</p>
            <p>By signing in, you agree to our Terms of Service</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
