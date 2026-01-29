import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import Events from './pages/Events';
import Booking from './pages/Booking';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import OrganizerDashboard from './pages/OrganizerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleBookEvent = (event) => {
    if (!user) {
      setCurrentPage('login');
      return;
    }
    setSelectedEvent(event);
    setCurrentPage('booking');
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setCurrentPage('home');
  };

  const handleSignupSuccess = (userData) => {
    const userWithTimestamp = { ...userData, createdAt: new Date().toISOString() };
    setUser(userWithTimestamp);
    localStorage.setItem('user', JSON.stringify(userWithTimestamp));
    setCurrentPage('profile');
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setCurrentPage('home');
  };

  const handleBookingSuccess = (bookingData) => {
    console.log('Booking successful:', bookingData);
  };

  return (
    <div className="min-h-screen">
      {currentPage === 'login' ? (
        <Login 
          onLoginSuccess={handleLoginSuccess}
          onNavigateToSignup={() => setCurrentPage('signup')}
        />
      ) : currentPage === 'signup' ? (
        <Signup 
          onSignupSuccess={handleSignupSuccess}
          onNavigateToLogin={() => setCurrentPage('login')}
        />
      ) : currentPage === 'home' ? (
        <Home 
          onNavigateToHome={() => setCurrentPage('home')}
          onNavigateToEvents={() => setCurrentPage('events')}
          onNavigateToAbout={() => setCurrentPage('about')}
          onNavigateToContact={() => setCurrentPage('contact')}
          onNavigateToProfile={() => setCurrentPage('profile')}
          onNavigateToOrganizerDashboard={() => setCurrentPage('organizer-dashboard')}
          onNavigateToAdminDashboard={() => setCurrentPage('admin-dashboard')}
          user={user}
          onLogout={handleLogout}
          onLoginClick={() => setCurrentPage('login')}
          onSignupClick={() => setCurrentPage('signup')}
        />
      ) : currentPage === 'events' ? (
        <Events 
          onNavigateToHome={() => setCurrentPage('home')}
          onNavigateToEvents={() => setCurrentPage('events')}
          onNavigateToAbout={() => setCurrentPage('about')}
          onNavigateToContact={() => setCurrentPage('contact')}
          onNavigateToProfile={() => setCurrentPage('profile')}
          onNavigateToOrganizerDashboard={() => setCurrentPage('organizer-dashboard')}
          onNavigateToAdminDashboard={() => setCurrentPage('admin-dashboard')}
          onBookEvent={handleBookEvent}
          user={user}
          onLogout={handleLogout}
          onLoginClick={() => setCurrentPage('login')}
          onSignupClick={() => setCurrentPage('signup')}
        />
      ) : currentPage === 'booking' ? (
        <Booking 
          eventData={selectedEvent} 
          onNavigateBack={() => setCurrentPage('events')}
          onNavigateToHome={() => setCurrentPage('home')}
          onNavigateToEvents={() => setCurrentPage('events')}
          onNavigateToAbout={() => setCurrentPage('about')}
          onNavigateToContact={() => setCurrentPage('contact')}
          onNavigateToProfile={() => setCurrentPage('profile')}
          onNavigateToOrganizerDashboard={() => setCurrentPage('organizer-dashboard')}
          onNavigateToAdminDashboard={() => setCurrentPage('admin-dashboard')}
          onBookingSuccess={handleBookingSuccess}
          user={user}
          onLogout={handleLogout}
          onLoginClick={() => setCurrentPage('login')}
          onSignupClick={() => setCurrentPage('signup')}
        />
      ) : currentPage === 'profile' ? (
        <Profile 
          user={user}
          onNavigateToHome={() => setCurrentPage('home')}
          onNavigateToEvents={() => setCurrentPage('events')}
          onNavigateToAbout={() => setCurrentPage('about')}
          onNavigateToContact={() => setCurrentPage('contact')}
          onNavigateToProfile={() => setCurrentPage('profile')}
          onNavigateToOrganizerDashboard={() => setCurrentPage('organizer-dashboard')}
          onNavigateToAdminDashboard={() => setCurrentPage('admin-dashboard')}
          onLogout={handleLogout}
          onLoginClick={() => setCurrentPage('login')}
          onSignupClick={() => setCurrentPage('signup')}
        />
      ) : currentPage === 'organizer-dashboard' ? (
        <OrganizerDashboard 
          onLogout={() => {
            handleLogout();
            setCurrentPage('home');
          }}
          onNavigateToHome={() => setCurrentPage('home')}
        />
      ) : currentPage === 'admin-dashboard' ? (
        <AdminDashboard 
          onLogout={() => {
            handleLogout();
            setCurrentPage('home');
          }}
          onNavigateToHome={() => setCurrentPage('home')}
        />
      ) : currentPage === 'about' ? (
        <About 
          onNavigateToHome={() => setCurrentPage('home')}
          onNavigateToEvents={() => setCurrentPage('events')}
          onNavigateToAbout={() => setCurrentPage('about')}
          onNavigateToContact={() => setCurrentPage('contact')}
          onNavigateToProfile={() => setCurrentPage('profile')}
          onNavigateToOrganizerDashboard={() => setCurrentPage('organizer-dashboard')}
          onNavigateToAdminDashboard={() => setCurrentPage('admin-dashboard')}
          user={user}
          onLogout={handleLogout}
          onLoginClick={() => setCurrentPage('login')}
          onSignupClick={() => setCurrentPage('signup')}
        />
      ) : currentPage === 'contact' ? (
        <Contact 
          onNavigateToHome={() => setCurrentPage('home')}
          onNavigateToEvents={() => setCurrentPage('events')}
          onNavigateToAbout={() => setCurrentPage('about')}
          onNavigateToContact={() => setCurrentPage('contact')}
          onNavigateToProfile={() => setCurrentPage('profile')}
          onNavigateToOrganizerDashboard={() => setCurrentPage('organizer-dashboard')}
          onNavigateToAdminDashboard={() => setCurrentPage('admin-dashboard')}
          user={user}
          onLogout={handleLogout}
          onLoginClick={() => setCurrentPage('login')}
          onSignupClick={() => setCurrentPage('signup')}
        />
      ) : null}
    </div>
  );
}

export default App;
