import React, { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import Navbar from '../components/Navbar';
import API_BASE_URL from '../utils/apiConfig';

const Booking = ({ eventData, onNavigateBack, onBookingSuccess, onNavigateToHome, onNavigateToEvents, onNavigateToAbout, onNavigateToContact, onNavigateToProfile, user, onLogout, onLoginClick, onSignupClick, onNavigateToOrganizerDashboard, onNavigateToAdminDashboard }) => {
  const [step, setStep] = useState('details'); // details, summary, confirmation
  const [tickets, setTickets] = useState(1);
  const ticketRef = useRef(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });
  const [bookingId, setBookingId] = useState('');
  const [error, setError] = useState('');
  const [isBooking, setIsBooking] = useState(false);

  const ticketPrice = eventData?.price ? (typeof eventData.price === 'number' ? eventData.price : parseInt(eventData.price.toString().replace(/[^\d]/g, '') || '0')) : 0;
  const totalPrice = ticketPrice * tickets;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const validateForm = () => {
    if (!formData.firstName.trim()) {
      setError('First name is required');
      return false;
    }
    if (!formData.lastName.trim()) {
      setError('Last name is required');
      return false;
    }
    if (!formData.email.includes('@')) {
      setError('Valid email is required');
      return false;
    }
    if (!formData.phone || formData.phone.length < 10) {
      setError('Valid phone number is required');
      return false;
    }
    if (!formData.address.trim()) {
      setError('Address is required');
      return false;
    }
    if (!formData.city.trim()) {
      setError('City is required');
      return false;
    }
    if (!formData.postalCode.trim()) {
      setError('Postal code is required');
      return false;
    }
    if (!formData.cardName.trim()) {
      setError('Cardholder name is required');
      return false;
    }
    if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length !== 16) {
      setError('Valid card number is required (16 digits)');
      return false;
    }
    if (!formData.expiryDate || !formData.expiryDate.match(/^\d{2}\/\d{2}$/)) {
      setError('Valid expiry date required (MM/YY)');
      return false;
    }
    if (!formData.cvv || formData.cvv.length !== 3) {
      setError('Valid CVV required (3 digits)');
      return false;
    }
    return true;
  };

  const handleContinue = () => {
    if (validateForm()) {
      setStep('summary');
    }
  };

  const handleBooking = async () => {
    // Prevent multiple clicks
    if (isBooking) {
      console.log('⏳ Booking already in progress...');
      return;
    }

    try {
      setIsBooking(true);
      console.log('📝 Booking event...');
      console.log('Event data:', eventData);
      
      // Get token from localStorage
      const token = localStorage.getItem('authToken');
      if (!token) {
        setError('You must be logged in to book');
        setIsBooking(false);
        return;
      }

      // Get event ID - try _id first (from backend), then id (from frontend data)
      const eventId = eventData?._id || eventData?.id;
      if (!eventId) {
        setError('Event data is missing');
        setIsBooking(false);
        return;
      }

      console.log('🎫 Sending booking request with eventId:', eventId);

      // Send booking to backend
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          eventId: eventId,
          tickets: tickets,
          totalPrice: totalPrice,
          eventDetails: {
            title: eventData?.title,
            date: eventData?.date,
            price: eventData?.price,
            location: eventData?.location,
            category: eventData?.category,
            image: eventData?.image
          }
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Booking failed');
      }

      const booking = await response.json();
      console.log('✅ Booking successful:', booking);
      
      // Generate booking ID
      const id = 'BOOK' + Date.now();
      setBookingId(id);
      
      // Clear error and navigate to confirmation
      setError('');
      setStep('confirmation');
      
      // Call success callback
      if (onBookingSuccess) {
        onBookingSuccess({
          bookingId: id,
          event: eventData,
          tickets,
          totalPrice,
          customerInfo: formData,
          mongoBooking: booking
        });
      }
    } catch (err) {
      console.error('❌ Booking error:', err);
      setError('Booking failed: ' + err.message);
    } finally {
      setIsBooking(false);
    }
  };

  const downloadTicket = () => {
    const element = ticketRef.current;
    if (!element) return;

    // Use html2canvas if available, otherwise use a simpler approach
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size (ticket dimensions: 800x400)
    canvas.width = 800;
    canvas.height = 400;

    // Draw background gradient
    const gradient = ctx.createLinearGradient(0, 0, 800, 400);
    gradient.addColorStop(0, '#FF6B6B');
    gradient.addColorStop(1, '#C92A2A');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 400);

    // Draw white section (left)
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 550, 400);

    // Draw dotted line
    ctx.setLineDash([10, 10]);
    ctx.strokeStyle = '#CCCCCC';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(550, 0);
    ctx.lineTo(550, 400);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw text on white section
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 24px Arial';
    ctx.fillText(eventData?.title || 'Event Ticket', 30, 50);

    ctx.font = '14px Arial';
    ctx.fillStyle = '#666666';
    ctx.fillText(`Event Date: ${eventData?.date}`, 30, 90);
    ctx.fillText(`Location: ${eventData?.location}`, 30, 115);
    ctx.fillText(`Time: ${eventData?.time}`, 30, 140);
    
    ctx.fillStyle = '#FF6B6B';
    ctx.font = 'bold 18px Arial';
    ctx.fillText(`Tickets: ${tickets}`, 30, 180);
    
    ctx.fillStyle = '#000000';
    ctx.font = '14px Arial';
    ctx.fillText(`Attendee: ${formData.firstName} ${formData.lastName}`, 30, 220);
    ctx.fillText(`Email: ${formData.email}`, 30, 245);

    // Draw red section (right) with booking ID
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 14px Arial';
    ctx.fillText('BOOKING ID', 580, 80);
    
    ctx.font = 'bold 28px monospace';
    ctx.fillText(bookingId, 580, 140);

    ctx.font = '12px Arial';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('✓ Valid Ticket', 580, 200);
    ctx.fillText('✓ Digital Entry', 580, 230);
    ctx.fillText('✓ Verified', 580, 260);

    // Add footer
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '12px Arial';
    ctx.fillText('Eventify - Your Event Companion', 580, 360);
    ctx.fillText(new Date().toLocaleDateString(), 580, 380);

    // Convert canvas to image and download
    canvas.toBlob(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ticket_${bookingId}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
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
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="bg-white rounded-xl shadow-2xl p-8">
            <div className="text-6xl mb-4">🔒</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Login Required</h1>
            <p className="text-gray-600 mb-8">You must be logged in to book an event. Please log in or create an account to proceed.</p>
            <div className="flex flex-col gap-3">
              <button
                onClick={onLoginClick}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-bold hover:shadow-lg transition"
              >
                Login
              </button>
              <button
                onClick={onSignupClick}
                className="bg-gray-200 text-gray-900 py-3 rounded-lg font-bold hover:bg-gray-300 transition"
              >
                Create Account
              </button>
              <button
                onClick={onNavigateToEvents}
                className="bg-gray-100 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-200 transition"
              >
                Back to Events
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'confirmation') {
    return (
      <div className="min-h-screen bg-black">
        {/* Header */}
        <header className="bg-gray-900 shadow-sm sticky top-0 z-50 border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="text-2xl font-bold text-red-600">Eventify</div>
          </div>
        </header>

        {/* Confirmation */}
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">✅</div>
            <h1 className="text-3xl font-bold text-white mb-4">Booking Confirmed!</h1>
            <p className="text-gray-400 mb-8 text-lg">Your event booking has been successfully completed.</p>

            {/* Booking Details */}
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 mb-8 text-left">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-gray-400 text-sm">Booking ID</p>
                  <p className="text-2xl font-bold text-red-400">{bookingId}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Total Amount</p>
                  <p className="text-2xl font-bold text-white">₹{totalPrice.toLocaleString()}</p>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <h3 className="font-bold text-white mb-4">Event Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Event:</span>
                    <span className="font-semibold text-white">{eventData?.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Date:</span>
                    <span className="font-semibold text-white">{eventData?.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Location:</span>
                    <span className="font-semibold text-white">{eventData?.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Tickets:</span>
                    <span className="font-semibold text-white">{tickets}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-700 mt-6 pt-6">
                <h3 className="font-bold text-white mb-4">Attendee Information</h3>
                <div className="space-y-2 text-sm">
                  <div><span className="text-gray-400">Name:</span> <span className="font-semibold text-white">{formData.firstName} {formData.lastName}</span></div>
                  <div><span className="text-gray-400">Email:</span> <span className="font-semibold text-white">{formData.email}</span></div>
                  <div><span className="text-gray-400">Phone:</span> <span className="font-semibold text-white">{formData.phone}</span></div>
                </div>
              </div>
            </div>

            <p className="text-gray-400 mb-6">A confirmation email has been sent to <span className="font-semibold text-white">{formData.email}</span></p>

            {/* Ticket Preview */}
            <div className="mb-8 bg-gray-800 border-2 border-dashed border-gray-700 rounded-lg p-6">
              <h3 className="font-bold text-white mb-4">🎫 Your Event Ticket</h3>
              <div ref={ticketRef} className="bg-gradient-to-r from-red-600 to-red-800 rounded-lg overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  {/* Ticket Left Section */}
                  <div className="flex-1 bg-gray-900 p-8 relative">
                    <div className="absolute right-0 top-0 bottom-0 w-0.5 border-l-2 border-dashed border-gray-700 hidden md:block"></div>
                    
                    <h2 className="text-2xl font-bold text-white mb-4 line-clamp-2">{eventData?.title}</h2>
                    
                    <div className="space-y-3 text-sm text-gray-300 mb-6">
                      <div>
                        <p className="text-gray-500 text-xs uppercase tracking-wide">EVENT DATE</p>
                        <p className="font-semibold text-white text-lg">{eventData?.date}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs uppercase tracking-wide">TIME</p>
                        <p className="font-semibold text-white text-lg">{eventData?.time || '09:00 AM'}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs uppercase tracking-wide">LOCATION</p>
                        <p className="font-semibold text-white">{eventData?.location}</p>
                      </div>
                      <div className="pt-2 border-t border-gray-700">
                        <p className="text-gray-500 text-xs uppercase tracking-wide">TICKETS</p>
                        <p className="font-bold text-red-400 text-2xl">{tickets}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs uppercase tracking-wide">ATTENDEE</p>
                        <p className="font-semibold text-white">{formData.firstName} {formData.lastName}</p>
                      </div>
                    </div>
                  </div>

                  {/* Ticket Right Section (QR + ID) */}
                  <div className="bg-gradient-to-b from-red-600 to-red-800 text-white p-8 flex flex-col items-center justify-center min-w-max">
                    {/* QR Code */}
                    <div className="bg-white p-2 rounded mb-4">
                      <QRCodeSVG 
                        value={`TICKET-${bookingId}-${eventData?.title}-${formData.firstName}`}
                        size={120}
                        level="H"
                        includeMargin={true}
                      />
                    </div>

                    {/* Booking ID */}
                    <p className="text-xs opacity-75 mb-1">BOOKING ID</p>
                    <p className="text-2xl font-bold font-mono mb-4 break-all text-center">{bookingId}</p>
                    
                    {/* Status Badges */}
                    <div className="space-y-2 text-center text-xs mb-4">
                      <div className="flex items-center gap-2 justify-center bg-white/20 px-3 py-1 rounded">
                        <span>✓</span>
                        <span>Valid Ticket</span>
                      </div>
                      <div className="flex items-center gap-2 justify-center bg-white/20 px-3 py-1 rounded">
                        <span>✓</span>
                        <span>Digital Entry</span>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-4 pt-4 border-t border-red-400 text-xs opacity-75 text-center w-full">
                      <p className="font-bold">Eventify</p>
                      <p>{new Date().toLocaleDateString()}</p>
                      <p className="text-xs mt-2 opacity-60">Show this QR code at entry</p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-4">📌 Save your ticket - you'll need it for entry. You can screenshot or download above.</p>
            </div>

            <div className="flex gap-4 justify-center">
              <button 
                onClick={onNavigateBack}
                className="bg-gray-700 text-white px-8 py-3 rounded-lg hover:bg-gray-600 font-semibold transition"
              >
                Back to Events
              </button>
              <button 
                onClick={downloadTicket}
                className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 font-semibold transition flex items-center gap-2"
              >
                📥 Download Ticket
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 py-12 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="mb-2">Made with 💜 for event lovers</p>
            <p className="text-sm text-gray-500">Eventify v2.0 • Powered by innovation</p>
          </div>
        </footer>
      </div>
    );
  }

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

      {/* Back Button for Mobile */}
      <div className="bg-gray-900 shadow-sm border-b border-gray-800 p-4">
        <div className="max-w-7xl mx-auto">
          <button 
            onClick={onNavigateBack}
            className="text-gray-700 hover:text-red-600 font-semibold flex items-center gap-2"
          >
            ← Back to Events
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Step Indicator */}
        <div className="mb-12">
          <div className="flex justify-center items-center gap-8">
            <div className={`flex items-center gap-3 ${step === 'details' || step === 'summary' ? 'opacity-100' : 'opacity-50'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${step === 'details' || step === 'summary' ? 'bg-red-600' : 'bg-gray-400'}`}>
                1
              </div>
              <span className="font-semibold text-gray-900">Booking Details</span>
            </div>
            <div className="w-16 h-1 bg-gray-300"></div>
            <div className={`flex items-center gap-3 ${step === 'summary' ? 'opacity-100' : 'opacity-50'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${step === 'summary' ? 'bg-red-600' : 'bg-gray-400'}`}>
                2
              </div>
              <span className="font-semibold text-gray-900">Review & Confirm</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form / Summary */}
          <div className="lg:col-span-2">
            {step === 'details' && (
              <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Booking Information</h2>

                {/* Ticket Selection */}
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-gray-200 mb-3">Number of Tickets</label>
                  <div className="flex gap-3 flex-wrap">
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <button
                        key={num}
                        onClick={() => setTickets(num)}
                        className={`px-6 py-3 rounded-lg font-semibold transition ${
                          tickets === num
                            ? 'bg-red-600 text-white shadow-lg'
                            : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={tickets}
                      onChange={(e) => setTickets(Math.max(1, parseInt(e.target.value) || 1))}
                      className="px-4 py-2 border border-gray-300 rounded-lg outline-none focus:border-red-600"
                      placeholder="Custom"
                    />
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="bg-red-50 border-l-4 border-red-600 p-4 mb-6">
                    <p className="text-red-700 font-semibold">❌ {error}</p>
                  </div>
                )}

                {/* Personal Information */}
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-white mb-4">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-gray-600 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-gray-600 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-gray-600 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
                    />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-gray-600 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
                    />
                  </div>
                </div>

                {/* Address Information */}
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-white mb-4">Address</h3>
                  <div className="space-y-4">
                    <input
                      type="text"
                      name="address"
                      placeholder="Street Address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-600 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="px-4 py-3 border border-gray-600 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
                      />
                      <input
                        type="text"
                        name="postalCode"
                        placeholder="Postal Code"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className="px-4 py-3 border border-gray-600 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Information */}
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-white mb-4">Payment Information</h3>
                  <div className="space-y-4">
                    <input
                      type="text"
                      name="cardName"
                      placeholder="Cardholder Name"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-600 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
                    />
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="Card Number (16 digits)"
                      value={formData.cardNumber}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\s/g, '').slice(0, 16);
                        setFormData(prev => ({
                          ...prev,
                          cardNumber: value
                        }));
                      }}
                      className="w-full px-4 py-3 border border-gray-600 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="expiryDate"
                        placeholder="MM/YY"
                        value={formData.expiryDate}
                        onChange={(e) => {
                          let value = e.target.value.replace(/\D/g, '').slice(0, 4);
                          if (value.length >= 2) {
                            value = value.slice(0, 2) + '/' + value.slice(2);
                          }
                          setFormData(prev => ({
                            ...prev,
                            expiryDate: value
                          }));
                        }}
                        className="px-4 py-3 border border-gray-600 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
                      />
                      <input
                        type="password"
                        name="cvv"
                        placeholder="CVV"
                        maxLength="3"
                        value={formData.cvv}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '').slice(0, 3);
                          setFormData(prev => ({
                            ...prev,
                            cvv: value
                          }));
                        }}
                        className="px-4 py-3 border border-gray-600 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Continue Button */}
                <button
                  onClick={handleContinue}
                  className="w-full bg-red-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition"
                >
                  Continue to Review
                </button>
              </div>
            )}

            {step === 'summary' && (
              <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Review Your Booking</h2>

                {/* Event Summary */}
                <div className="border border-gray-700 bg-gray-800 rounded-lg p-6 mb-8">
                  <h3 className="font-bold text-lg text-white mb-4">Event Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Event:</span>
                      <span className="font-semibold text-white">{eventData?.title}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Date:</span>
                      <span className="font-semibold text-white">{eventData?.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Time:</span>
                      <span className="font-semibold text-white">{eventData?.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Location:</span>
                      <span className="font-semibold text-white">{eventData?.location}</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-gray-700">
                      <span className="text-gray-400">Number of Tickets:</span>
                      <span className="font-bold text-red-400 text-lg">{tickets}</span>
                    </div>
                  </div>
                </div>

                {/* Attendee Summary */}
                <div className="border border-gray-700 bg-gray-800 rounded-lg p-6 mb-8">
                  <h3 className="font-bold text-lg text-white mb-4">Attendee Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Name:</span>
                      <span className="font-semibold text-white">{formData.firstName} {formData.lastName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Email:</span>
                      <span className="font-semibold text-white">{formData.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Phone:</span>
                      <span className="font-semibold text-white">{formData.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Address:</span>
                      <span className="font-semibold text-white">{formData.city}, {formData.postalCode}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={() => setStep('details')}
                    className="flex-1 bg-gray-700 text-gray-100 py-4 rounded-lg font-bold hover:bg-gray-600 transition"
                  >
                    ← Back to Edit
                  </button>
                  <button
                    onClick={handleBooking}
                    disabled={isBooking}
                    className="flex-1 bg-red-600 text-white py-4 rounded-lg font-bold hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isBooking ? '⏳ Processing...' : 'Confirm & Pay'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Price Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6 sticky top-24">
              <h3 className="text-lg font-bold text-white mb-6">Order Summary</h3>

              {/* Event Image */}
              <div className="mb-6 rounded-lg overflow-hidden">
                <img
                  src={eventData?.image}
                  alt={eventData?.title}
                  className="w-full h-48 object-cover"
                />
              </div>

              {/* Event Title */}
              <h4 className="font-bold text-white mb-4 line-clamp-2">{eventData?.title}</h4>

              {/* Pricing Breakdown */}
              <div className="border-t border-gray-700 pt-4 mb-4">
                <div className="flex justify-between mb-3">
                  <span className="text-gray-400">Price per ticket:</span>
                  <span className="font-semibold text-white">₹{ticketPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between mb-3">
                  <span className="text-gray-400">Number of tickets:</span>
                  <span className="font-semibold text-white">{tickets}</span>
                </div>
                <div className="flex justify-between mb-3">
                  <span className="text-gray-400">Booking fee:</span>
                  <span className="font-semibold text-white">₹{Math.floor(totalPrice * 0.05)}</span>
                </div>
              </div>

              {/* Total */}
              <div className="border-t border-gray-700 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold">Total Amount:</span>
                  <span className="text-2xl font-bold text-red-400">₹{(totalPrice + Math.floor(totalPrice * 0.05)).toLocaleString()}</span>
                </div>
              </div>

              {/* Security Badge */}
              <div className="bg-green-900 border border-green-700 rounded-lg p-3 mt-6">
                <div className="flex items-center gap-2 text-sm text-green-300">
                  <span>🔒</span>
                  <span>Secure payment processing</span>
                </div>
              </div>

              {/* Event Info */}
              <div className="bg-blue-900 border border-blue-800 rounded-lg p-3 mt-4">
                <p className="text-xs text-blue-300">
                  <span className="font-semibold">📍</span> {eventData?.location}
                </p>
                <p className="text-xs text-blue-300 mt-1">
                  <span className="font-semibold">📅</span> {eventData?.date}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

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

export default Booking;
