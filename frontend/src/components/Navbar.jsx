import React, { useState } from 'react';

const Navbar = ({ 
  user, 
  onLogout, 
  onLoginClick, 
  onSignupClick, 
  onNavigateToHome,
  onNavigateToEvents,
  onNavigateToAbout,
  onNavigateToContact,
  onNavigateToProfile,
  onNavigateToOrganizerDashboard,
  onNavigateToAdminDashboard 
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showDashboardMenu, setShowDashboardMenu] = useState(false);

  return (
    <header className="bg-gray-900 shadow-lg sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-5">
          {/* Logo */}
          <div 
            onClick={onNavigateToHome}
            className="text-3xl font-black bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent cursor-pointer hover:opacity-80 transition"
          >
            ✨ Eventify
          </div>

          {/* Navigation Menu */}
          <nav className="hidden lg:flex gap-1">
            {['Home', 'Events', 'About', 'Contact'].map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  if (item === 'Events') onNavigateToEvents?.();
                  else if (item === 'About') onNavigateToAbout?.();
                  else if (item === 'Contact') onNavigateToContact?.();
                  else if (item === 'Home') onNavigateToHome?.();
                }}
                className="px-5 py-2 text-gray-200 font-semibold hover:text-red-400 relative group transition-all duration-300"
              >
                {item === 'Home' && '🏠'}
                {item === 'Events' && '🎫'}
                {item === 'About' && 'ℹ️'}
                {item === 'Contact' && '💬'}
                {' ' + item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}

            {/* Dashboard Dropdown */}
            <div className="relative group">
              <button className="px-5 py-2 text-gray-200 font-semibold hover:text-red-400 relative transition-all duration-300 flex items-center gap-1">
                📊 Dashboard
                <span className="text-xs group-hover:rotate-180 transition-transform duration-300">▼</span>
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute left-0 mt-0 w-48 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <button
                  onClick={() => {
                    onNavigateToOrganizerDashboard?.();
                    setShowDashboardMenu(false);
                  }}
                  className="w-full px-6 py-3 text-left text-gray-200 hover:bg-red-900 hover:text-white border-l-4 border-transparent hover:border-red-600 transition-colors duration-200 font-semibold flex items-center gap-2 rounded-t-xl"
                >
                  <span className="text-lg">🎪</span> Organizer Dashboard
                </button>
                <button
                  onClick={() => {
                    onNavigateToAdminDashboard?.();
                    setShowDashboardMenu(false);
                  }}
                  className="w-full px-6 py-3 text-left text-gray-200 hover:bg-blue-900 hover:text-white border-l-4 border-transparent hover:border-blue-600 transition-colors duration-200 font-semibold flex items-center gap-2 rounded-b-xl"
                >
                  <span className="text-lg">🛡️</span> Admin Dashboard
                </button>
              </div>
            </div>
          </nav>

          {/* Right Side - Auth/Profile */}
          <div className="flex gap-3 items-center relative">
            {user ? (
              <>
                <button className="hidden sm:inline-block text-red-600 font-bold hover:bg-red-50 px-5 py-2 rounded-lg transition-all duration-300 border-2 border-red-600 hover:shadow-md">
                  ➕ Create Event
                </button>

                {/* Profile Circle Button */}
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="w-12 h-12 bg-gradient-to-br from-red-600 to-pink-600 text-white rounded-full flex items-center justify-center text-lg font-bold hover:shadow-lg hover:scale-110 transition-all duration-300 relative"
                  title={`${user.firstName} ${user.lastName}`}
                >
                  {user.firstName?.charAt(0).toUpperCase()}{user.lastName?.charAt(0).toUpperCase()}
                </button>

                {/* Profile Dropdown Menu */}
                {showProfileMenu && (
                  <div className="absolute right-0 top-16 bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl z-50 w-80 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    {/* Profile Info Section */}
                    <div className="bg-gradient-to-r from-red-600 via-pink-600 to-red-600 text-white p-6 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                      <div className="relative flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 bg-white/20 border-2 border-white text-red-600 rounded-full flex items-center justify-center text-xl font-bold backdrop-blur-sm">
                          {user.firstName?.charAt(0).toUpperCase()}{user.lastName?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-lg">{user.firstName} {user.lastName}</p>
                          <p className="text-pink-100 text-sm truncate">{user.email}</p>
                        </div>
                      </div>
                      <p className="text-pink-100 text-sm flex items-center gap-2">
                        📱 {user.phone}
                      </p>
                    </div>

                    {/* Menu Items */}
                    <div className="py-2">
                      <button
                        onClick={() => {
                          onNavigateToProfile?.();
                          setShowProfileMenu(false);
                        }}
                        className="w-full px-6 py-3 text-left text-gray-200 hover:bg-red-900 hover:text-white transition-colors duration-200 font-semibold flex items-center gap-3 border-l-4 border-transparent hover:border-red-600"
                      >
                        <span className="text-xl">👤</span> View Profile
                      </button>
                      <button
                        className="w-full px-6 py-3 text-left text-gray-200 hover:bg-red-900 hover:text-white transition-colors duration-200 font-semibold flex items-center gap-3 border-l-4 border-transparent hover:border-red-600"
                      >
                        <span className="text-xl">⚙️</span> Settings
                      </button>
                      <button
                        className="w-full px-6 py-3 text-left text-gray-200 hover:bg-red-900 hover:text-white transition-colors duration-200 font-semibold flex items-center gap-3 border-l-4 border-transparent hover:border-red-600"
                      >
                        <span className="text-xl">🎫</span> My Bookings
                      </button>
                    </div>

                    {/* Logout Button */}
                    <div className="px-3 py-2 border-t border-gray-700 bg-gray-700">
                      <button
                        onClick={() => {
                          onLogout?.();
                          setShowProfileMenu(false);
                        }}
                        className="w-full px-6 py-3 text-red-400 hover:bg-red-900 hover:text-white transition-colors duration-200 font-bold flex items-center gap-3 rounded-lg"
                      >
                        <span className="text-xl">🚪</span> Logout
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                <button
                  onClick={onLoginClick}
                  className="text-red-400 font-bold hover:bg-red-900 hover:text-white px-5 py-2 rounded-lg transition-all duration-300"
                >
                  Login
                </button>
                <button
                  onClick={onSignupClick}
                  className="bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold px-5 py-2 rounded-lg hover:shadow-lg transition-all duration-300"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
