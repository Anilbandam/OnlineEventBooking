import React, { useState } from 'react';
import Navbar from '../components/Navbar';

const Profile = ({ user, onNavigateToHome, onNavigateToEvents, onNavigateToAbout, onNavigateToContact, onNavigateToProfile, onLogout, onLoginClick, onSignupClick, onNavigateToOrganizerDashboard, onNavigateToAdminDashboard }) => {
  const [activeTab, setActiveTab] = useState('profile'); // profile, bookings, settings
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [editData, setEditData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    interests: user?.interests || []
  });

  const interests = [
    'Entertainment',
    'Educational & Business',
    'Cultural & Arts',
    'Sports & Fitness',
    'Technology & Innovation',
    'Travel & Adventure'
  ];

  // Mock bookings data
  const bookings = [
    {
      id: 'BOOK1705953600000',
      eventTitle: 'Bollywood Music Festival 2026',
      date: 'JAN 25, 2026',
      location: 'Mumbai',
      tickets: 2,
      totalPrice: 1598,
      status: 'Confirmed',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&h=300&fit=crop'
    }
  ];

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInterestToggle = (interest) => {
    setEditData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSaveProfile = () => {
    // Update user data in localStorage
    const updatedUser = { ...user, ...editData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handleDeleteAccount = () => {
    // Clear user data from localStorage
    localStorage.removeItem('user');
    // Logout and navigate to home
    onLogout();
    onNavigateToHome();
    // Show confirmation
    alert('Your account has been successfully deleted. We hope to see you again!');
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar 
        user={user}
        onLogout={onLogout}
        onLoginClick={onLoginClick}
        onSignupClick={onSignupClick}
        onNavigateToHome={onNavigateToHome}
        onNavigateToEvents={onNavigateToEvents}
        onNavigateToAbout={onNavigateToAbout}
        onNavigateToContact={onNavigateToContact}
        onNavigateToProfile={onNavigateToProfile}
        onNavigateToOrganizerDashboard={onNavigateToOrganizerDashboard}
        onNavigateToAdminDashboard={onNavigateToAdminDashboard}
      />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-red-600 to-pink-600 rounded-2xl p-8 text-white mb-8">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-4xl">
              👤
            </div>
            <div>
              <h1 className="text-3xl font-bold">{user?.firstName} {user?.lastName}</h1>
              <p className="text-pink-100 text-lg">{user?.email}</p>
              <p className="text-pink-100 mt-1">📱 {user?.phone}</p>
              <p className="text-pink-100 mt-2 text-sm">
                Member since {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long' 
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex-1 py-4 px-6 font-bold text-center transition ${
                activeTab === 'profile'
                  ? 'bg-red-50 text-red-600 border-b-2 border-red-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              👤 Profile Information
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`flex-1 py-4 px-6 font-bold text-center transition ${
                activeTab === 'bookings'
                  ? 'bg-red-50 text-red-600 border-b-2 border-red-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              🎫 My Bookings
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex-1 py-4 px-6 font-bold text-center transition ${
                activeTab === 'settings'
                  ? 'bg-red-50 text-red-600 border-b-2 border-red-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              ⚙️ Settings
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div>
                {!isEditing ? (
                  <>
                    <div className="space-y-6">
                      {/* Personal Information */}
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Personal Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-gray-600 text-sm font-semibold mb-1">FIRST NAME</p>
                            <p className="text-gray-900 text-lg font-semibold">{user?.firstName}</p>
                          </div>
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-gray-600 text-sm font-semibold mb-1">LAST NAME</p>
                            <p className="text-gray-900 text-lg font-semibold">{user?.lastName}</p>
                          </div>
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-gray-600 text-sm font-semibold mb-1">EMAIL ADDRESS</p>
                            <p className="text-gray-900 text-lg font-semibold">{user?.email}</p>
                          </div>
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-gray-600 text-sm font-semibold mb-1">PHONE NUMBER</p>
                            <p className="text-gray-900 text-lg font-semibold">{user?.phone}</p>
                          </div>
                        </div>
                      </div>

                      {/* Interests */}
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Interests</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {user?.interests?.length > 0 ? (
                            user.interests.map((interest) => (
                              <div key={interest} className="bg-red-100 text-red-700 px-4 py-3 rounded-lg font-semibold text-center">
                                ✓ {interest}
                              </div>
                            ))
                          ) : (
                            <p className="text-gray-600">No interests selected yet</p>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsEditing(true)}
                      className="mt-8 bg-red-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition"
                    >
                      ✏️ Edit Profile
                    </button>
                  </>
                ) : (
                  <>
                    <div className="space-y-6">
                      {/* Edit Form */}
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Edit Profile</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">First Name</label>
                            <input
                              type="text"
                              name="firstName"
                              value={editData.firstName}
                              onChange={handleEditChange}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-red-600"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">Last Name</label>
                            <input
                              type="text"
                              name="lastName"
                              value={editData.lastName}
                              onChange={handleEditChange}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-red-600"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                            <input
                              type="email"
                              name="email"
                              value={editData.email}
                              onChange={handleEditChange}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-red-600"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">Phone</label>
                            <input
                              type="tel"
                              name="phone"
                              value={editData.phone}
                              onChange={handleEditChange}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-red-600"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Edit Interests */}
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Update Interests</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {interests.map((interest) => (
                            <button
                              key={interest}
                              onClick={() => handleInterestToggle(interest)}
                              className={`p-3 rounded-lg border-2 transition font-semibold text-center ${
                                editData.interests.includes(interest)
                                  ? 'border-red-600 bg-red-50 text-red-600'
                                  : 'border-gray-300 bg-white text-gray-900 hover:border-red-300'
                              }`}
                            >
                              {editData.interests.includes(interest) ? '✓ ' : ''}{interest}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                      <button
                        onClick={() => setIsEditing(false)}
                        className="flex-1 border-2 border-gray-300 text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-50 transition"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSaveProfile}
                        className="flex-1 bg-red-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition"
                      >
                        Save Changes
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Event Bookings</h2>
                {bookings.length > 0 ? (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition">
                        <div className="flex flex-col md:flex-row">
                          {/* Image */}
                          <div className="md:w-1/4 h-48 md:h-auto overflow-hidden">
                            <img src={booking.image} alt={booking.eventTitle} className="w-full h-full object-cover" />
                          </div>
                          
                          {/* Details */}
                          <div className="flex-1 p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="text-lg font-bold text-gray-900">{booking.eventTitle}</h3>
                                <p className="text-gray-600 text-sm">Booking ID: {booking.id}</p>
                              </div>
                              <span className={`px-4 py-2 rounded-full font-semibold text-white text-sm ${
                                booking.status === 'Confirmed' ? 'bg-green-600' : 'bg-blue-600'
                              }`}>
                                ✓ {booking.status}
                              </span>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                              <div>
                                <p className="text-gray-600 text-xs font-semibold">DATE</p>
                                <p className="text-gray-900 font-semibold">{booking.date}</p>
                              </div>
                              <div>
                                <p className="text-gray-600 text-xs font-semibold">LOCATION</p>
                                <p className="text-gray-900 font-semibold">{booking.location}</p>
                              </div>
                              <div>
                                <p className="text-gray-600 text-xs font-semibold">TICKETS</p>
                                <p className="text-gray-900 font-semibold">{booking.tickets}</p>
                              </div>
                              <div>
                                <p className="text-gray-600 text-xs font-semibold">TOTAL PRICE</p>
                                <p className="text-red-600 font-bold text-lg">₹{booking.totalPrice}</p>
                              </div>
                            </div>

                            <div className="flex gap-3">
                              <button className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition">
                                📥 Download Ticket
                              </button>
                              <button className="border-2 border-gray-300 text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-gray-50 transition">
                                📧 Send Ticket
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-xl p-8 text-center">
                    <div className="text-4xl mb-4">🎫</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No Bookings Yet</h3>
                    <p className="text-gray-600 mb-6">You haven't booked any events yet. Explore events and book your first one!</p>
                    <button
                      onClick={onNavigateToEvents}
                      className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition inline-block"
                    >
                      Browse Events
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
                
                <div className="space-y-6">
                  {/* Notification Settings */}
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Notification Preferences</h3>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-gray-700">Email notifications for event updates</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-gray-700">SMS reminders for upcoming events</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-gray-700">New event recommendations</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-gray-700">Marketing and promotional emails</span>
                      </label>
                    </div>
                  </div>

                  {/* Privacy Settings */}
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Privacy & Security</h3>
                    <div className="space-y-3">
                      <button className="w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition font-semibold text-gray-900">
                        🔒 Change Password
                      </button>
                      <button className="w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition font-semibold text-gray-900">
                        📱 Two-Factor Authentication
                      </button>
                      <button className="w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition font-semibold text-gray-900">
                        🔐 Active Sessions
                      </button>
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
                    <h3 className="text-lg font-bold text-red-600 mb-4">Danger Zone</h3>
                    <button 
                      onClick={() => setShowDeleteConfirm(true)}
                      className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-semibold"
                    >
                      🗑️ Delete Account
                    </button>
                    <p className="text-red-700 text-sm mt-2">This action cannot be undone. All your data will be permanently deleted.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Account Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in scale-in duration-300">
            {/* Header */}
            <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                ⚠️ Delete Account
              </h2>
              <p className="text-red-100 mt-2">This action is permanent and cannot be undone</p>
            </div>

            {/* Body */}
            <div className="p-6">
              <p className="text-gray-700 mb-4">
                We're sad to see you go! 😢 Deleting your account will:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sm text-gray-700 mb-6 bg-red-50 p-4 rounded-lg">
                <li>Remove all your personal information</li>
                <li>Cancel all your upcoming bookings</li>
                <li>Delete your booking history</li>
                <li>Remove your profile and preferences</li>
              </ul>

              <p className="text-gray-700 font-semibold mb-4">
                Are you absolutely sure? Type <span className="text-red-600 font-bold">DELETE</span> to confirm:
              </p>

              <input
                type="text"
                value={deletePassword}
                onChange={(e) => {
                  setDeletePassword(e.target.value);
                  setDeleteError('');
                }}
                placeholder="Type DELETE to confirm"
                className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 transition mb-4"
              />

              {deleteError && (
                <p className="text-red-600 text-sm mb-4 font-semibold">{deleteError}</p>
              )}
            </div>

            {/* Footer */}
            <div className="bg-gray-50 p-6 flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setDeletePassword('');
                  setDeleteError('');
                }}
                className="flex-1 px-4 py-3 bg-gray-300 text-gray-900 rounded-lg hover:bg-gray-400 transition font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (deletePassword === 'DELETE') {
                    handleDeleteAccount();
                  } else {
                    setDeleteError('Please type DELETE to confirm account deletion');
                  }
                }}
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-semibold"
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-2">Made with 💜 for event lovers</p>
          <p className="text-sm text-gray-500">Eventify v2.0 • Powered by innovation</p>
        </div>
      </footer>
    </div>
  );
};

export default Profile;
