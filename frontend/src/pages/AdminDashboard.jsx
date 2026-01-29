import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../utils/apiConfig';

const AdminDashboard = ({ onLogout, onNavigateToHome }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [adminInfo, setAdminInfo] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, organizers, events, bookings
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [users, setUsers] = useState([]);
  const [events, setEvents] = useState([]);
  const [loadingData, setLoadingData] = useState(false);

  // Mock data for organizers and events
  const [organizers, setOrganizers] = useState([
    {
      id: 1,
      name: 'John Event Pro',
      email: 'john@eventify.com',
      totalEvents: 5,
      status: 'Active',
      joinDate: '2025-12-01'
    },
    {
      id: 2,
      name: 'Sarah Entertainment',
      email: 'sarah@eventify.com',
      totalEvents: 8,
      status: 'Active',
      joinDate: '2025-11-15'
    },
    {
      id: 3,
      name: 'Mike Adventure',
      email: 'mike@eventify.com',
      totalEvents: 3,
      status: 'Inactive',
      joinDate: '2025-10-20'
    }
  ]);

  const [allEvents, setAllEvents] = useState([
    {
      id: 1,
      title: 'Lakeside Camping',
      organizerId: 1,
      organizer: 'John Event Pro',
      category: 'Travel & Adventure',
      date: '2026-02-15',
      status: 'Active',
      bookings: 45
    },
    {
      id: 2,
      title: 'Music Festival',
      organizerId: 2,
      organizer: 'Sarah Entertainment',
      category: 'Entertainment',
      date: '2026-03-20',
      status: 'Active',
      bookings: 120
    },
    {
      id: 3,
      title: 'Tech Conference',
      organizerId: 1,
      organizer: 'John Event Pro',
      category: 'Technology & Innovation',
      date: '2026-01-30',
      status: 'Scheduled',
      bookings: 89
    }
  ]);

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
    setLoginError('');
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!loginData.email || !loginData.password) {
      setLoginError('Email and password are required');
      return;
    }

    // Validate admin credentials against backend
    validateAdminCredentials(loginData.email, loginData.password);

    const admin = {
      id: Date.now(),
      email: loginData.email,
      name: 'Administrator',
      role: 'Admin',
      loginTime: new Date().toISOString()
    };

    setAdminInfo(admin);
    setIsLoggedIn(true);
    localStorage.setItem('admin', JSON.stringify(admin));
    
    // Fetch bookings and admin data after login
    fetchAllBookings();
    fetchAdminData();
  };

  const validateAdminCredentials = async (email, password) => {
    try {
      // Call backend API to validate credentials
      const response = await fetch(`${API_BASE_URL}/admin/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      if (response.ok) {
        const data = await response.json();
        const admin = {
          id: data.id || Date.now(),
          email: data.email,
          name: data.name || 'Administrator',
          role: 'Admin',
          token: data.token,
          loginTime: new Date().toISOString()
        };

        setAdminInfo(admin);
        setIsLoggedIn(true);
        localStorage.setItem('admin', JSON.stringify(admin));
        
        // Fetch bookings and admin data after login
        fetchAllBookings();
        fetchAdminData();
      } else {
        setLoginError('Invalid email or password');
      }
    } catch (error) {
      console.error('Error validating credentials:', error);
      setLoginError('An error occurred during login. Please try again.');
    }
  };

  const fetchAllBookings = async () => {
    setLoadingBookings(true);
    try {
      console.log('📡 Fetching bookings...');
      const response = await fetch(`${API_BASE_URL}/admin/bookings`);
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Bookings fetched:', data);
        setBookings(data);
      } else {
        console.error('❌ Failed to fetch bookings. Status:', response.status);
        alert('Failed to fetch bookings. Check console for details.');
      }
    } catch (error) {
      console.error('❌ Error fetching bookings:', error);
      alert('Error fetching bookings: ' + error.message);
    } finally {
      setLoadingBookings(false);
    }
  };

  const fetchAdminData = async () => {
    setLoadingData(true);
    try {
      console.log('📡 Fetching admin data (users and events)...');
      const [usersRes, eventsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/admin/users`),
        fetch(`${API_BASE_URL}/admin/events`)
      ]);
      
      if (usersRes.ok) {
        const userData = await usersRes.json();
        console.log('✅ Users fetched:', userData);
        setUsers(userData);
      } else {
        console.error('❌ Failed to fetch users. Status:', usersRes.status);
      }
      
      if (eventsRes.ok) {
        const eventData = await eventsRes.json();
        console.log('✅ Events fetched:', eventData);
        setEvents(eventData);
      } else {
        console.error('❌ Failed to fetch events. Status:', eventsRes.status);
      }
    } catch (error) {
      console.error('❌ Error fetching admin data:', error);
      alert('Error fetching data: ' + error.message);
    } finally {
      setLoadingData(false);
    }
  };

  const approveEvent = async (eventId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/events/${eventId}/approve`, {
        method: 'PUT'
      });
      if (response.ok) {
        alert('✅ Event approved successfully!');
        fetchAdminData();
      }
    } catch (error) {
      console.error('Error approving event:', error);
    }
  };

  const rejectEvent = async (eventId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/events/${eventId}/reject`, {
        method: 'PUT'
      });
      if (response.ok) {
        alert('❌ Event rejected successfully!');
        fetchAdminData();
      }
    } catch (error) {
      console.error('Error rejecting event:', error);
    }
  };

  const approveOrganiser = async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/approve-organiser`, {
        method: 'PUT'
      });
      if (response.ok) {
        alert('✅ Organiser approved successfully!');
        fetchAdminData();
      }
    } catch (error) {
      console.error('Error approving organiser:', error);
    }
  };

  const rejectOrganiser = async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/reject-organiser`, {
        method: 'PUT'
      });
      if (response.ok) {
        alert('❌ Organiser rejected successfully!');
        fetchAdminData();
      }
    } catch (error) {
      console.error('Error rejecting organiser:', error);
    }
  };

  const approveUser = async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/approve`, {
        method: 'PUT'
      });
      if (response.ok) {
        alert('✅ User approved successfully!');
        fetchAdminData();
      }
    } catch (error) {
      console.error('Error approving user:', error);
    }
  };

  const rejectUser = async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/reject-user`, {
        method: 'PUT'
      });
      if (response.ok) {
        alert('❌ User rejected and removed!');
        fetchAdminData();
      }
    } catch (error) {
      console.error('Error rejecting user:', error);
    }
  };

  // Fetch bookings when component mounts if admin is already logged in
  useEffect(() => {
    const storedAdmin = localStorage.getItem('admin');
    if (storedAdmin) {
      const admin = JSON.parse(storedAdmin);
      setAdminInfo(admin);
      setIsLoggedIn(true);
      fetchAllBookings();
      fetchAdminData();
    }
  }, []);

  const handleRemoveOrganizer = (organizerId) => {
    if (window.confirm('Are you sure you want to remove this organizer? All their events will also be affected.')) {
      setOrganizers(organizers.filter(org => org.id !== organizerId));
      setAllEvents(allEvents.filter(event => event.organizerId !== organizerId));
      alert('Organizer removed successfully!');
    }
  };

  const handleRemoveEvent = (eventId) => {
    if (window.confirm('Are you sure you want to remove this event?')) {
      setAllEvents(allEvents.filter(event => event.id !== eventId));
      alert('Event removed successfully!');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin');
    setIsLoggedIn(false);
    setAdminInfo(null);
    setLoginData({ email: '', password: '' });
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
              👨‍💼 Eventify - Admin Login
            </div>
          </div>
        </header>

        {/* Login Section */}
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
          <div className="w-full max-w-md bg-gradient-to-b from-gray-900 to-gray-950 rounded-2xl shadow-2xl shadow-purple-900/30 p-8 border border-purple-500/20">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">👨‍💼</div>
              <h1 className="text-3xl font-bold text-white mb-2">Admin Login</h1>
              <p className="text-gray-400">Manage platform, organizers & events</p>
            </div>

            {loginError && (
              <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 mb-6">
                <p className="text-red-400 font-semibold text-sm">❌ {loginError}</p>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-200 mb-2">Admin Email</label>
                <input
                  type="email"
                  name="email"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  placeholder="admin@eventify.com"
                  className="w-full px-4 py-3 border border-gray-700 bg-gray-800 rounded-lg outline-none text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-600 focus:border-purple-600 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-200 mb-2">Password</label>
                <input
                  type="password"
                  name="password"
                  value={loginData.password}
                  onChange={handleLoginChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border border-gray-700 bg-gray-800 rounded-lg outline-none text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-600 focus:border-purple-600 transition"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 mt-6"
              >
                Login as Admin
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-900 to-black shadow-lg sticky top-0 z-50 border-b-4 border-purple-600">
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
                ✨ Eventify Admin
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <p className="font-semibold text-white">👨‍💼 {adminInfo?.name}</p>
                <p className="text-gray-400 text-xs">{adminInfo?.email}</p>
              </div>
              {/* Circular Profile Avatar */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {adminInfo?.name?.charAt(0) || 'A'}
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
        <div className="flex gap-4 mb-8 border-b border-gray-700 flex-wrap">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-3 font-bold transition ${
              activeTab === 'dashboard'
                ? 'text-purple-400 border-b-2 border-purple-400'
                : 'text-gray-400 hover:text-purple-400'
            }`}
          >
            📊 Dashboard
          </button>
          <button
            onClick={() => setActiveTab('organizers')}
            className={`px-6 py-3 font-bold transition ${
              activeTab === 'organizers'
                ? 'text-purple-400 border-b-2 border-purple-400'
                : 'text-gray-400 hover:text-purple-400'
            }`}
          >
            🎪 Organisers ({organizers.length})
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={`px-6 py-3 font-bold transition ${
              activeTab === 'events'
                ? 'text-purple-400 border-b-2 border-purple-400'
                : 'text-gray-400 hover:text-purple-400'
            }`}
          >
            🎫 Events ({allEvents.length})
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-6 py-3 font-bold transition ${
              activeTab === 'bookings'
                ? 'text-purple-400 border-b-2 border-purple-400'
                : 'text-gray-400 hover:text-purple-400'
            }`}
          >
            📋 Bookings ({bookings.length})
          </button>        </div>        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white p-6 rounded-2xl shadow-lg">
                <p className="text-blue-100 text-sm font-semibold">Total Organisers</p>
                <p className="text-5xl font-bold mt-2">{users.length}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white p-6 rounded-2xl shadow-lg">
                <p className="text-purple-100 text-sm font-semibold">Total Events</p>
                <p className="text-5xl font-bold mt-2">{events.length}</p>
              </div>
              <div className="bg-gradient-to-br from-green-600 to-emerald-600 text-white p-6 rounded-2xl shadow-lg">
                <p className="text-green-100 text-sm font-semibold">Approved Events</p>
                <p className="text-5xl font-bold mt-2">{events.filter(e => e.status === 'approved').length}</p>
              </div>
              <div className="bg-gradient-to-br from-orange-600 to-red-600 text-white p-6 rounded-2xl shadow-lg">
                <p className="text-orange-100 text-sm font-semibold">Total Bookings</p>
                <p className="text-5xl font-bold mt-2">{bookings.length}</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-2xl shadow-purple-900/20 p-8 border border-purple-500/20">
              <h2 className="text-2xl font-bold text-white mb-4">Admin Control Panel 👨‍💼</h2>
              <p className="text-gray-400 mb-4">
                Welcome to the Eventify Admin Dashboard. You have complete control over all platform operations.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-purple-900/20 p-4 rounded-lg border-l-4 border-purple-500">
                  <h3 className="font-bold text-purple-300 mb-2">🎪 Manage Organisers</h3>
                  <p className="text-purple-200 text-sm">View, verify, and remove organizers from the platform</p>
                </div>
                <div className="bg-pink-900/20 p-4 rounded-lg border-l-4 border-pink-500">
                  <h3 className="font-bold text-pink-300 mb-2">🎫 Manage Events</h3>
                  <p className="text-pink-200 text-sm">Monitor all events, verify listings, and remove violations</p>
                </div>
                <div className="bg-cyan-900/20 p-4 rounded-lg border-l-4 border-cyan-500">
                  <h3 className="font-bold text-cyan-300 mb-2">📊 Analytics</h3>
                  <p className="text-cyan-200 text-sm">View platform statistics and user engagement metrics</p>
                </div>
                <div className="bg-yellow-900/20 p-4 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="font-bold text-yellow-300 mb-2">🔒 Security</h3>
                  <p className="text-yellow-200 text-sm">Monitor suspicious activities and maintain platform safety</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Organisers Tab */}
        {activeTab === 'organizers' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">🎪 Platform Organisers</h2>
              <button
                onClick={fetchAdminData}
                disabled={loadingData}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-purple-700 transition disabled:opacity-50"
              >
                {loadingData ? '🔄 Loading...' : '🔄 Refresh'}
              </button>
            </div>
            
            {users.length === 0 ? (
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-lg border border-purple-500/20 p-8 text-center">
                <p className="text-gray-400 text-lg">📭 No organisers found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {users.map(user => (
                  <div key={user._id} className="bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-2xl shadow-purple-900/20 p-6 hover:shadow-purple-500/30 transition border border-purple-500/20">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        {/* User Avatar Circle */}
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                          {user.name?.charAt(0) || 'U'}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">{user.name}</h3>
                          <p className="text-gray-400 text-sm">{user.email}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                        user.organiserStatus === 'approved' 
                          ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                          : user.organiserStatus === 'rejected'
                          ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                          : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                      }`}>
                        {user.organiserStatus ? user.organiserStatus.toUpperCase() : 'PENDING'}
                      </span>
                    </div>

                    <div className="space-y-2 mb-6 text-sm text-gray-400 border-t border-purple-500/20 pt-4">
                      <p>📅 Joined: {new Date(user.createdAt).toLocaleDateString()}</p>
                      <p>📧 Email verified: {user.isVerified ? '✅ Yes' : '❌ No'}</p>
                    </div>

                    {user.organiserStatus !== 'approved' && user.organiserStatus !== 'rejected' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => approveOrganiser(user._id)}
                          className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-lg font-bold hover:from-green-700 hover:to-green-800 transition shadow-lg hover:shadow-green-600/30"
                        >
                          ✅ Approve
                        </button>
                        <button
                          onClick={() => rejectOrganiser(user._id)}
                          className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-lg font-bold hover:from-red-700 hover:to-red-800 transition shadow-lg hover:shadow-red-600/30"
                        >
                          ❌ Reject
                        </button>
                      </div>
                    )}
                    {user.organiserStatus === 'approved' && (
                      <button
                        onClick={() => rejectOrganiser(user._id)}
                        className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-lg font-bold hover:from-red-700 hover:to-red-800 transition shadow-lg hover:shadow-red-600/30"
                      >
                        ❌ Revoke Approval
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">🎫 All Platform Events</h2>
              <button
                onClick={fetchAdminData}
                disabled={loadingData}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-purple-700 transition disabled:opacity-50"
              >
                {loadingData ? '🔄 Loading...' : '🔄 Refresh'}
              </button>
            </div>
            
            {events.length === 0 ? (
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-lg border border-purple-500/20 p-8 text-center">
                <p className="text-gray-400 text-lg">📭 No events found</p>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-2xl shadow-purple-900/20 overflow-hidden border border-purple-500/20">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-purple-700 to-pink-700 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold">Event Title</th>
                      <th className="px-6 py-4 text-left font-bold">Organiser</th>
                      <th className="px-6 py-4 text-left font-bold">Date</th>
                      <th className="px-6 py-4 text-left font-bold">Price</th>
                      <th className="px-6 py-4 text-left font-bold">Status</th>
                      <th className="px-6 py-4 text-center font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((event, index) => (
                      <tr key={event._id} className={index % 2 === 0 ? 'bg-gray-800/50' : 'bg-gray-700/30 border-t border-purple-500/10'}>
                        <td className="px-6 py-4 font-semibold text-white">{event.title}</td>
                        <td className="px-6 py-4 text-gray-300">{event.createdBy?.name || 'Unknown'}</td>
                        <td className="px-6 py-4 text-gray-300">{event.date}</td>
                        <td className="px-6 py-4 text-gray-300">₹{event.price}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            event.status === 'approved'
                              ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                              : event.status === 'rejected'
                              ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                              : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                          }`}>
                            {event.status?.toUpperCase() || 'PENDING'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          {event.status === 'pending' ? (
                            <div className="flex gap-2 justify-center">
                              <button
                                onClick={() => approveEvent(event._id)}
                                className="text-green-400 hover:text-green-300 font-bold text-lg"
                                title="Approve"
                              >
                                ✅
                              </button>
                              <button
                                onClick={() => rejectEvent(event._id)}
                                className="text-red-400 hover:text-red-300 font-bold text-lg"
                                title="Reject"
                              >
                                ❌
                              </button>
                            </div>
                          ) : event.status === 'approved' ? (
                            <button
                              onClick={() => rejectEvent(event._id)}
                              className="text-red-400 hover:text-red-300 font-bold"
                              title="Revoke Approval"
                            >
                              ❌ Reject
                            </button>
                          ) : (
                            <button
                              onClick={() => approveEvent(event._id)}
                              className="text-green-400 hover:text-green-300 font-bold"
                              title="Re-approve"
                            >
                              ✅ Approve
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">📋 All User Bookings</h2>
              <button
                onClick={fetchAllBookings}
                disabled={loadingBookings}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-purple-700 transition disabled:opacity-50"
              >
                {loadingBookings ? '🔄 Loading...' : '🔄 Refresh'}
              </button>
            </div>

            {bookings.length === 0 ? (
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-lg border border-purple-500/20 p-8 text-center">
                <p className="text-gray-400 text-lg">📭 No bookings yet</p>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-2xl shadow-purple-900/20 overflow-hidden border border-purple-500/20">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-purple-700 to-pink-700 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold">Booking ID</th>
                      <th className="px-6 py-4 text-left font-bold">User Name</th>
                      <th className="px-6 py-4 text-left font-bold">User Email</th>
                      <th className="px-6 py-4 text-left font-bold">Event Name</th>
                      <th className="px-6 py-4 text-left font-bold">Event Date</th>
                      <th className="px-6 py-4 text-left font-bold">Price</th>
                      <th className="px-6 py-4 text-left font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking, index) => (
                      <tr key={booking._id} className={index % 2 === 0 ? 'bg-gray-800/50' : 'bg-gray-700/30 border-t border-purple-500/10'}>
                        <td className="px-6 py-4 font-mono text-sm text-gray-300">{booking._id?.slice(-8) || 'N/A'}</td>
                        <td className="px-6 py-4 font-semibold text-white">{booking.user?.name || 'Unknown'}</td>
                        <td className="px-6 py-4 text-gray-300">{booking.user?.email || 'N/A'}</td>
                        <td className="px-6 py-4 font-semibold text-white">{booking.event?.title || booking.eventDetails?.title || 'Unknown Event'}</td>
                        <td className="px-6 py-4 text-gray-300">{booking.event?.date || booking.eventDetails?.date || 'N/A'}</td>
                        <td className="px-6 py-4 font-semibold text-white">₹{booking.event?.price || booking.eventDetails?.price || booking.totalPrice || 'Free'}</td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-500/20 text-green-300 border border-green-500/30">
                            ✅ Confirmed
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pending Users Tab - REMOVED */}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
