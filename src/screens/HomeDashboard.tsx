import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Receipt, HelpCircle, Bell, Calendar, DollarSign, Ticket, ChevronRight, Sparkles, TrendingUp, Clock, Menu, X, User, Search, Settings } from 'lucide-react';
import ScreenLayout from '../components/ScreenLayout';
import logo from '../assets/MyLogo.svg';

const HomeDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    if (searchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside as EventListener);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside as EventListener);
    };
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside as EventListener);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside as EventListener);
    };
  }, [menuOpen]);


  return (
    <ScreenLayout>
      {/* Dark background wrapper — ensures the curve reveals dark behind it, not white */}
      <div className="bg-oxford-900">
        {/* Premium Hero Section */}
        <div className="relative bg-gradient-to-br from-yale-600 via-oxford-900 to-yale-800 px-5 pt-3 pb-8 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-bluebell-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-400/10 rounded-full blur-3xl"></div>
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          
          <div className="relative z-10">
            {/* Top Bar: Search + Bell + Hamburger on the right */}
            <div className="flex items-center justify-end gap-2 mb-3">
              {/* Expandable Search */}
              <div
                ref={searchRef}
                className="flex items-center justify-end transition-[flex] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
                style={{ flex: searchOpen ? '1 1 0%' : '0 0 auto' }}
              >
                <div
                  className="flex items-center rounded-lg border border-white/15 backdrop-blur-sm overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
                  style={{
                    height: '2rem',
                    width: searchOpen ? '100%' : '2rem',
                    background: searchOpen ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.1)',
                    boxShadow: searchOpen ? '0 10px 15px -3px rgba(0,0,0,0.1)' : 'none',
                  }}
                  onClick={() => { if (!searchOpen) { setSearchOpen(true); setMenuOpen(false); } }}
                  role={searchOpen ? undefined : 'button'}
                >
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <Search className="w-4 h-4 text-white" strokeWidth={2} />
                  </div>
                  <div className={`flex-1 flex items-center min-w-0 overflow-hidden transition-all duration-300 ${searchOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search..."
                      className="w-full bg-transparent text-white text-xs placeholder-white/40 outline-none"
                      onKeyDown={(e) => e.key === 'Escape' && setSearchOpen(false)}
                    />
                    {searchQuery && (
                      <button
                        onClick={(e) => { e.stopPropagation(); setSearchQuery(''); searchInputRef.current?.focus(); }}
                        className="w-6 h-6 flex items-center justify-center flex-shrink-0 mr-1 rounded-md hover:bg-white/10 transition-colors"
                      >
                        <X className="w-3 h-3 text-white/60" strokeWidth={2.5} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
              {/* Notification Bell */}
              <button
                onClick={() => navigate('/notifications')}
                className="relative w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/15 hover:bg-white/20 transition-all flex-shrink-0"
              >
                <Bell className="w-4 h-4 text-white" strokeWidth={2} />
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-chocolate-500 rounded-full flex items-center justify-center">
                  <span className="text-[7px] font-bold text-white">3</span>
                </span>
              </button>
              {/* Expandable Menu */}
              <div
                ref={menuRef}
                className="flex items-center justify-end transition-[flex] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
                style={{ flex: menuOpen ? '1 1 0%' : '0 0 auto' }}
              >
                <div
                  className="flex items-center rounded-lg border border-white/15 backdrop-blur-sm overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
                  style={{
                    height: '2rem',
                    width: menuOpen ? '100%' : '2rem',
                    background: menuOpen ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.1)',
                    boxShadow: menuOpen ? '0 10px 15px -3px rgba(0,0,0,0.1)' : 'none',
                  }}
                  onClick={() => { if (!menuOpen) { setMenuOpen(true); setSearchOpen(false); } }}
                  role={menuOpen ? undefined : 'button'}
                >
                  {/* Menu icon (hamburger / X) */}
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <div className="relative w-4 h-4">
                      <Menu className={`w-4 h-4 text-white absolute inset-0 transition-all duration-300 ${menuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'}`} strokeWidth={2} />
                      <X className={`w-4 h-4 text-white absolute inset-0 transition-all duration-300 ${menuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'}`} strokeWidth={2} />
                    </div>
                  </div>
                  {/* Inline nav items with labels */}
                  <div className={`flex-1 flex items-center gap-1.5 pr-1.5 min-w-0 overflow-hidden transition-all duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
                    <button
                      onClick={(e) => { e.stopPropagation(); setMenuOpen(false); navigate('/profile'); }}
                      className="flex-1 flex items-center justify-center gap-1.5 h-6 rounded-md bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <User className="w-3.5 h-3.5 text-white" strokeWidth={2} />
                      <span className="text-[11px] font-semibold text-white whitespace-nowrap">Profile</span>
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); setMenuOpen(false); navigate('/settings'); }}
                      className="flex-1 flex items-center justify-center gap-1.5 h-6 rounded-md bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <Settings className="w-3.5 h-3.5 text-white" strokeWidth={2} />
                      <span className="text-[11px] font-semibold text-white whitespace-nowrap">Settings</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Greeting + Logo (logo centered below notification bell) */}
            <div className="relative mb-3">
              <div>
                <div className="flex items-center gap-1.5 mb-0.5">
                  <Sparkles className="w-3 h-3 text-bluebell-400" strokeWidth={2.5} />
                  <p className="text-[11px] font-semibold text-bluebell-300">Welcome back,</p>
                </div>
                <h2 className="text-xl font-bold text-white mb-0.5">Sarah Johnson</h2>
                <p className="text-[11px] text-bluebell-200">Senior Project Manager</p>
              </div>
              {/* Logo positioned to center below the bell icon: right = menu(2rem) + gap(0.5rem) + halfBell(1rem) - halfLogo(2rem) = 1.5rem */}
              <img src={logo} alt="GoCorp" className="absolute top-0 w-16 h-16 object-contain drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]" style={{ right: 'calc(2rem + 0.5rem + 1rem - 2rem)' }} />
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white/10 backdrop-blur-xl rounded-xl px-2.5 py-2 border border-white/15">
                <Clock className="w-3.5 h-3.5 text-bluebell-300 mb-1" strokeWidth={2.5} />
                <p className="text-[9px] text-white/60 mb-0.5 font-medium">PTO Balance</p>
                <p className="text-lg font-bold text-white leading-none">15.5</p>
                <p className="text-[9px] text-white/50 font-medium mt-0.5">days</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-xl px-2.5 py-2 border border-white/15">
                <TrendingUp className="w-3.5 h-3.5 text-shamrock-400 mb-1" strokeWidth={2.5} />
                <p className="text-[9px] text-white/60 mb-0.5 font-medium">Travel Budget</p>
                <p className="text-lg font-bold text-white leading-none">$2.8K</p>
                <p className="text-[9px] text-white/50 font-medium mt-0.5">remaining</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-xl px-2.5 py-2 border border-white/15">
                <Ticket className="w-3.5 h-3.5 text-chocolate-400 mb-1" strokeWidth={2.5} />
                <p className="text-[9px] text-white/60 mb-0.5 font-medium">Open Tickets</p>
                <p className="text-lg font-bold text-white leading-none">2</p>
                <p className="text-[9px] text-white/50 font-medium mt-0.5">active</p>
              </div>
            </div>
          </div>
        </div>

        {/* Body Content — smooth curved top overlapping the header */}
        <div className="relative bg-neutral-50 rounded-t-[30px] -mt-5 pt-5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        {/* Pending Approvals */}
        <div className="px-5 mb-4">
          <div className="bg-gradient-to-br from-chocolate-500 to-chocolate-600 rounded-2xl px-4 py-3.5 shadow-lg border border-chocolate-400/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                <Bell className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-white text-sm leading-tight">Pending Approvals</h3>
                <p className="text-[11px] text-white/80 font-medium mt-0.5">5 items awaiting review</p>
              </div>
              <button 
                onClick={() => navigate('/approvals')}
                className="bg-white text-chocolate-600 px-3.5 py-1.5 rounded-lg font-bold text-xs hover:bg-chocolate-50 transition-all duration-300 flex items-center gap-1 shadow-sm flex-shrink-0"
              >
                Review
                <ChevronRight size={14} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-5 pb-5">
          <h3 className="text-sm font-bold text-neutral-800 mb-3 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-yale-600" strokeWidth={2.5} />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => navigate('/travel-request')}
              className="group bg-gradient-to-br from-bluebell-50 to-cyan-50 rounded-xl px-3 py-2.5 shadow-sm border border-bluebell-100 active:scale-[0.97] transition-all"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-bluebell-500 to-cyan-500 rounded-lg flex items-center justify-center mb-1.5 shadow-sm">
                <Plane className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <h4 className="font-bold text-neutral-900 text-[11px] text-left leading-tight">Request Travel</h4>
              <p className="text-[9px] text-neutral-500 font-medium text-left mt-0.5">Submit a new trip</p>
            </button>

            <button 
              onClick={() => navigate('/expenses')}
              className="group bg-gradient-to-br from-shamrock-50 to-shamrock-100 rounded-xl px-3 py-2.5 shadow-sm border border-shamrock-200 active:scale-[0.97] transition-all"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-shamrock-500 to-shamrock-600 rounded-lg flex items-center justify-center mb-1.5 shadow-sm">
                <Receipt className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <h4 className="font-bold text-neutral-900 text-[11px] text-left leading-tight">Submit Expense</h4>
              <p className="text-[9px] text-neutral-500 font-medium text-left mt-0.5">Add a new expense</p>
            </button>

            <button 
              onClick={() => navigate('/support')}
              className="group bg-gradient-to-br from-chocolate-50 to-chocolate-100 rounded-xl px-3 py-2.5 shadow-sm border border-chocolate-200 active:scale-[0.97] transition-all"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-chocolate-500 to-chocolate-600 rounded-lg flex items-center justify-center mb-1.5 shadow-sm">
                <HelpCircle className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <h4 className="font-bold text-neutral-900 text-[11px] text-left leading-tight">Get Support</h4>
              <p className="text-[9px] text-neutral-500 font-medium text-left mt-0.5">Create a ticket</p>
            </button>

            <button 
              onClick={() => navigate('/bulletin')}
              className="group bg-gradient-to-br from-oxford-50 to-yale-50 rounded-xl px-3 py-2.5 shadow-sm border border-oxford-200 active:scale-[0.97] transition-all"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-oxford-600 to-yale-700 rounded-lg flex items-center justify-center mb-1.5 shadow-sm">
                <Bell className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <h4 className="font-bold text-neutral-900 text-[11px] text-left leading-tight">Announcements</h4>
              <p className="text-[9px] text-neutral-500 font-medium text-left mt-0.5">View updates</p>
            </button>
          </div>
        </div>

        {/* Upcoming Travel */}
        <div className="px-5 pb-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-neutral-800 flex items-center gap-1.5">
              <Plane className="w-4 h-4 text-yale-600" strokeWidth={2.5} />
              Upcoming Travel
            </h3>
            <button 
              onClick={() => navigate('/travel-budget')}
              className="text-xs font-bold text-yale-600 hover:text-yale-700 flex items-center gap-0.5"
            >
              View All
              <ChevronRight size={14} strokeWidth={3} />
            </button>
          </div>
          <div className="bg-gradient-to-br from-bluebell-500 via-cyan-500 to-cyan-600 rounded-2xl p-4 shadow-lg border border-white/20">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-white font-bold text-sm">Annual Conference</p>
                <p className="text-white/80 text-xs font-medium mt-0.5">Washington, DC</p>
              </div>
              <span className="bg-shamrock-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                Approved
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 border border-white/15">
              <div className="flex items-center gap-1.5 text-white">
                <Calendar className="w-3.5 h-3.5" strokeWidth={2.5} />
                <span className="font-semibold">Mar 15-18, 2026</span>
              </div>
              <div className="flex items-center gap-1.5 text-white">
                <DollarSign className="w-3.5 h-3.5" strokeWidth={2.5} />
                <span className="font-semibold">$1,450</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Announcements */}
        <div className="px-5 pb-28">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-neutral-800 flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-yale-600" strokeWidth={2.5} />
              Recent Announcements
            </h3>
            <button 
              onClick={() => navigate('/bulletin')}
              className="text-xs font-bold text-yale-600 hover:text-yale-700 flex items-center gap-0.5"
            >
              See All
              <ChevronRight size={14} strokeWidth={3} />
            </button>
          </div>
          <div className="space-y-2">
            {[
              { title: 'Updated Travel Policy', dept: 'HR', time: '2h ago', urgent: true },
              { title: 'Benefits Open Enrollment', dept: 'Benefits', time: '1d ago', urgent: false },
              { title: 'IT Security Training', dept: 'IT', time: '2d ago', urgent: false },
            ].map((announcement, idx) => (
              <div key={idx} className="bg-white rounded-xl px-3.5 py-3 shadow-sm border border-neutral-100 transition-all active:scale-[0.98]">
                <div className="flex items-center gap-2.5">
                  {announcement.urgent && (
                    <div className="w-2 h-2 bg-chocolate-500 rounded-full flex-shrink-0 animate-pulse"></div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-neutral-900 text-xs leading-tight">{announcement.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-bold text-yale-600 bg-yale-50 px-2 py-0.5 rounded-md text-[10px]">{announcement.dept}</span>
                      <span className="text-neutral-400 text-[10px] font-medium">{announcement.time}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-300 flex-shrink-0" strokeWidth={2} />
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>


    </ScreenLayout>
  );
};

export default HomeDashboard;
