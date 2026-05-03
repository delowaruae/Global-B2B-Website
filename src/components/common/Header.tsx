import React, { useState } from 'react';
import { Search, Menu, ShoppingCart, User, Globe, ChevronDown, Bell } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      {/* Top Bar - Refined */}
      <div className="bg-slate-50 border-b border-slate-100 py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[11px] font-medium text-slate-500 uppercase tracking-wider">
          <div className="flex space-x-6">
            <span className="flex items-center gap-1 cursor-pointer hover:text-primary"><Globe size={12} /> English - USD</span>
            <Link to="/suppliers" className="hover:text-primary">For Suppliers</Link>
            <Link to="/about" className="hover:text-primary">About Us</Link>
          </div>
          <div className="flex space-x-6">
            <Link to="/help" className="hover:text-primary">Help Center</Link>
            <Link to="/feedback" className="hover:text-primary">Feedback</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-6">
        {/* Logo - Sleek Interface style */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-white font-black text-lg">T</span>
          </div>
          <span className="text-xl font-black text-slate-800 tracking-tighter hidden sm:inline">Trade<span className="text-primary">Connect</span></span>
        </Link>

        {/* Search Bar - Sleek Interface style */}
        <form onSubmit={handleSearch} className="flex-1 max-w-2xl relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Search size={16} />
          </div>
          <input 
            type="text" 
            placeholder="Search for products, suppliers or regions..." 
            className="w-full h-10 bg-slate-50 border border-slate-300 rounded-full pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="absolute right-1 top-1 h-8 bg-primary text-white px-4 rounded-full text-xs font-bold hover:bg-primary-dark transition-colors hidden sm:block">
            Search
          </button>
        </form>

        {/* Actions */}
        <div className="flex items-center space-x-6 flex-shrink-0">
          <Link to="/inquiries" className="relative group text-slate-600 hover:text-primary transition-colors">
            <Bell size={20} />
            <span className="absolute -top-2 -right-2 bg-accent text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">2</span>
          </Link>

          <Link to="/dashboard" className="text-slate-600 hover:text-primary transition-colors">
            <User size={20} />
          </Link>

          <div className="flex items-center gap-4 ml-2">
            <Link to="/signin" className="text-slate-600 text-sm font-black uppercase tracking-widest hover:text-primary hidden md:block">Sign In</Link>
            <Link to="/inquiries" className="bg-primary text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-105 transition-all">Post RFQ</Link>
          </div>
        </div>
      </div>

      {/* Nav Bar */}
      <nav className="bg-white border-t border-slate-100 px-4 hidden md:block overflow-x-auto">
        <div className="max-w-7xl mx-auto flex items-center text-sm font-semibold">
          <div 
            className="relative"
            onMouseEnter={() => setIsCategoryOpen(true)}
            onMouseLeave={() => setIsCategoryOpen(false)}
          >
            <button className="flex items-center gap-2 text-slate-700 py-3 pr-6 hover:text-primary transition-colors whitespace-nowrap">
              <Menu size={18} /> Categories <ChevronDown size={14} />
            </button>
            {isCategoryOpen && (
              <div className="absolute top-full left-0 w-64 bg-white shadow-xl border border-slate-200 py-2 rounded-b-xl overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200">
                {['Consumer Electronics', 'Industrial Machinery', 'Home & Kitchen', 'Fashion & Apparel', 'Auto Parts', 'Health & Beauty'].map(cat => (
                  <Link key={cat} to={`/categories`} className="block px-4 py-2.5 hover:bg-primary-light hover:text-primary transition-colors text-slate-600 font-medium">
                    {cat}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex space-x-8 h-full border-l border-slate-100 pl-6">
            <Link to="/new-arrivals" className="py-3 text-slate-600 hover:text-primary transition-colors">New Arrivals</Link>
            <Link to="/top-ranked" className="py-3 text-slate-600 hover:text-primary transition-colors">Top-Ranked</Link>
            <Link to="/trade-shows" className="py-3 text-slate-600 hover:text-primary transition-colors flex items-center gap-1 tracking-tight">
               Trade Shows <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full font-bold">LIVE</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
