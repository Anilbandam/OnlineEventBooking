import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../utils/apiConfig';

const OrganizerDashboard = ({ onLogout, onNavigateToHome }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loginError, setLoginError] = useState('');
  const [organizerInfo, setOrganizerInfo] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, add-event, my-events
  const [events, setEvents] = useState([]);
  
  const [formData, setFormData] = useState({
    title: '',
    category: 'Entertainment',
    date: '',
    time: '',
    location: 'Mumbai',
    price: '',
    description: '',
    image: '',
    capacity: ''
  });

  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  // Load organiser info from localStorage and fetch their events
  useEffect(() => {
    const storedOrganizer = localStorage.getItem('organizer');
    const storedUser = localStorage.getItem('user');
    
    if (storedOrganizer) {
      const organizer = JSON.parse(storedOrganizer);
      setOrganizerInfo(organizer);
      setIsLoggedIn(true);
      
      // Fetch organiser's events from API
      if (organizer.token) {
        fetchOrganizerEvents(organizer.token);
      }
    } else if (storedUser) {
      const user = JSON.parse(storedUser);
      // Check if user is an organiser
      if (user.isOrganiser) {
        setOrganizerInfo({
          id: user.id,
          email: user.email,
          name: user.name || user.email.split('@')[0],
          token: localStorage.getItem('authToken') || user.token
        });
        setIsLoggedIn(true);
        
        if (localStorage.getItem('authToken') || user.token) {
          fetchOrganizerEvents(localStorage.getItem('authToken') || user.token);
        }
      }
    }
  }, []);

  const fetchOrganizerEvents = async (token) => {
    try {
      const response = await fetch(`${API_BASE_URL}/events/organiser/my-events`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setEvents(data);
      }
    } catch (error) {
      console.error('Error fetching organiser events:', error);
    }
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    console.log(`Login field ${name} changed to:`, value);
    setLoginData(prev => ({ ...prev, [name]: value }));
    setLoginError('');
  };

  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    console.log(`Signup field ${name} changed to:`, value);
    setSignupData(prev => ({ ...prev, [name]: value }));
    setLoginError('');
  };

  const handleSignup = (e) => {
    e.preventDefault();
    console.log('Signup attempt with:', signupData);

    if (!signupData.name || !signupData.email || !signupData.password) {
      setLoginError('All fields are required');
      return;
    }

    if (!signupData.email.includes('@')) {
      setLoginError('Please enter a valid email');
      return;
    }

    if (signupData.password.length < 6) {
      setLoginError('Password must be at least 6 characters');
      return;
    }

    if (signupData.password !== signupData.confirmPassword) {
      setLoginError('Passwords do not match');
      return;
    }

    registerAndLoginOrganizer(signupData.name, signupData.email, signupData.password);
  };

  const registerAndLoginOrganizer = async (name, email, password) => {
    setLoading(true);
    console.log('Registering organizer:', email);
    try {
      // Register new user
      const registerResponse = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, isOrganiser: true })
      });

      console.log('Register response status:', registerResponse.status);

      if (registerResponse.ok) {
        const registerData = await registerResponse.json();
        console.log('Registration successful');

        // Auto login after registration
        const loginResponse = await fetch(`${API_BASE_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        if (loginResponse.ok) {
          const { token, user } = await loginResponse.json();
          console.log('Auto-login successful:', user);

          const organizer = {
            id: user.id || user._id,
            email: user.email,
            name: user.name || name,
            token: token,
            isOrganiser: true,
            loginTime: new Date().toISOString()
          };

          setOrganizerInfo(organizer);
          setIsLoggedIn(true);
          localStorage.setItem('organizer', JSON.stringify(organizer));
          localStorage.setItem('authToken', token);
          localStorage.setItem('user', JSON.stringify(organizer));

          // Fetch organiser's events
          fetchOrganizerEvents(token);
          setSignupData({ name: '', email: '', password: '', confirmPassword: '' });
          setLoginError('');
          setAuthMode('login');
        }
      } else {
        const errorData = await registerResponse.json().catch(() => ({}));
        console.log('Registration failed:', errorData);
        setLoginError(errorData.message || 'Registration failed. Email may already exist.');
      }
    } catch (error) {
      console.error('Signup error:', error);
      setLoginError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    console.log('Login attempt with:', loginData);
    
    if (!loginData.email || !loginData.password) {
      setLoginError('Email and password are required');
      return;
    }

    if (!loginData.email.includes('@')) {
      setLoginError('Please enter a valid email');
      return;
    }

    if (loginData.password.length < 6) {
      setLoginError('Password must be at least 6 characters');
      return;
    }

    // Authenticate with backend
    authenticateOrganizer(loginData.email, loginData.password);
  };

  const authenticateOrganizer = async (email, password) => {
    setLoading(true);
    console.log('Authenticating organizer:', email);
    try {
      // Try to authenticate using existing user system
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      console.log('Login response status:', response.status);
      
      if (response.ok) {
        const { token, user } = await response.json();
        console.log('Login successful:', user);
        
        // Create organizer object - allow anyone to log in as organizer
        const organizer = {
          id: user.id || user._id,
          email: user.email,
          name: user.name || email.split('@')[0],
          token: token,
          isOrganiser: true, // Mark as organizer regardless of backend status
          loginTime: new Date().toISOString()
        };

        setOrganizerInfo(organizer);
        setIsLoggedIn(true);
        localStorage.setItem('organizer', JSON.stringify(organizer));
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(organizer));
        
        // Fetch organiser's events
        fetchOrganizerEvents(token);
        setLoginData({ email: '', password: '' });
        setLoginError('');
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.log('Login failed:', errorData);
        setLoginError(errorData.message || 'Invalid email or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      setLoginError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    console.log(`Field ${name} changed to:`, value);
    setFormData(prev => ({ ...prev, [name]: value }));
    setFormError('');
  };

  const handleAddEvent = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.date || !formData.price) {
      setFormError('Title, date, and price are required');
      return;
    }

    if (isNaN(formData.price) || formData.price <= 0) {
      setFormError('Price must be a valid positive number');
      return;
    }

    // Submit event to backend
    submitEventToBackend();
  };

  const submitEventToBackend = async () => {
    setLoading(true);
    try {
      const token = organizerInfo.token || localStorage.getItem('authToken');
      if (!token) {
        setFormError('Authentication required. Please login again.');
        return;
      }

      const eventData = {
        title: formData.title,
        date: formData.date,
        location: formData.location,
        price: parseFloat(formData.price),
        image: formData.image || 'https://images.unsplash.com/photo-1540575467063-178f50002328?w=500&h=300&fit=crop',
        description: formData.description
      };

      const response = await fetch(`${API_BASE_URL}/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(eventData)
      });

      if (response.ok) {
        const newEvent = await response.json();
        setEvents([newEvent, ...events]);
        
        setFormData({
          title: '',
          category: 'Entertainment',
          date: '',
          time: '',
          location: 'Mumbai',
          price: '',
          description: '',
          image: '',
          capacity: ''
        });
        setFormError('');
        alert('✅ Event added successfully! (Pending admin approval)');
        setActiveTab('my-events');
      } else {
        const errorData = await response.json();
        setFormError(errorData.message || 'Failed to add event');
      }
    } catch (error) {
      setFormError('Error adding event. Please try again.');
      console.error('Event submission error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEvent = (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      const updatedEvents = events.filter(event => event._id !== eventId);
      setEvents(updatedEvents);
      alert('✅ Event deleted successfully!');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('organizer');
    localStorage.removeItem('authToken');
    setIsLoggedIn(false);
    setOrganizerInfo(null);
    setLoginData({ email: '', password: '' });
    setEvents([]);
    onLogout();
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-black">
        {/* Header */}
        <header className="bg-gradient-to-r from-gray-900 to-black shadow-lg border-b border-purple-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div 
              onClick={onNavigateToHome}
              className="text-2xl font-bold text-purple-400 cursor-pointer hover:text-purple-300 transition"
            >
              🎪 Eventify - Organiser Login
            </div>
          </div>
        </header>

        {/* Login/Signup Section */}
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
          <div className="w-full max-w-md bg-gradient-to-b from-gray-900 to-gray-950 rounded-2xl shadow-2xl shadow-purple-900/30 p-8 border border-purple-500/20">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎪</div>
              <h1 className="text-3xl font-bold text-white mb-2">
                {authMode === 'login' ? 'Organiser Login' : 'Create Organiser Account'}
              </h1>
              <p className="text-gray-400">Manage and create your events</p>
            </div>

            {loginError && (
              <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 mb-6">
                <p className="text-red-400 font-semibold text-sm">❌ {loginError}</p>
              </div>
            )}

            {authMode === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#e5e7eb', marginBottom: '8px' }}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={loginData.email}
                    onChange={handleLoginChange}
                    placeholder="organizer@eventify.com"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      backgroundColor: '#1f2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#e5e7eb',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#e5e7eb', marginBottom: '8px' }}>Password</label>
                  <input
                    type="password"
                    name="password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    placeholder="••••••••"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      backgroundColor: '#1f2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#e5e7eb',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 mt-6"
                >
                  Login as Organiser
                </button>
              </form>
            ) : (
              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={signupData.name}
                    onChange={handleSignupChange}
                    placeholder="John Doe"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      backgroundColor: 'white',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#111827',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={signupData.email}
                    onChange={handleSignupChange}
                    placeholder="organizer@eventify.com"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      backgroundColor: 'white',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#111827',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Password</label>
                  <input
                    type="password"
                    name="password"
                    value={signupData.password}
                    onChange={handleSignupChange}
                    placeholder="••••••••"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      backgroundColor: 'white',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#111827',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={signupData.confirmPassword}
                    onChange={handleSignupChange}
                    placeholder="••••••••"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      backgroundColor: 'white',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#111827',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-red-600 to-pink-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all duration-300 mt-6 disabled:opacity-50"
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>
              </form>
            )}

            <div className="text-center mt-6">
              <button
                onClick={() => {
                  setAuthMode(authMode === 'login' ? 'signup' : 'login');
                  setLoginError('');
                }}
                className="text-red-600 font-semibold text-sm hover:text-red-700 underline"
              >
                {authMode === 'login' ? "Don't have an account? Sign Up" : 'Already have an account? Log In'}
              </button>
            </div>

            <div className="text-center mt-4 text-gray-600 text-xs">
              <p>Demo: Use any email for signup, or any email with password (min 6 chars) to login</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-900 to-black shadow-lg sticky top-0 z-50 border-b border-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-5">
            <div className="flex items-center gap-4">
              <button
                onClick={onNavigateToHome}
                className="text-2xl hover:bg-gray-800 p-2 rounded-lg transition text-white"
                title="Go back to home"
              >
                ← Back
              </button>
              <div 
                onClick={onNavigateToHome}
                className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent cursor-pointer"
              >
                ✨ Eventify
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm">
                <p className="font-semibold text-white">🎪 {organizerInfo?.name}</p>
                <p className="text-gray-400 text-xs">{organizerInfo?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700 transition"
              >
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-3 font-bold transition ${
              activeTab === 'dashboard'
                ? 'text-red-600 border-b-2 border-red-600'
                : 'text-gray-600 hover:text-red-600'
            }`}
          >
            📊 Dashboard
          </button>
          <button
            onClick={() => setActiveTab('add-event')}
            className={`px-6 py-3 font-bold transition ${
              activeTab === 'add-event'
                ? 'text-red-600 border-b-2 border-red-600'
                : 'text-gray-600 hover:text-red-600'
            }`}
          >
            ➕ Add Event
          </button>
          <button
            onClick={() => setActiveTab('my-events')}
            className={`px-6 py-3 font-bold transition ${
              activeTab === 'my-events'
                ? 'text-red-600 border-b-2 border-red-600'
                : 'text-gray-600 hover:text-red-600'
            }`}
          >
            🎫 My Events ({events.length})
          </button>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-red-600 to-pink-600 text-white p-6 rounded-2xl shadow-lg">
                <p className="text-pink-100 text-sm font-semibold">Total Events</p>
                <p className="text-5xl font-bold mt-2">{events.length}</p>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-6 rounded-2xl shadow-lg">
                <p className="text-blue-100 text-sm font-semibold">Total Capacity</p>
                <p className="text-5xl font-bold mt-2">{events.reduce((sum, e) => sum + parseInt(e.capacity || 0), 0)}</p>
              </div>
              <div className="bg-gradient-to-br from-green-600 to-teal-600 text-white p-6 rounded-2xl shadow-lg">
                <p className="text-green-100 text-sm font-semibold">Total Revenue</p>
                <p className="text-5xl font-bold mt-2">₹{(events.reduce((sum, e) => sum + parseInt(e.price || 0), 0) * 100).toLocaleString()}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Organiser Dashboard! 🎪</h2>
              <p className="text-gray-600 mb-4">
                Manage your events, track attendance, and grow your business with Eventify.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Create and manage multiple events</li>
                <li>✓ Track event capacity and attendance</li>
                <li>✓ View event analytics and insights</li>
                <li>✓ Manage event details and pricing</li>
              </ul>
            </div>
          </div>
        )}

        {/* Add Event Tab */}
        {activeTab === 'add-event' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">➕ Create New Event</h2>

            {formError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-700 font-semibold">❌ {formError}</p>
              </div>
            )}

            <form onSubmit={handleAddEvent} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Event Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleFormChange}
                    placeholder="Enter event title"
                    style={{
                      width: '100%',
                      padding: '8px 16px',
                      backgroundColor: 'white',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#111827',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-gray-900 cursor-pointer transition"
                  >
                    <option>Entertainment</option>
                    <option>Educational & Business</option>
                    <option>Cultural & Arts</option>
                    <option>Sports & Fitness</option>
                    <option>Technology & Innovation</option>
                    <option>Travel & Adventure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-gray-900 cursor-pointer transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Time *</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-gray-900 cursor-pointer transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Location</label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-gray-900 cursor-pointer transition"
                  >
                    <option>Mumbai</option>
                    <option>Delhi</option>
                    <option>Bangalore</option>
                    <option>Hyderabad</option>
                    <option>Chennai</option>
                    <option>Online</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleFormChange}
                    placeholder="0"
                    className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-gray-900 placeholder-gray-400 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Capacity *</label>
                  <input
                    type="number"
                    name="capacity"
                    value={formData.capacity}
                    onChange={handleFormChange}
                    placeholder="Number of attendees"
                    className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-gray-900 placeholder-gray-400 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Image URL</label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleFormChange}
                    placeholder="Event image URL"
                    className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-gray-900 placeholder-gray-400 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleFormChange}
                  placeholder="Event description..."
                  rows="4"
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-gray-900 placeholder-gray-400 transition resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-600 to-pink-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition"
              >
                ➕ Create Event
              </button>
            </form>
          </div>
        )}

        {/* My Events Tab */}
        {activeTab === 'my-events' && (
          <div>
            {events.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                <div className="text-6xl mb-4">🎫</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No Events Yet</h3>
                <p className="text-gray-600 mb-6">Create your first event to get started!</p>
                <button
                  onClick={() => setActiveTab('add-event')}
                  className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition"
                >
                  ➕ Create Event
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {events.map(event => (
                  <div key={event._id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                    <div className="h-40 bg-gray-200 overflow-hidden">
                      <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                          event.status === 'approved' ? 'bg-green-100 text-green-700' :
                          event.status === 'rejected' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {event.status?.toUpperCase() || 'PENDING'}
                        </span>
                      </div>
                      <div className="space-y-2 mb-4 text-sm text-gray-600">
                        <p>📅 {event.date}</p>
                        <p>📍 {event.location}</p>
                        <p>💰 ₹{event.price}</p>
                        <p className="text-xs text-gray-500">Created: {new Date(event.createdAt).toLocaleDateString()}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteEvent(event._id)}
                        className="w-full bg-red-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-700 transition"
                      >
                        🗑️ Delete Event
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizerDashboard;
