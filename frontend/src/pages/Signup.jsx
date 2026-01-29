import React, { useState } from 'react';
import API_BASE_URL from '../utils/apiConfig';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { handleGoogleLogin } from '../utils/oauthService';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID_HERE';

const Signup = ({ onSignupSuccess, onNavigateToLogin }) => {
  const [step, setStep] = useState('details'); // details, interests, confirmation
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    interests: [],
    isOrganiser: false,
    termsAccepted: false
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const interests = [
    'Entertainment',
    'Educational & Business',
    'Cultural & Arts',
    'Sports & Fitness',
    'Technology & Innovation',
    'Travel & Adventure'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const validateStep1 = () => {
    if (!formData.firstName.trim()) {
      setError('First name is required');
      return false;
    }
    if (!formData.lastName.trim()) {
      setError('Last name is required');
      return false;
    }
    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address');
      return false;
    }
    if (!formData.password || formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    if (!formData.phone || formData.phone.length < 10) {
      setError('Please enter a valid phone number');
      return false;
    }
    return true;
  };

  const handleContinue = () => {
    if (validateStep1()) {
      setStep('interests');
    }
  };

  const handleSignup = async () => {
    if (!formData.termsAccepted) {
      setError('You must accept the terms and conditions');
      return;
    }

    setIsLoading(true);
    try {
      console.log('📡 Signing up...');
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          password: formData.password,
          isOrganiser: formData.isOrganiser
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Signup failed');
      }

      const data = await response.json();
      console.log('✅ Signup successful!');
      
      // Store user data but DON'T auto-login since they need approval (unless organiser)
      const userData = {
        id: data.user._id || Date.now(),
        name: data.user.name,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: data.user.email,
        phone: formData.phone,
        interests: formData.interests,
        isOrganiser: formData.isOrganiser,
        createdAt: new Date().toISOString(),
        needsApproval: !formData.isOrganiser,
        isApproved: formData.isOrganiser
      };
      localStorage.setItem('user', JSON.stringify(userData));
      setIsLoading(false);
      setStep('confirmation');
    } catch (err) {
      console.error('❌ Signup error:', err);
      setError('Signup failed: ' + err.message);
      setIsLoading(false);
    }
  };

  if (step === 'confirmation') {
    return (
      <div className="min-h-screen bg-black">
        {/* Header */}
        <header className="bg-gray-900 border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="text-2xl font-bold text-red-500">✨ Eventify</div>
          </div>
        </header>

        {/* Confirmation */}
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
          <div className="w-full max-w-md bg-gradient-to-b from-gray-900 to-gray-950 border border-gray-800 rounded-2xl shadow-2xl p-8 text-center">
            {formData.isOrganiser ? (
              <>
                <div className="text-6xl mb-4">🎪</div>
                <h1 className="text-3xl font-bold text-white mb-4">Welcome, Organiser!</h1>
                <p className="text-gray-400 mb-2">Your organiser account has been created successfully.</p>
                <p className="text-gray-400 mb-8">Email: <span className="font-semibold text-white">{formData.email}</span></p>

                <div className="bg-blue-900/20 border-2 border-blue-800 rounded-lg p-4 mb-8">
                  <p className="text-sm text-blue-400 font-semibold">
                    <span className="text-lg">✅</span> Ready to Go!
                  </p>
                  <p className="text-xs text-blue-400 mt-2">
                    You can now log in and start creating and managing events on Eventify immediately.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="text-6xl mb-4">✅</div>
                <h1 className="text-3xl font-bold text-white mb-4">Account Created!</h1>
                <p className="text-gray-400 mb-2">Your account has been successfully created.</p>
                <p className="text-gray-400 mb-8">Email: <span className="font-semibold text-white">{formData.email}</span></p>

                <div className="bg-green-900/20 border-2 border-green-800 rounded-lg p-4 mb-8">
                  <p className="text-sm text-green-400 font-semibold">
                    <span className="text-lg">✅</span> Ready to Use!
                  </p>
                  <p className="text-xs text-green-400 mt-2">
                    You can now log in and start discovering amazing events on Eventify.
                  </p>
                </div>
              </>
            )}

            <button
              onClick={() => onNavigateToLogin()}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-red-600/50 transition-all"
            >
              🔐 Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-2xl font-bold text-red-500">✨ Eventify</div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4 py-12">
        <div className="w-full max-w-2xl">
          {/* Step Indicator */}
          <div className="mb-8">
            <div className="flex justify-center items-center gap-4">
              <div className={`flex items-center gap-2 ${step === 'details' || step === 'interests' ? 'opacity-100' : 'opacity-50'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${step === 'details' || step === 'interests' ? 'bg-red-600' : 'bg-gray-600'}`}>
                  1
                </div>
                <span className="font-semibold text-white hidden sm:inline">Basic Info</span>
              </div>
              <div className="w-12 h-0.5 bg-gray-700"></div>
              <div className={`flex items-center gap-2 ${step === 'interests' ? 'opacity-100' : 'opacity-50'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${step === 'interests' ? 'bg-red-600' : 'bg-gray-600'}`}>
                  2
                </div>
                <span className="font-semibold text-white hidden sm:inline">Interests</span>
              </div>
            </div>
          </div>

          {/* Card */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-8">
            {step === 'details' && (
              <>
                {/* Title */}
                <h1 className="text-3xl font-bold text-white mb-2">Create Your Account</h1>
                <p className="text-gray-400 mb-8">Join Eventify and discover amazing events</p>

                {/* Error Message */}
                {error && (
                  <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 mb-6">
                    <p className="text-red-400 font-semibold text-sm">❌ {error}</p>
                  </div>
                )}

                {/* Form */}
                <form className="space-y-4">
                  {/* Name Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        placeholder="John"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                      />
                    </div>
                  </div>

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

                  {/* Phone Input */}
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Phone Number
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

                  {/* Password Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      <p className="text-xs text-gray-400 mt-1">Minimum 8 characters</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        name="confirmPassword"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  {/* Continue Button */}
                  <button
                    type="button"
                    onClick={handleContinue}
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all mt-6"
                  >
                    Continue
                  </button>
                </form>

                {/* Login Link */}
                <p className="text-center text-gray-400 mt-8">
                  Already have an account?{' '}
                  <button
                    onClick={onNavigateToLogin}
                    className="text-red-500 font-bold hover:text-red-400 transition"
                  >
                    Sign In
                  </button>
                </p>

                {/* Divider */}
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-700"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-gray-900 text-gray-400">Or sign up with</span>
                  </div>
                </div>

                {/* Social Signup */}
                <div>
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
                            createdAt: new Date().toISOString()
                          };
                          localStorage.setItem('user', JSON.stringify(userData));
                          setIsLoading(false);
                          setStep('confirmation');
                          onSignupSuccess(userData);
                        } catch (err) {
                          setError('Google signup failed. Please try again.');
                          setIsLoading(false);
                        }
                      }}
                      onError={() => {
                        setError('Google signup failed');
                      }}
                      render={(renderProps) => (
                        <button
                          onClick={renderProps.onClick}
                          disabled={renderProps.disabled}
                          className="w-full py-3 border border-gray-700 bg-gray-800 hover:bg-gray-700 rounded-lg transition font-semibold text-white flex items-center justify-center gap-2"
                        >
                          <span className="text-lg">🔵</span> Google Sign Up
                        </button>
                      )}
                    />
                  </GoogleOAuthProvider>
                </div>
              </>
            )}

            {step === 'interests' && (
              <>
                {/* Title */}
                <h1 className="text-3xl font-bold text-white mb-2">What interests you?</h1>
                <p className="text-gray-400 mb-8">Select at least one category to get personalized recommendations</p>

                {/* Error Message */}
                {error && (
                  <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 mb-6">
                    <p className="text-red-400 font-semibold text-sm">❌ {error}</p>
                  </div>
                )}

                {/* Interest Selection */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {interests.map((interest) => (
                    <button
                      key={interest}
                      onClick={() => handleInterestToggle(interest)}
                      className={`p-4 rounded-lg border-2 transition font-semibold text-center ${
                        formData.interests.includes(interest)
                          ? 'border-red-600 bg-red-600/20 text-red-400'
                          : 'border-gray-700 bg-gray-800 text-gray-300 hover:border-red-500'
                      }`}
                    >
                      {formData.interests.includes(interest) ? '✓ ' : ''}{interest}
                    </button>
                  ))}
                </div>

                {/* Terms Checkbox */}
                <div className="mb-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.termsAccepted}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        termsAccepted: e.target.checked
                      }))}
                      className="w-4 h-4 rounded mt-1 cursor-pointer bg-gray-800 border-gray-700 text-red-500"
                    />
                    <span className="text-sm text-gray-300">
                      I agree to Eventify's <a href="#terms" className="text-red-500 font-semibold hover:text-red-400 transition">Terms of Service</a> and <a href="#privacy" className="text-red-500 font-semibold hover:text-red-400 transition">Privacy Policy</a>
                    </span>
                  </label>
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={() => setStep('details')}
                    className="flex-1 border-2 border-gray-700 text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={handleSignup}
                    disabled={isLoading || formData.interests.length === 0}
                    className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-red-600/50 transition-all disabled:opacity-50"
                  >
                    {isLoading ? '⏳ Creating Account...' : '✨ Create Account'}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Footer Text */}
          <div className="text-center mt-8 text-gray-600 text-sm">
            <p>🔒 Your data is secure and encrypted</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
