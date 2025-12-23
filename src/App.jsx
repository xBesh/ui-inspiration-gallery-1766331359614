import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Search, Grid, List, Heart, Eye, MessageCircle, Bookmark, TrendingUp, Clock, Award } from 'lucide-react';

// Mock data for shots
const mockShots = [
  {
    id: 1,
    title: "E-commerce Dashboard",
    author: "Sarah Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    likes: 234,
    views: 12500,
    comments: 45,
    tags: ["Dashboard", "E-commerce", "Analytics"],
    isPro: true
  },
  {
    id: 2,
    title: "Mobile Banking App",
    author: "Alex Rivera",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    likes: 567,
    views: 23400,
    comments: 89,
    tags: ["Mobile", "Finance", "UI/UX"],
    isPro: true
  },
  {
    id: 3,
    title: "Social Media Feed",
    author: "Emma Wilson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=600&fit=crop",
    likes: 892,
    views: 45600,
    comments: 123,
    tags: ["Social", "Feed", "Mobile"],
    isPro: false
  },
  {
    id: 4,
    title: "Fitness Tracking Dashboard",
    author: "Michael Park",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    likes: 445,
    views: 18900,
    comments: 67,
    tags: ["Health", "Dashboard", "Analytics"],
    isPro: true
  },
  {
    id: 5,
    title: "Restaurant Menu App",
    author: "Lisa Anderson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop",
    likes: 678,
    views: 29300,
    comments: 91,
    tags: ["Food", "Mobile", "Menu"],
    isPro: false
  },
  {
    id: 6,
    title: "Travel Booking Interface",
    author: "David Kim",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop",
    likes: 923,
    views: 51200,
    comments: 156,
    tags: ["Travel", "Booking", "Web"],
    isPro: true
  },
  {
    id: 7,
    title: "Music Player UI",
    author: "Sophie Martinez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    likes: 1234,
    views: 67800,
    comments: 203,
    tags: ["Music", "Player", "Mobile"],
    isPro: true
  },
  {
    id: 8,
    title: "Task Management Board",
    author: "James Taylor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
    likes: 556,
    views: 22100,
    comments: 78,
    tags: ["Productivity", "Dashboard", "Web"],
    isPro: false
  }
];

const categories = [
  { name: "All", icon: Grid },
  { name: "Trending", icon: TrendingUp },
  { name: "Recent", icon: Clock },
  { name: "Popular", icon: Award }
];

const filters = ["Animation", "Branding", "Illustration", "Mobile", "Print", "Product Design", "Typography", "Web Design"];

function ShotCard({ shot }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div 
      className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img 
          src={shot.image} 
          alt={shot.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white font-semibold text-lg mb-2">{shot.title}</h3>
            <div className="flex gap-2 flex-wrap">
              {shot.tags.map((tag, idx) => (
                <span key={idx} className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded text-white text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex gap-2">
            <button 
              onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
              className={`p-2 rounded-lg backdrop-blur-sm transition-all ${isLiked ? 'bg-pink-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'}`}
            >
              <Heart className="w-4 h-4" fill={isLiked ? "currentColor" : "none"} />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); setIsSaved(!isSaved); }}
              className={`p-2 rounded-lg backdrop-blur-sm transition-all ${isSaved ? 'bg-blue-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'}`}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>

      {/* Author Info */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src={shot.avatar} 
            alt={shot.author}
            className="w-8 h-8 rounded-full"
          />
          <div>
            <p className="font-medium text-gray-900 text-sm">{shot.author}</p>
            {shot.isPro && (
              <span className="text-xs text-pink-500 font-medium">PRO</span>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-gray-500 text-sm">
          <div className="flex items-center gap-1">
            <Heart className="w-4 h-4" />
            <span>{shot.likes}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            <span>{(shot.views / 1000).toFixed(1)}k</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [viewMode, setViewMode] = useState("grid");

  const toggleFilter = (filter) => {
    setSelectedFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">UI</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Inspire</span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-gray-700 hover:text-gray-900 font-medium">Inspiration</Link>
              <Link to="/designers" className="text-gray-700 hover:text-gray-900 font-medium">Find Designers</Link>
              <Link to="/jobs" className="text-gray-700 hover:text-gray-900 font-medium">Jobs</Link>
              <Link to="/blog" className="text-gray-700 hover:text-gray-900 font-medium">Blog</Link>
            </nav>

            {/* Search & Actions */}
            <div className="flex items-center gap-4">
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 w-64"
                />
              </div>
              <button className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors font-medium text-sm">
                Upload
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Categories */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 py-4 overflow-x-auto">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                    selectedCategory === category.name
                      ? 'bg-pink-50 text-pink-600 font-medium'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3 overflow-x-auto flex-1">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => toggleFilter(filter)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap text-sm transition-all ${
                    selectedFilters.includes(filter)
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-2 ml-4">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {mockShots.map((shot) => (
            <ShotCard key={shot.id} shot={shot} />
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <button className="px-8 py-3 bg-white border-2 border-gray-300 rounded-lg hover:border-gray-400 transition-colors font-medium text-gray-700">
            Load More Shots
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">For Designers</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Go Pro!</a></li>
                <li><a href="#" className="hover:text-gray-900">Explore design work</a></li>
                <li><a href="#" className="hover:text-gray-900">Design blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Hire Designers</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Post a job opening</a></li>
                <li><a href="#" className="hover:text-gray-900">Browse designers</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">About</a></li>
                <li><a href="#" className="hover:text-gray-900">Careers</a></li>
                <li><a href="#" className="hover:text-gray-900">Support</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Help Center</a></li>
                <li><a href="#" className="hover:text-gray-900">Terms of Service</a></li>
                <li><a href="#" className="hover:text-gray-900">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
            <p>© 2024 UI Inspire. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </Router>
  );
}

export default App;