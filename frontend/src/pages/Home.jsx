import React, { useState } from 'react';
import Navbar from '../components/Navbar';

const Home = ({ onNavigateToEvents, onNavigateToAbout, onNavigateToContact, onNavigateToProfile, user, onLogout, onLoginClick, onSignupClick, onNavigateToOrganizerDashboard, onNavigateToAdminDashboard, onNavigateToHome }) => {
  const [location, setLocation] = useState('Mumbai');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = [
    'Entertainment',
    'Educational & Business',
    'Cultural & Arts',
    'Sports & Fitness',
    'Technology & Innovation',
    'Travel & Adventure'
  ];

  const eventFilters = ['All', 'Today', 'Tomorrow', 'This Weekend', 'Free'];

  const popularEvents = [
    {
      id: 1,
      title: 'Lakeside Camping at Pawna',
      date: 'NOV 25-26',
      location: 'Adventure Geek - Explore the Unexplored, Mumbai',
      time: '8:30 AM - 7:30 PM',
      price: 'INR 1,400',
      interested: 14,
      category: 'Travel & Adventure',
      month: 'NOV',
      image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Sound Of Christmas 2023',
      date: 'DEC 02',
      location: 'Bal Gandharva Rang Mandir, Mumbai',
      time: '6:30 PM - 9:30 PM',
      price: 'INR 499',
      interested: 16,
      category: 'Cultural & Arts',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Meet the Royal College of Art in Mumbai 2023',
      date: 'DEC 02',
      location: 'Sofitel Mumbai BKC, Mumbai',
      time: '10 AM - 5 PM',
      price: 'FREE',
      interested: 0,
      category: 'Educational & Business',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'Global Engineering Education Expo 2023',
      date: 'DEC 03',
      location: 'Play The Turf, Malad, Mumbai',
      time: '10 AM - 2 PM',
      price: 'INR 399',
      interested: 48,
      category: 'Educational & Business',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&h=300&fit=crop'
    },
    {
      id: 5,
      title: 'Cricket Business Meetup',
      date: 'DEC 08',
      location: 'The St. Regis, Mumbai',
      time: '6:30 PM - 9:30 PM',
      price: 'FREE',
      interested: 0,
      category: 'Sports & Fitness',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop'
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
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&h=300&fit=crop'
    }
  ];

  const onlineEvents = [
    {
      id: 1,
      title: 'The Road to Jobs and Internships: Starting with LinkedIn Webinar',
      date: 'JAN 13',
      time: '6 PM - 7:30 PM',
      price: 'INR 49',
      interested: 21,
      category: 'Educational & Business',
      month: 'JAN',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Online Zumba Dance Fitness Class over Zoom',
      date: 'NOV 29',
      time: '7 PM - 8 PM',
      price: 'FREE',
      interested: 10,
      category: 'Sports & Fitness',
      month: 'NOV',
      image: 'https://www.growinnsteps.com/wp-content/uploads/2022/06/dancer-zumba-fitness-training-dance-studio-scaled-1.jpg'
    },
    {
      id: 3,
      title: 'Easy book folding: Christmas edition',
      date: 'DEC 12',
      time: '4 PM - 5:30 PM',
      price: 'CAD 7',
      interested: 10,
      category: 'Cultural & Arts',
      month: 'DEC',
      image: 'https://i.pinimg.com/originals/49/96/42/4996425002557d0a7e74568b3efa61b8.jpg'
    },
    {
      id: 4,
      title: 'Voices from the Rome Synod: An evening with Austen Ivereigh',
      date: 'DEC 14',
      time: '1 PM - 2 PM',
      price: 'FREE',
      interested: 37,
      category: 'Cultural & Arts',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500&h=300&fit=crop'
    },
    {
      id: 5,
      title: 'HackerX - Zurich (Full-Stack) 11/29 (Virtual)',
      date: 'NOV 29',
      time: '11:30 AM - 1:30 PM',
      price: 'USD 0 - 50',
      interested: 16,
      category: 'Technology & Innovation',
      month: 'NOV',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop'
    },
    {
      id: 6,
      title: 'FRIENDS OF THE METAVERSE: Season of Innovation 2023',
      date: 'DEC 07',
      time: '10:30 AM - 5 PM',
      price: 'USD 0 - 150',
      interested: 10,
      category: 'Technology & Innovation',
      month: 'DEC',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&h=300&fit=crop'
    }
  ];

  // Filter functions
  const filteredPopularEvents = popularEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         event.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredOnlineEvents = onlineEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         event.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const EventCard = ({ event, isOnline = false }) => (
    <div className="group bg-gradient-to-br from-slate-900 via-gray-900 to-black border border-purple-500/20 rounded-lg shadow-lg hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-500 overflow-hidden transform hover:-translate-y-2 hover:border-purple-400/50 backdrop-blur-sm">
      {/* Image Container */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-purple-600 to-pink-600">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20"></div>
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-500 to-yellow-400 text-gray-900 px-2.5 py-1 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm">
          {event.category}
        </div>
        
        {/* Wishlist Button */}
        <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 backdrop-blur-sm border border-white/30">
          <span className="text-sm">🤍</span>
        </button>
        
        {/* Date Badge */}
        <div className="absolute bottom-3 left-3">
          <div className="text-white">
            <div className="font-bold text-xs text-gray-200 uppercase tracking-wide">{event.date?.slice(0, 3)}</div>
            <div className="font-black text-lg leading-tight">{event.date?.split(' ')[0]}</div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 space-y-2">
        <h3 className="font-bold text-white line-clamp-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-pink-300 group-hover:bg-clip-text transition-all duration-300 text-sm leading-tight">
          {event.title}
        </h3>
        
        {/* Location */}
        {!isOnline && (
          <div className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-pink-300 transition-colors">
            <span className="text-pink-400">📍</span>
            <span className="font-medium line-clamp-1">{event.location}</span>
          </div>
        )}

        {/* Time Info */}
        <div className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-purple-300 transition-colors">
          <span className="text-purple-400">⏰</span>
          <span className="font-medium">{event.time}</span>
        </div>

        {/* Stats Row */}
        <div className="flex items-center justify-between pt-1.5 border-t border-purple-500/10">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">₹{event.price?.replace('₹', '').replace('INR ', '').replace('CAD ', '').replace('USD ', '') || '0'}</span>
            {event.interested > 0 && (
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

        {/* Button */}
        <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-3 py-1.5 rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/40 transform hover:scale-105 border border-purple-400/30 active:scale-95">
          🎫 Book
        </button>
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

      {/* Hero Section with Background Image */}
      <section 
        className="relative text-white py-20 md:py-32 overflow-hidden"
        style={{
          backgroundImage: 'linear-gradient(135deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.5) 100%), url(https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=600&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-pink-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6 md:mb-8 inline-block">
            <span className="bg-white/20 backdrop-blur-md text-white px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-semibold border border-white/30">
              ✨ Discover Amazing Events Near You
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight drop-shadow-lg">
            <span className="bg-gradient-to-r from-yellow-200 via-white to-pink-200 bg-clip-text text-transparent">
              Don't Miss Out!
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 md:mb-12 text-white/90 drop-shadow-md">
            Discover the most vibrant events happening locally and globally. From concerts to conferences, we have it all.
          </p>
          
          {/* Search Bar */}
          <div className="bg-white/95 backdrop-blur-md rounded-xl md:rounded-2xl p-2 mb-6 md:mb-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <div className="flex flex-col md:flex-row gap-2 md:gap-3">
              <div className="flex-1 flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 md:py-3">
                <span className="text-xl md:text-2xl">🔍</span>
                <input 
                  type="text" 
                  placeholder="Search events, categories, locations..." 
                  className="w-full outline-none text-gray-800 placeholder-gray-500 text-sm md:text-lg"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="hidden md:flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 font-semibold">
                📍 Detect Location
              </button>
              <button className="md:hidden bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-xl font-semibold text-sm">
                Search
              </button>
            </div>
          </div>

          {/* Location Selection with Animation */}
          <div className="flex justify-center gap-2 md:gap-4 flex-wrap">
            {['Mumbai', 'Online'].map((loc) => (
              <button 
                key={loc}
                className={`px-4 md:px-8 py-2 md:py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 backdrop-blur-md border-2 text-sm md:text-base ${
                  location === loc 
                    ? 'bg-white text-purple-600 border-white shadow-lg scale-105' 
                    : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
                }`}
                onClick={() => setLocation(loc)}
              >
                {loc === 'Mumbai' ? '📍' : '🌐'} {loc}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 md:py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 md:mb-3 bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
              Explore Categories
            </h2>
            <p className="text-gray-400 text-sm md:text-lg">Find events that match your interests</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {[
              { name: 'Entertainment', emoji: '🎭' },
              { name: 'Educational & Business', emoji: '💼' },
              { name: 'Cultural & Arts', emoji: '🎨' },
              { name: 'Sports & Fitness', emoji: '⚽' },
              { name: 'Technology & Innovation', emoji: '💻' },
              { name: 'Travel & Adventure', emoji: '✈️' }
            ].map((cat) => (
              <button 
                key={cat.name}
                onClick={() => setSelectedCategory(selectedCategory === cat.name ? 'All' : cat.name)}
                className={`group p-4 md:p-6 border-2 rounded-xl md:rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-center font-semibold ${
                  selectedCategory === cat.name
                    ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white border-purple-600 shadow-lg'
                    : 'bg-gray-800 border-gray-700 hover:border-purple-500 text-white'
                }`}
              >
                <div className={`text-3xl md:text-4xl mb-2 md:mb-3 group-hover:scale-125 transition-transform duration-300`}>
                  {cat.emoji}
                </div>
                <span className={`text-xs md:text-sm ${selectedCategory === cat.name ? 'text-white' : 'text-gray-200 group-hover:text-purple-400'}`}>
                  {cat.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Events in Mumbai */}
      <section className="py-12 md:py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 md:mb-3 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Popular Events in Mumbai
            </h2>
            <p className="text-gray-300 text-sm md:text-base">Trending events happening near you</p>
          </div>
          
          {/* Filters */}
          <div className="flex gap-2 md:gap-3 mb-8 md:mb-12 overflow-x-auto pb-2 md:pb-3 scroll-smooth">
            {['All', 'Today', 'Tomorrow', 'This Weekend', 'Free'].map((filter) => (
              <button 
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 md:px-6 py-2 md:py-3 rounded-full border-2 whitespace-nowrap font-semibold transition-all duration-300 transform hover:scale-105 text-sm md:text-base ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-purple-600 shadow-lg'
                    : 'border-gray-700 bg-gray-800 text-gray-300 hover:border-purple-500 hover:text-purple-400'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Search Results Info */}
          {searchQuery && (
            <div className="mb-6 p-3 md:p-4 bg-blue-900/40 border border-blue-700 rounded-lg text-sm md:text-base">
              <p className="text-blue-300">
                <span className="font-semibold">🔍 Search Results:</span> Found {filteredPopularEvents.length} event{filteredPopularEvents.length !== 1 ? 's' : ''} matching "{searchQuery}"
                {selectedCategory !== 'All' && ` in ${selectedCategory}`}
              </p>
            </div>
          )}

          {/* Events Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mb-8 md:mb-12">
            {filteredPopularEvents.length > 0 ? (
              filteredPopularEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))
            ) : (
              <div className="col-span-full text-center py-8 md:py-12">
                <div className="text-5xl md:text-6xl mb-4">🔍</div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">No events found</h3>
                <p className="text-gray-400 mb-6 text-sm md:text-base">Try adjusting your search or filter criteria</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 md:px-8 py-2 md:py-3 rounded-xl font-semibold hover:shadow-lg text-sm md:text-base"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          <div className="text-center">
            <button 
              onClick={onNavigateToEvents} 
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 md:px-10 py-3 md:py-4 rounded-xl hover:shadow-xl hover:shadow-purple-500/50 flex items-center gap-2 mx-auto font-semibold text-sm md:text-lg transition-all duration-300 transform hover:scale-105"
            >
              See More Events →
            </button>
          </div>
        </div>
      </section>

      {/* Online Events */}
      <section 
        className="py-16 relative overflow-hidden"
        style={{
          backgroundImage: 'linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.7) 100%), url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              🌐 Discover Online Events
            </h2>
            <p className="text-gray-200 text-lg">Join the best online workshops, webinars & conferences</p>
          </div>

          {/* Search Results Info */}
          {searchQuery && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-800">
                <span className="font-semibold">🔍 Online Event Results:</span> Found {filteredOnlineEvents.length} event{filteredOnlineEvents.length !== 1 ? 's' : ''} matching "{searchQuery}"
              </p>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredOnlineEvents.length > 0 ? (
              filteredOnlineEvents.map((event) => (
                <EventCard key={event.id} event={event} isOnline={true} />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="text-6xl mb-4">🌐</div>
                <h3 className="text-2xl font-bold text-white mb-2">No online events found</h3>
                <p className="text-gray-300 mb-6">Try adjusting your search or filter criteria</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          <div className="text-center">
            <button 
              onClick={onNavigateToEvents} 
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-xl hover:shadow-xl hover:shadow-blue-500/50 flex items-center gap-2 mx-auto font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Browse Online Events →
            </button>
          </div>
        </div>
      </section>

      {/* Curated Events */}
      <section 
        className="py-20 relative overflow-hidden bg-gray-800"
        style={{
          backgroundImage: 'linear-gradient(135deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.3) 100%)'
        }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Events Curated Just For You! 🎯
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Get personalized event suggestions based on your interests. Never miss an event you'll love!
          </p>
          <button 
            onClick={onNavigateToEvents} 
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-4 rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 font-semibold text-lg transition-all duration-300 transform hover:scale-105 inline-block"
          >
            Explore Personalized Events
          </button>
        </div>
      </section>

      {/* Trending Events */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              🌍 Trending Events Worldwide
            </h2>
            <p className="text-gray-300">Hottest events happening around the globe</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                name: 'India', 
                flag: '🇮🇳', 
                image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=500&h=400&fit=crop',
                color: 'from-orange-400 to-orange-600' 
              },
              { 
                name: 'United States', 
                flag: '🇺🇸', 
                image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=500&h=400&fit=crop',
                color: 'from-blue-400 to-blue-600' 
              },
              { 
                name: 'Australia', 
                flag: '🇦🇺', 
                image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop',
                color: 'from-green-400 to-green-600' 
              },
              { 
                name: 'Canada', 
                flag: '🇨🇦', 
                image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop',
                color: 'from-red-400 to-red-600' 
              },
              { 
                name: 'Belgium', 
                flag: '🇧🇪', 
                image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=400&fit=crop',
                color: 'from-yellow-400 to-yellow-600' 
              },
              { 
                name: 'United Kingdom', 
                flag: '🇬🇧', 
                image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=500&h=400&fit=crop',
                color: 'from-purple-400 to-purple-600' 
              }
            ].map((country, idx) => (
              <div 
                key={idx} 
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 h-72 cursor-pointer"
              >
                {/* Background Image */}
                <img
                  src={country.image}
                  alt={country.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/90 transition-all duration-300"></div>

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  {/* Flag and Title */}
                  <div>
                    <div className="text-5xl mb-3 group-hover:scale-125 transition-transform duration-300">
                      {country.flag}
                    </div>
                    <h3 className="font-bold text-2xl text-white drop-shadow-lg">
                      {country.name}
                    </h3>
                  </div>

                  {/* Bottom Content */}
                  <div className="space-y-3 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white font-semibold text-lg drop-shadow-lg">
                      🎪 Featured Events
                    </p>
                    <p className="text-gray-200 text-sm drop-shadow-md">
                      Experience the best of {country.name}
                    </p>
                    <button className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-2 px-6 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-110 text-sm">
                      Explore →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Create Event CTA */}
      <section 
        className="relative text-white py-24 overflow-hidden"
        style={{
          backgroundImage: 'linear-gradient(135deg, rgba(139, 92, 246, 0.9) 0%, rgba(236, 72, 153, 0.9) 100%), url(https://images.unsplash.com/photo-1540575467063-178f50fcff1e?w=1200&h=600&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="mb-8">
            <span className="text-6xl block mb-4">🎪</span>
            <h2 className="text-5xl font-bold mb-6 drop-shadow-lg">
              Create an Event with Eventify
            </h2>
            <p className="text-xl text-white/95 drop-shadow-md mb-8 max-w-2xl mx-auto">
              Got a show, event, activity, or amazing experience? Partner with us & get listed on Eventify to reach thousands of potential attendees!
            </p>
          </div>
          <button 
            onClick={onNavigateToOrganizerDashboard}
            className="bg-white text-purple-600 px-12 py-4 rounded-xl font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 inline-block text-lg"
          >
            Start Creating Events →
          </button>
        </div>
      </section>

      {/* Newsletter */}
      <section 
        className="py-20 relative overflow-hidden"
        style={{
          backgroundImage: 'linear-gradient(135deg, rgba(249, 240, 255, 0.95) 0%, rgba(240, 249, 255, 0.95) 100%), url(https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=600&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-40 h-40 bg-purple-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-pink-400/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Never Miss an Event! 📬
            </h2>
            <p className="text-gray-600 text-lg">
              Subscribe to our weekly newsletter and get personalized event recommendations delivered to your inbox.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl">
            <input 
              type="email" 
              placeholder="Enter your email address..." 
              className="flex-1 px-6 py-4 rounded-xl bg-white outline-none text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-purple-500 transition-all"
            />
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl hover:shadow-lg font-semibold whitespace-nowrap transition-all duration-300 transform hover:scale-105">
              Subscribe Now
            </button>
          </div>

          <p className="text-center text-sm text-gray-600 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-300">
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
            {/* Company */}
            <div>
              <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                🏢 Company
              </h4>
              <ul className="space-y-3">
                <li><a href="#about" className="hover:text-white hover:translate-x-1 transition-all inline-block">About Us</a></li>
                <li><a href="#contact" className="hover:text-white hover:translate-x-1 transition-all inline-block">Contact Us</a></li>
                <li><a href="#careers" className="hover:text-white hover:translate-x-1 transition-all inline-block">Careers</a></li>
                <li><a href="#press" className="hover:text-white hover:translate-x-1 transition-all inline-block">Press Kit</a></li>
              </ul>
            </div>

            {/* For Organizers */}
            <div>
              <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                📋 For Organizers
              </h4>
              <ul className="space-y-3">
                <li><a href="#create" className="hover:text-white hover:translate-x-1 transition-all inline-block">Create Event</a></li>
                <li><a href="#pricing" className="hover:text-white hover:translate-x-1 transition-all inline-block">Pricing</a></li>
                <li><a href="#features" className="hover:text-white hover:translate-x-1 transition-all inline-block">Features</a></li>
                <li><a href="#organizer-faq" className="hover:text-white hover:translate-x-1 transition-all inline-block">Organizer FAQ</a></li>
              </ul>
            </div>

            {/* For Users */}
            <div>
              <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                👥 For Users
              </h4>
              <ul className="space-y-3">
                <li><a href="#browse" className="hover:text-white hover:translate-x-1 transition-all inline-block">Browse Events</a></li>
                <li><a href="#my-events" className="hover:text-white hover:translate-x-1 transition-all inline-block">My Events</a></li>
                <li><a href="#help" className="hover:text-white hover:translate-x-1 transition-all inline-block">Help Center</a></li>
                <li><a href="#app" className="hover:text-white hover:translate-x-1 transition-all inline-block">Download App</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                ⚖️ Legal
              </h4>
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

export default Home;
