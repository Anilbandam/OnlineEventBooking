import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

const Events = ({ onNavigateToHome, onNavigateToEvents, onNavigateToAbout, onNavigateToContact, onNavigateToProfile, onBookEvent, user, onLogout, onLoginClick, onSignupClick, onNavigateToOrganizerDashboard, onNavigateToAdminDashboard }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [sortBy, setSortBy] = useState('trending');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(true);
  const [organizerEvents, setOrganizerEvents] = useState([]);

  const categories = [
    'All',
    'Entertainment',
    'Educational & Business',
    'Cultural & Arts',
    'Sports & Fitness',
    'Technology & Innovation',
    'Travel & Adventure'
  ];

  const priceRanges = ['All', 'Free', '₹0-500', '₹500-1000', '₹1000-5000', '₹5000+'];
  const locations = ['All', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Online'];

  const allEvents = [
    {
      id: 1,
      title: 'Lakeside Camping at Pawna',
      date: 'NOV 25-26',
      location: 'Mumbai',
      time: '8:30 AM - 7:30 PM',
      price: 'INR 1,400',
      interested: 14,
      category: 'Travel & Adventure',
      month: 'NOV',
      image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500&h=300&fit=crop',
      rating: 4.8,
      reviews: 240
    },
    {
      id: 2,
      title: 'Sound Of Christmas 2023',
      date: 'DEC 02',
      location: 'Mumbai',
      time: '6:30 PM - 9:30 PM',
      price: 'INR 499',
      interested: 16,
      category: 'Cultural & Arts',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=300&fit=crop',
      rating: 4.6,
      reviews: 180
    },
    {
      id: 3,
      title: 'Meet the Royal College of Art in Mumbai 2023',
      date: 'DEC 02',
      location: 'Mumbai',
      time: '10 AM - 5 PM',
      price: 'Free',
      interested: 0,
      category: 'Educational & Business',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      rating: 4.5,
      reviews: 95
    },
    {
      id: 4,
      title: 'Global Engineering Education Expo 2023',
      date: 'DEC 03',
      location: 'Mumbai',
      time: '10 AM - 2 PM',
      price: 'INR 399',
      interested: 48,
      category: 'Educational & Business',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&h=300&fit=crop',
      rating: 4.7,
      reviews: 320
    },
    {
      id: 5,
      title: 'Cricket Business Meetup',
      date: 'DEC 08',
      location: 'Delhi',
      time: '6:30 PM - 9:30 PM',
      price: 'Free',
      interested: 0,
      category: 'Sports & Fitness',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop',
      rating: 4.4,
      reviews: 110
    },
    {
      id: 6,
      title: "Valentine's Day Sail on a Yacht in Mumbai",
      date: 'FEB 14',
      location: 'Mumbai',
      time: '7 AM - 8 PM',
      price: 'INR 2,999',
      interested: 160,
      category: 'Travel & Adventure',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&h=300&fit=crop',
      rating: 4.9,
      reviews: 450
    },
    {
      id: 7,
      title: 'The Road to Jobs and Internships: Starting with LinkedIn Webinar',
      date: 'JAN 13',
      location: 'Online',
      time: '6 PM - 7:30 PM',
      price: 'INR 49',
      interested: 21,
      category: 'Educational & Business',
      month: 'JAN',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      rating: 4.3,
      reviews: 75
    },
    {
      id: 8,
      title: 'Online Zumba Dance Fitness Class over Zoom',
      date: 'NOV 29',
      location: 'Online',
      time: '7 PM - 8 PM',
      price: 'Free',
      interested: 10,
      category: 'Sports & Fitness',
      month: 'NOV',
      image: 'https://images.unsplash.com/photo-1488184994651-26a84d881c64?w=500&h=300&fit=crop',
      rating: 4.5,
      reviews: 200
    },
    {
      id: 9,
      title: 'Easy book folding: Christmas edition',
      date: 'DEC 12',
      location: 'Online',
      time: '4 PM - 5:30 PM',
      price: 'INR 299',
      interested: 10,
      category: 'Cultural & Arts',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500&h=300&fit=crop',
      rating: 4.6,
      reviews: 150
    },
    {
      id: 10,
      title: 'Voices from the Rome Synod: An evening with Austen Ivereigh',
      date: 'DEC 14',
      location: 'Bangalore',
      time: '1 PM - 2 PM',
      price: 'Free',
      interested: 37,
      category: 'Cultural & Arts',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500&h=300&fit=crop',
      rating: 4.7,
      reviews: 280
    },
    {
      id: 11,
      title: 'HackerX - Zurich (Full-Stack) 11/29 (Virtual)',
      date: 'NOV 29',
      location: 'Online',
      time: '11:30 AM - 1:30 PM',
      price: 'INR 2000',
      interested: 16,
      category: 'Technology & Innovation',
      month: 'NOV',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
      rating: 4.8,
      reviews: 360
    },
    {
      id: 12,
      title: 'FRIENDS OF THE METAVERSE: Season of Innovation 2023',
      date: 'DEC 07',
      location: 'Online',
      time: '10:30 AM - 5 PM',
      price: 'INR 5000',
      interested: 10,
      category: 'Technology & Innovation',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&h=300&fit=crop',
      rating: 4.9,
      reviews: 420
    },
    {
      id: 13,
      title: 'Bollywood Music Festival 2026',
      date: 'JAN 25',
      location: 'Mumbai',
      time: '6 PM - 11 PM',
      price: 'INR 799',
      interested: 250,
      category: 'Entertainment',
      month: 'JAN',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&h=300&fit=crop',
      rating: 4.8,
      reviews: 580
    },
    {
      id: 14,
      title: 'Startup Summit Delhi 2026',
      date: 'FEB 01',
      location: 'Delhi',
      time: '9 AM - 6 PM',
      price: 'INR 1500',
      interested: 180,
      category: 'Educational & Business',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      rating: 4.7,
      reviews: 310
    },
    {
      id: 15,
      title: 'Classical Music Concert - Hindustani Raag',
      date: 'JAN 28',
      location: 'Bangalore',
      time: '7 PM - 10 PM',
      price: 'INR 650',
      interested: 92,
      category: 'Cultural & Arts',
      month: 'JAN',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=300&fit=crop',
      rating: 4.9,
      reviews: 220
    },
    {
      id: 16,
      title: 'Marathon - Chennai City Run',
      date: 'FEB 09',
      location: 'Chennai',
      time: '5:30 AM - 9 AM',
      price: 'INR 350',
      interested: 450,
      category: 'Sports & Fitness',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop',
      rating: 4.6,
      reviews: 340
    },
    {
      id: 17,
      title: 'AI & Machine Learning Workshop',
      date: 'FEB 05',
      location: 'Hyderabad',
      time: '2 PM - 6 PM',
      price: 'INR 2500',
      interested: 156,
      category: 'Technology & Innovation',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
      rating: 4.8,
      reviews: 290
    },
    {
      id: 18,
      title: 'Stand-up Comedy Night - Mumbai',
      date: 'JAN 30',
      location: 'Mumbai',
      time: '8 PM - 10:30 PM',
      price: 'INR 450',
      interested: 320,
      category: 'Entertainment',
      month: 'JAN',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&h=300&fit=crop',
      rating: 4.7,
      reviews: 450
    },
    {
      id: 19,
      title: 'Free Yoga Session - Morning Wellness',
      date: 'JAN 31',
      location: 'Delhi',
      time: '6 AM - 7 AM',
      price: 'Free',
      interested: 85,
      category: 'Sports & Fitness',
      month: 'JAN',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop',
      rating: 4.5,
      reviews: 175
    },
    {
      id: 20,
      title: 'Blockchain Conference 2026',
      date: 'FEB 03',
      location: 'Online',
      time: '10 AM - 5 PM',
      price: 'INR 3999',
      interested: 280,
      category: 'Technology & Innovation',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
      rating: 4.9,
      reviews: 410
    },
    {
      id: 21,
      title: 'Food & Wine Festival Bangalore',
      date: 'FEB 08',
      location: 'Bangalore',
      time: '11 AM - 10 PM',
      price: 'INR 1200',
      interested: 520,
      category: 'Entertainment',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=500&h=300&fit=crop',
      rating: 4.8,
      reviews: 680
    },
    {
      id: 22,
      title: 'Digital Marketing Masterclass',
      date: 'FEB 02',
      location: 'Online',
      time: '3 PM - 5 PM',
      price: 'INR 299',
      interested: 145,
      category: 'Educational & Business',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      rating: 4.6,
      reviews: 240
    },
    {
      id: 23,
      title: 'Theatre Play - A Midsummer Night Dream',
      date: 'FEB 06',
      location: 'Mumbai',
      time: '7:30 PM - 10 PM',
      price: 'INR 550',
      interested: 135,
      category: 'Cultural & Arts',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=300&fit=crop',
      rating: 4.8,
      reviews: 260
    },
    {
      id: 24,
      title: 'Car Racing Championship - Hyderabad',
      date: 'FEB 10',
      location: 'Hyderabad',
      time: '2 PM - 7 PM',
      price: 'INR 3000',
      interested: 890,
      category: 'Sports & Fitness',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop',
      rating: 4.9,
      reviews: 720
    },
    {
      id: 25,
      title: 'Web Development Bootcamp',
      date: 'FEB 04',
      location: 'Bangalore',
      time: '9 AM - 5 PM',
      price: 'INR 8999',
      interested: 210,
      category: 'Technology & Innovation',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
      rating: 4.7,
      reviews: 320
    },
    {
      id: 26,
      title: 'Free Community Painting Workshop',
      date: 'JAN 29',
      location: 'Hyderabad',
      time: '4 PM - 6 PM',
      price: 'Free',
      interested: 65,
      category: 'Cultural & Arts',
      month: 'JAN',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop',
      rating: 4.5,
      reviews: 120
    },
    {
      id: 27,
      title: 'Live Concert - Jazz Night',
      date: 'FEB 07',
      location: 'Chennai',
      time: '8 PM - 11 PM',
      price: 'INR 699',
      interested: 280,
      category: 'Entertainment',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&h=300&fit=crop',
      rating: 4.7,
      reviews: 380
    },
    {
      id: 28,
      title: 'Business Networking Lunch',
      date: 'FEB 11',
      location: 'Mumbai',
      time: '12:30 PM - 2 PM',
      price: 'INR 500',
      interested: 98,
      category: 'Educational & Business',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      rating: 4.6,
      reviews: 180
    },
    {
      id: 29,
      title: 'Cricket Match - IPL Finals',
      date: 'MAY 30',
      location: 'Delhi',
      time: '7:30 PM - 11:30 PM',
      price: 'INR 5000',
      interested: 2500,
      category: 'Sports & Fitness',
      month: 'MAY',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop',
      rating: 4.9,
      reviews: 1200
    },
    {
      id: 30,
      title: 'Cybersecurity Seminar',
      date: 'FEB 12',
      location: 'Online',
      time: '2 PM - 4 PM',
      price: 'Free',
      interested: 340,
      category: 'Technology & Innovation',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
      rating: 4.7,
      reviews: 290
    },
    {
      id: 31,
      title: 'Art Exhibition Opening - Modern Art',
      date: 'JAN 27',
      location: 'Bangalore',
      time: '5 PM - 8 PM',
      price: 'INR 200',
      interested: 145,
      category: 'Cultural & Arts',
      month: 'JAN',
      image: 'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=500&h=300&fit=crop',
      rating: 4.8,
      reviews: 210
    },
    {
      id: 32,
      title: 'Adventure Trek - Western Ghats',
      date: 'FEB 15',
      location: 'Mumbai',
      time: '6 AM - 6 PM',
      price: 'INR 1800',
      interested: 340,
      category: 'Travel & Adventure',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500&h=300&fit=crop',
      rating: 4.8,
      reviews: 420
    },
    {
      id: 33,
      title: 'Cryptocurrency Basics Workshop',
      date: 'JAN 26',
      location: 'Chennai',
      time: '3 PM - 5 PM',
      price: 'INR 399',
      interested: 198,
      category: 'Technology & Innovation',
      month: 'JAN',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
      rating: 4.6,
      reviews: 175
    },
    {
      id: 34,
      title: 'Fashion Show - Summer Collection 2026',
      date: 'FEB 13',
      location: 'Mumbai',
      time: '6 PM - 9 PM',
      price: 'INR 1200',
      interested: 580,
      category: 'Entertainment',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&h=300&fit=crop',
      rating: 4.8,
      reviews: 550
    },
    {
      id: 35,
      title: 'Free Workshop - Content Writing',
      date: 'FEB 14',
      location: 'Online',
      time: '4 PM - 5:30 PM',
      price: 'Free',
      interested: 250,
      category: 'Educational & Business',
      month: 'FEB',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      rating: 4.5,
      reviews: 280
    }
  ];

  // Load organiser-added events from localStorage
  useEffect(() => {
    const organizerEventsData = JSON.parse(localStorage.getItem('organizer_events') || '[]');
    setOrganizerEvents(organizerEventsData);
  }, []);

  // Merge organiser events with default events
  const combinedEvents = [...allEvents, ...organizerEvents];

  // Filter and sort events
  let filteredEvents = combinedEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    const matchesLocation = selectedLocation === 'All' || event.location === selectedLocation;
    
    let matchesPrice = selectedPrice === 'All';
    if (selectedPrice !== 'All') {
      const price = parseInt(event.price.replace(/[^\d]/g, '')) || 0;
      if (selectedPrice === 'Free') matchesPrice = price === 0;
      else if (selectedPrice === '₹0-500') matchesPrice = price >= 0 && price <= 500;
      else if (selectedPrice === '₹500-1000') matchesPrice = price > 500 && price <= 1000;
      else if (selectedPrice === '₹1000-5000') matchesPrice = price > 1000 && price <= 5000;
      else if (selectedPrice === '₹5000+') matchesPrice = price > 5000;
    }

    return matchesSearch && matchesCategory && matchesLocation && matchesPrice;
  });

  // Sort events
  if (sortBy === 'trending') {
    filteredEvents.sort((a, b) => b.interested - a.interested);
  } else if (sortBy === 'rating') {
    filteredEvents.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'price-low') {
    filteredEvents.sort((a, b) => {
      const priceA = parseInt(a.price.replace(/[^\d]/g, '')) || 0;
      const priceB = parseInt(b.price.replace(/[^\d]/g, '')) || 0;
      return priceA - priceB;
    });
  } else if (sortBy === 'price-high') {
    filteredEvents.sort((a, b) => {
      const priceA = parseInt(a.price.replace(/[^\d]/g, '')) || 0;
      const priceB = parseInt(b.price.replace(/[^\d]/g, '')) || 0;
      return priceB - priceA;
    });
  }

  // Pagination
  const itemsPerPage = viewMode === 'grid' ? 12 : 10;
  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedEvents = filteredEvents.slice(startIdx, startIdx + itemsPerPage);

  const EventCard = ({ event }) => (
    <div className="group bg-gradient-to-br from-slate-900 via-gray-900 to-black border border-purple-500/20 rounded-lg shadow-lg hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-500 overflow-hidden transform hover:-translate-y-2 hover:border-purple-400/50 backdrop-blur-sm">
      {/* Image Container with Overlay */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-purple-600 to-pink-600">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        {/* Premium Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20"></div>
        
        {/* Category Badge - Top Left */}
        <div className="absolute top-4 left-4">
          <div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg border border-purple-300/40 backdrop-blur-sm group-hover:from-pink-600 group-hover:to-pink-500 transition-all duration-300">
            {event.category}
          </div>
        </div>
        
        {/* Wishlist/Favorite Button - Top Right */}
        <button className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 backdrop-blur-sm border border-white/30">
          <span className="text-lg">🤍</span>
        </button>
        
        {/* Date & Time - Bottom Left */}
        <div className="absolute bottom-4 left-4">
          <div className="text-white">
            <div className="font-bold text-sm text-gray-200 uppercase tracking-wide">{event.date?.slice(0, 3)}</div>
            <div className="font-black text-2xl leading-tight">{event.date?.split(' ')[0]}</div>
            <div className="text-xs text-gray-300 mt-1">⏰ {event.time || '8:30 AM'}</div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-3 space-y-2">
        {/* Title */}
        <div>
          <h3 className="font-bold text-white text-sm leading-tight line-clamp-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-pink-300 group-hover:bg-clip-text transition-all duration-300">
            {event.title}
          </h3>
        </div>
        
        {/* Location */}
        <div className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-purple-300 transition-colors">
          <span className="text-pink-400">📍</span>
          <span className="font-medium line-clamp-1">{event.location}</span>
        </div>

        {/* Stats Row - Price, Interested, Rating */}
        <div className="flex items-center justify-between pt-1.5 border-t border-purple-500/10">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">₹{event.price?.replace('₹', '') || '0'}</span>
            {event.interested && (
              <span className="text-xs text-gray-500 flex items-center gap-0.5">
                <span className="text-red-400">❤️</span>
                {event.interested}
              </span>
            )}
          </div>
          {event.rating && (
            <div className="flex items-center gap-0.5 bg-yellow-500/20 px-1.5 py-0.5 rounded-full border border-yellow-500/30">
              <span className="text-yellow-400 text-xs">⭐</span>
              <span className="text-xs font-bold text-yellow-300">{event.rating}</span>
            </div>
          )}
        </div>

        {/* Footer Button */}
        <div className="pt-1">
          {user ? (
            <button 
              onClick={() => onBookEvent(event)}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-3 py-1.5 rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/40 transform hover:scale-105 border border-purple-400/30 active:scale-95"
            >
              🎫 Book
            </button>
          ) : (
            <button 
              onClick={onLoginClick}
              className="w-full bg-gradient-to-r from-gray-600 to-gray-700 text-white px-3 py-1.5 rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer hover:from-gray-500 hover:to-gray-600"
              title="Please login to book"
            >
              🔐 Login
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const EventListItem = ({ event }) => (
    <div className="group bg-gradient-to-r from-slate-900 via-gray-900 to-black border border-purple-500/20 rounded-xl shadow-xl hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 hover:border-purple-400/50 overflow-hidden hover:-translate-y-1 backdrop-blur-sm">
      <div className="flex gap-5 p-5">
        {/* Image with Badge */}
        <div className="relative w-40 h-32 rounded-lg overflow-hidden flex-shrink-0 border border-purple-500/20 shadow-lg group-hover:shadow-purple-500/30 transition-shadow">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          
          {/* Category Badge - Bottom Left */}
          <div className="absolute bottom-2 left-2 bg-yellow-500/90 backdrop-blur-md text-gray-900 px-2.5 py-1 rounded-full text-xs font-bold shadow-lg border border-yellow-300/40">
            {event.category}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            {/* Title */}
            <h3 className="font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-pink-300 group-hover:bg-clip-text transition-all duration-300 text-base leading-tight mb-3 line-clamp-2">
              {event.title}
            </h3>

            {/* Location */}
            <div className="flex items-center gap-2.5 text-sm text-gray-300 mb-2 hover:text-pink-300 transition-colors">
              <span className="text-pink-400 text-base">📍</span>
              <span className="font-medium">{event.location}</span>
            </div>

            {/* Date & Time */}
            <div className="flex gap-4 text-xs text-gray-400">
              <div className="flex items-center gap-1.5">
                <span>📅</span>
                <span className="font-medium text-gray-300">{event.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>⏰</span>
                <span className="font-medium text-gray-300">{event.time}</span>
              </div>
            </div>
          </div>

          {/* Footer Row */}
          <div className="flex justify-between items-center pt-3 border-t border-purple-500/20">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">₹{event.price?.replace('₹', '') || '0'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-yellow-400 font-bold text-sm">⭐ {event.rating}</span>
                {event.interested && (
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <span className="text-red-400">❤️</span>
                    {event.interested}
                  </span>
                )}
              </div>
            </div>
            
            {user ? (
              <button 
                onClick={() => onBookEvent(event)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-5 py-2 rounded-lg text-xs font-bold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 border border-purple-400/30 active:scale-95"
              >
                Book Now
              </button>
            ) : (
              <button 
                onClick={onLoginClick}
                className="bg-gray-600 text-white px-4 py-1.5 rounded text-xs font-bold cursor-not-allowed hover:bg-gray-500 transition-colors"
                title="Please login to book"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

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
      <section className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">🎉 Discover Events</h1>
          <p className="text-purple-100 mb-6 text-lg">Search and filter thousands of amazing events</p>
          
          {/* Search Bar */}
          <div className="bg-white rounded-xl p-4 flex gap-2 shadow-xl">
            <input 
              type="text" 
              placeholder="Search events, categories, or organizers..." 
              className="flex-1 px-5 py-3 outline-none text-gray-800 bg-transparent"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg hover:shadow-lg font-bold transition-all">
              🔍 Search
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
            <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                ⚙️ Filters
              </h2>

              {/* Category Filter */}
              <div className="mb-8">
                <h3 className="font-bold text-white mb-4">Category</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer hover:bg-gray-700/50 p-2 rounded transition text-gray-300 hover:text-purple-300">
                      <input 
                        type="radio" 
                        name="category"
                        checked={selectedCategory === cat}
                        onChange={() => {
                          setSelectedCategory(cat);
                          setCurrentPage(1);
                        }}
                        className="w-4 h-4"
                      />
                      <span>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8 pb-8 border-b border-gray-700">
                <h3 className="font-bold text-white mb-4">Price Range</h3>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <label key={range} className="flex items-center gap-3 cursor-pointer hover:bg-gray-700/50 p-2 rounded transition text-gray-300 hover:text-purple-300">
                      <input 
                        type="radio" 
                        name="price"
                        checked={selectedPrice === range}
                        onChange={() => {
                          setSelectedPrice(range);
                          setCurrentPage(1);
                        }}
                        className="w-4 h-4"
                      />
                      <span>{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Location Filter */}
              <div>
                <h3 className="font-bold text-white mb-4">Location</h3>
                <div className="space-y-2">
                  {locations.map((loc) => (
                    <label key={loc} className="flex items-center gap-3 cursor-pointer hover:bg-gray-700/50 p-2 rounded transition text-gray-300 hover:text-purple-300">
                      <input 
                        type="radio" 
                        name="location"
                        checked={selectedLocation === loc}
                        onChange={() => {
                          setSelectedLocation(loc);
                          setCurrentPage(1);
                        }}
                        className="w-4 h-4"
                      />
                      <span>{loc}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reset Button */}
              <button 
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedPrice('All');
                  setSelectedLocation('All');
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg hover:shadow-lg transition font-bold"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Events Display */}
          <div className="lg:col-span-3">
            {/* Toolbar */}
            <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-lg p-6 mb-6">
              <div className="flex flex-wrap justify-between items-center gap-4">
                <div className="flex items-center gap-2 text-gray-300">
                  <span className="font-bold text-purple-400">{filteredEvents.length}</span>
                  <span>events found</span>
                </div>

                <div className="flex gap-4">
                  {/* Sort Dropdown */}
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-gray-600 rounded-lg outline-none bg-gray-700 text-white focus:border-purple-500"
                  >
                    <option value="trending">🔥 Trending</option>
                    <option value="rating">⭐ Top Rated</option>
                    <option value="price-low">💰 Price: Low to High</option>
                    <option value="price-high">💰 Price: High to Low</option>
                  </select>

                  {/* View Mode Toggle */}
                  <div className="flex gap-2 border border-gray-600 rounded-lg p-1 bg-gray-700">
                    <button 
                      onClick={() => {
                        setViewMode('grid');
                        setCurrentPage(1);
                      }}
                      className={`px-4 py-1 rounded transition-all ${viewMode === 'grid' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'text-gray-300 hover:text-white'}`}
                    >
                      ⊞ Grid
                    </button>
                    <button 
                      onClick={() => {
                        setViewMode('list');
                        setCurrentPage(1);
                      }}
                      className={`px-4 py-1 rounded transition-all ${viewMode === 'list' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'text-gray-300 hover:text-white'}`}
                    >
                      ≡ List
                    </button>
                  </div>

                  {/* Mobile Filter Toggle */}
                  <button 
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all"
                  >
                    {showFilters ? '✕ Hide' : '⚙️ Show'} Filters
                  </button>
                </div>
              </div>
            </div>

            {/* Events Grid/List */}
            {paginatedEvents.length > 0 ? (
              <div>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {paginatedEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4 mb-8">
                    {paginatedEvents.map((event) => (
                      <EventListItem key={event.id} event={event} />
                    ))}
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-8">
                    <button 
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-50 hover:bg-gray-100"
                    >
                      ← Previous
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button 
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-4 py-2 rounded-lg transition ${
                          currentPage === page 
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                            : 'border border-gray-600 text-gray-300 hover:bg-gray-700'
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button 
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 rounded-lg border border-gray-600 text-gray-300 disabled:opacity-50 hover:bg-gray-700"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-lg p-12 text-center">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-white mb-2">No events found</h3>
                <p className="text-gray-400">Try adjusting your filters or search query</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-300 mt-16">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          {/* Top Section with Logo and Social */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {/* Brand Info */}
            <div>
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                Eventify
              </div>
              <p className="text-gray-400 mb-6 max-w-sm">
                Discover, create, and manage amazing events with Eventify. Your gateway to unforgettable experiences.
              </p>
              {/* Social Media Icons */}
              <div className="flex gap-4">
                <a href="#facebook" className="w-10 h-10 rounded-lg bg-gray-700 hover:bg-purple-600 transition-all flex items-center justify-center hover:scale-110 transform duration-300">
                  f
                </a>
                <a href="#instagram" className="w-10 h-10 rounded-lg bg-gray-700 hover:bg-pink-600 transition-all flex items-center justify-center hover:scale-110 transform duration-300">
                  📷
                </a>
                <a href="#twitter" className="w-10 h-10 rounded-lg bg-gray-700 hover:bg-blue-600 transition-all flex items-center justify-center hover:scale-110 transform duration-300">
                  𝕏
                </a>
                <a href="#youtube" className="w-10 h-10 rounded-lg bg-gray-700 hover:bg-red-600 transition-all flex items-center justify-center hover:scale-110 transform duration-300">
                  ▶
                </a>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-white font-bold text-lg mb-2">Stay Updated</h3>
              <p className="text-gray-400 text-sm mb-4">Subscribe to get the latest events and exclusive offers</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-gray-700">
            <div>
              <h4 className="font-bold text-white mb-4 flex items-center gap-2">🏢 Company</h4>
              <ul className="space-y-3">
                <li><a href="#about" className="hover:text-white hover:translate-x-1 transition-all inline-block">About Us</a></li>
                <li><a href="#contact" className="hover:text-white hover:translate-x-1 transition-all inline-block">Contact Us</a></li>
                <li><a href="#careers" className="hover:text-white hover:translate-x-1 transition-all inline-block">Careers</a></li>
                <li><a href="#press" className="hover:text-white hover:translate-x-1 transition-all inline-block">Press Kit</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4 flex items-center gap-2">📋 For Organizers</h4>
              <ul className="space-y-3">
                <li><a href="#create" className="hover:text-white hover:translate-x-1 transition-all inline-block">Create Event</a></li>
                <li><a href="#pricing" className="hover:text-white hover:translate-x-1 transition-all inline-block">Pricing</a></li>
                <li><a href="#features" className="hover:text-white hover:translate-x-1 transition-all inline-block">Features</a></li>
                <li><a href="#organizer-faq" className="hover:text-white hover:translate-x-1 transition-all inline-block">Organizer FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4 flex items-center gap-2">👥 For Users</h4>
              <ul className="space-y-3">
                <li><a href="#browse" className="hover:text-white hover:translate-x-1 transition-all inline-block">Browse Events</a></li>
                <li><a href="#my-events" className="hover:text-white hover:translate-x-1 transition-all inline-block">My Events</a></li>
                <li><a href="#help" className="hover:text-white hover:translate-x-1 transition-all inline-block">Help Center</a></li>
                <li><a href="#app" className="hover:text-white hover:translate-x-1 transition-all inline-block">Download App</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4 flex items-center gap-2">⚖️ Legal</h4>
              <ul className="space-y-3">
                <li><a href="#terms" className="hover:text-white hover:translate-x-1 transition-all inline-block">Terms of Service</a></li>
                <li><a href="#privacy" className="hover:text-white hover:translate-x-1 transition-all inline-block">Privacy Policy</a></li>
                <li><a href="#cookies" className="hover:text-white hover:translate-x-1 transition-all inline-block">Cookie Policy</a></li>
                <li><a href="#accessibility" className="hover:text-white hover:translate-x-1 transition-all inline-block">Accessibility</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">
              © 2026 Eventify. All rights reserved. ✨
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#security" className="hover:text-white transition-colors">🔒 Security</a>
              <a href="#status" className="hover:text-white transition-colors">📊 Status</a>
              <a href="#sitemap" className="hover:text-white transition-colors">🗺️ Sitemap</a>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="bg-black/50 border-t border-gray-700 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-xs text-gray-500">
            <div>Made with 💜 for event lovers</div>
            <div>Eventify v2.0 • Powered by innovation</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Events;
