import React from 'react';
import Navbar from '../components/Navbar';

const About = ({ onNavigateToHome, onNavigateToEvents, onNavigateToAbout, onNavigateToContact, onNavigateToProfile, user, onLogout, onLoginClick, onSignupClick, onNavigateToOrganizerDashboard, onNavigateToAdminDashboard }) => {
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

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6">About Eventify</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Discover the platform revolutionizing how people discover, create, and attend amazing events
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gray-900">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-black text-white mb-6">Our Mission</h2>
            <p className="text-lg text-gray-300 mb-4">
              At Eventify, we believe that great events create unforgettable memories and bring communities together. Our mission is to make event discovery and booking simple, accessible, and enjoyable for everyone.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Whether you're looking for entertainment, education, sports, culture, or adventure, we've got you covered with thousands of amazing events happening near you.
            </p>
            <p className="text-lg text-gray-700">
              We empower event organizers to share their passion and reach audiences worldwide, while helping attendees find their next favorite experience.
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-2xl p-8 text-center">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold text-white">Connect People Through Events</h3>
            <p className="text-gray-300 mt-4">Making memories, one event at a time</p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-8 text-center order-2 md:order-1">
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold text-white">Global Event Platform</h3>
              <p className="text-gray-300 mt-4">Expanding horizons, one city at a time</p>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-black text-white mb-6">Our Vision</h2>
              <p className="text-lg text-gray-300 mb-4">
                We envision a world where discovering and attending events is as easy as ordering a meal. Eventify is building the most trusted and comprehensive event platform globally.
              </p>
              <p className="text-lg text-gray-300 mb-4">
                By leveraging cutting-edge technology and user-centric design, we're creating a seamless experience that connects millions of event enthusiasts with unforgettable experiences.
              </p>
              <p className="text-lg text-gray-300">
                Our goal is to be present in every major city worldwide, making quality events accessible to everyone, everywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gray-900">
        <h2 className="text-4xl font-black text-white text-center mb-12">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-8 hover:shadow-2xl transition">
            <div className="text-5xl mb-4">💡</div>
            <h3 className="text-2xl font-bold text-white mb-3">Innovation</h3>
            <p className="text-gray-300">
              We constantly innovate to bring you the latest features and technologies that enhance your event experience.
            </p>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-8 hover:shadow-2xl transition">
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="text-2xl font-bold text-white mb-3">Community</h3>
            <p className="text-gray-300">
              We believe in the power of community and work to foster connections between people who share common interests.
            </p>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-8 hover:shadow-2xl transition">
            <div className="text-5xl mb-4">✨</div>
            <h3 className="text-2xl font-bold text-white mb-3">Excellence</h3>
            <p className="text-gray-300">
              We're committed to delivering excellence in everything we do, from user experience to customer support.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-white text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: 'Rajesh Kumar', role: 'Founder & CEO', icon: '👨‍💼' },
              { name: 'Priya Sharma', role: 'CTO', icon: '👩‍💻' },
              { name: 'Amit Singh', role: 'Product Lead', icon: '🎯' },
              { name: 'Sarah Johnson', role: 'Head of Marketing', icon: '📱' }
            ].map((member, index) => (
              <div key={index} className="bg-gray-700 border border-gray-600 rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition">
                <div className="text-5xl mb-4">{member.icon}</div>
                <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-pink-400 font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gray-900">
        <h2 className="text-4xl font-black text-white text-center mb-12">By The Numbers</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-red-600 to-pink-600 text-white p-8 rounded-2xl text-center">
            <p className="text-5xl font-black mb-2">50K+</p>
            <p className="text-lg font-semibold">Active Users</p>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white p-8 rounded-2xl text-center">
            <p className="text-5xl font-black mb-2">10K+</p>
            <p className="text-lg font-semibold">Events Listed</p>
          </div>
          <div className="bg-gradient-to-br from-green-600 to-emerald-600 text-white p-8 rounded-2xl text-center">
            <p className="text-5xl font-black mb-2">100+</p>
            <p className="text-lg font-semibold">Cities Covered</p>
          </div>
          <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white p-8 rounded-2xl text-center">
            <p className="text-5xl font-black mb-2">1M+</p>
            <p className="text-lg font-semibold">Bookings Made</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-white text-center mb-12">Why Choose Eventify?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: '🔍 Easy Search & Discovery', desc: 'Find events by category, location, price, and more' },
              { title: '💰 Transparent Pricing', desc: 'No hidden fees, see exactly what you pay' },
              { title: '🎫 Secure Bookings', desc: 'Safe and secure payment processing' },
              { title: '📧 Instant Confirmations', desc: 'Get instant booking confirmations via email' },
              { title: '⭐ Ratings & Reviews', desc: 'See ratings and reviews from real attendees' },
              { title: '📱 Mobile Friendly', desc: 'Browse and book events on the go' }
            ].map((feature, index) => (
              <div key={index} className="bg-gray-700 border border-gray-600 rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">About Eventify</h3>
              <p className="text-sm">Making events accessible to everyone, everywhere</p>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Events</a></li>
                <li><a href="#" className="hover:text-white">Organizers</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Support</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white text-xl">📘</a>
                <a href="#" className="hover:text-white text-xl">🐦</a>
                <a href="#" className="hover:text-white text-xl">📷</a>
                <a href="#" className="hover:text-white text-xl">💼</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-sm">© 2026 Eventify. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
