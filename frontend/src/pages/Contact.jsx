import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import emailjs from "@emailjs/browser";

const Contact = ({ onNavigateToHome, onNavigateToEvents, onNavigateToAbout, onNavigateToContact, onNavigateToProfile, user, onLogout, onLoginClick, onSignupClick, onNavigateToOrganizerDashboard, onNavigateToAdminDashboard }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // ✅ UPDATED SUBMIT FUNCTION
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill in all required fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address');
      return;
    }

    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      formData,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setSubmitted(true);
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
        setSubmitted(false);
      }, 3000);
    })
    .catch((error) => {
      console.error(error);
      alert("Failed to send message");
    });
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

      {/* EVERYTHING BELOW IS YOUR SAME UI — UNCHANGED */}


      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6">Get in Touch</h1>
          <p className="text-xl text-red-100">
            We'd love to hear from you. Let us know how we can help!
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gray-900">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-black text-white mb-8">Contact Information</h2>
            
            {/* Phone */}
            <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-6 mb-6 hover:shadow-2xl transition">
              <div className="flex items-start gap-4">
                <div className="text-4xl">📞</div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                  <p className="text-gray-200 font-semibold">+91 6305068698</p>
                  <p className="text-gray-400 text-sm">Mon-Fri, 9 AM - 6 PM IST</p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-6 mb-6 hover:shadow-2xl transition">
              <div className="flex items-start gap-4">
                <div className="text-4xl">📧</div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                  <p className="text-gray-200 font-semibold">support@eventify.com</p>
                  <p className="text-gray-400 text-sm">We'll respond within 24 hours</p>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-6 mb-6 hover:shadow-2xl transition">
              <div className="flex items-start gap-4">
                <div className="text-4xl">📍</div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Office</h3>
                  <p className="text-gray-200 font-semibold">Bangalore, India</p>
                  <p className="text-gray-400 text-sm">Tech Park, Whitefield</p>
                </div>
              </div>
            </div>

            {/* Chat */}
            <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
              <div className="flex items-start gap-4">
                <div className="text-4xl">💬</div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Live Chat</h3>
                  <p className="text-gray-200 font-semibold">Available 24/7</p>
                  <p className="text-gray-400 text-sm">Chat with our support team</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-xl p-8">
              <h2 className="text-3xl font-black text-white mb-8">Send us a Message</h2>
              
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold text-green-400 mb-2">Thank You!</h3>
                  <p className="text-gray-300 text-lg">Your message has been sent successfully.</p>
                  <p className="text-gray-400">We'll get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 font-bold mb-2">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 transition"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-bold mb-2">Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 transition"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 font-bold mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 transition"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-bold mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 transition"
                        placeholder="+91 (555) 123-4567"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-gray-300 font-bold mb-2">Subject *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition"
                    >
                      <option value="" className="bg-gray-800">Select a subject</option>
                      <option value="general" className="bg-gray-800">General Inquiry</option>
                      <option value="support" className="bg-gray-800">Technical Support</option>
                      <option value="organizer" className="bg-gray-800">Organizer Support</option>
                      <option value="partnership" className="bg-gray-800">Partnership</option>
                      <option value="feedback" className="bg-gray-800">Feedback</option>
                      <option value="other" className="bg-gray-800">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-gray-300 font-bold mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="6"
                      className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 transition resize-none"
                      placeholder="Tell us more about your inquiry..."
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transition"
                  >
                    Send Message
                  </button>

                  <p className="text-gray-400 text-sm text-center">
                    * Required fields
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-white text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: 'How can I book an event?',
                a: 'Simply browse our events, select the one you like, choose your tickets, and proceed to checkout. You\'ll receive a confirmation email with your ticket details.'
              },
              {
                q: 'Can I cancel or refund my booking?',
                a: 'Yes, you can cancel your booking up to 3 days before the event for a full refund. Cancellations within 3 days are subject to a 10% processing fee.'
              },
              {
                q: 'How do I become an event organizer?',
                a: 'Visit the Organizer Dashboard in your profile menu, sign up with your details, and you\'ll be able to create and manage events immediately.'
              },
              {
                q: 'Is my payment information secure?',
                a: 'Absolutely! We use industry-standard SSL encryption and PCI-DSS compliance to ensure your payment information is completely secure.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-700 border border-gray-600 rounded-xl shadow-lg p-6 hover:shadow-xl transition">
                <h3 className="text-lg font-bold text-white mb-3">❓ {faq.q}</h3>
                <p className="text-gray-300">{faq.a}</p>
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
                <li><a href="#" className="hover:text-white">About</a></li>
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

export default Contact;
