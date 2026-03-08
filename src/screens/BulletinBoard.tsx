import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronRight, AlertTriangle, Building2, Paperclip } from 'lucide-react';
import ScreenLayout from '../components/ScreenLayout';

const BulletinBoard: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');

  const announcements = [
    {
      id: 1,
      title: 'Updated Travel Policy Effective March 2026',
      department: 'Human Resources',
      date: '2 hours ago',
      priority: 'urgent',
      category: 'Policy',
      snippet: 'Important changes to international travel approval process and per diem rates...',
      hasAttachment: true,
    },
    {
      id: 2,
      title: 'Benefits Open Enrollment Period',
      department: 'Benefits',
      date: '1 day ago',
      priority: 'high',
      category: 'Announcement',
      snippet: 'Annual benefits enrollment opens April 1st. Review your health insurance options...',
      hasAttachment: false,
    },
    {
      id: 3,
      title: 'IT Security Training - Mandatory',
      department: 'Information Technology',
      date: '2 days ago',
      priority: 'normal',
      category: 'Training',
      snippet: 'All employees must complete cybersecurity awareness training by March 31st...',
      hasAttachment: true,
    },
    {
      id: 4,
      title: 'Employee Appreciation Week Activities',
      department: 'HR',
      date: '3 days ago',
      priority: 'normal',
      category: 'Event',
      snippet: 'Join us for a week of celebrations, team building activities, and special events...',
      hasAttachment: false,
    },
    {
      id: 5,
      title: 'New Expense Reimbursement Procedures',
      department: 'Finance',
      date: '5 days ago',
      priority: 'high',
      category: 'Policy',
      snippet: 'Updated guidelines for submitting expense reports through the new mobile app...',
      hasAttachment: true,
    },
  ];

  const filters = ['All', 'Announcements', 'Policies', 'Events'];

  return (
    <ScreenLayout title="Bulletin Board" showBack onBack={() => navigate('/')}>
      <div className="px-5 py-5">
        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={2} />
            <input
              type="text"
              placeholder="Search announcements..."
              className="w-full pl-10 pr-3 py-2.5 bg-white border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500 focus:border-transparent transition-all text-sm"
            />
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg font-bold text-xs whitespace-nowrap transition-all ${
                filter === f
                  ? 'bg-yale-600 text-white shadow-sm'
                  : 'bg-white text-neutral-500 border border-neutral-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Announcements List */}
        <div className="space-y-2.5 pb-28">
          {announcements.map((announcement) => (
            <div
              key={announcement.id}
              className="bg-white rounded-xl shadow-sm border border-neutral-100 overflow-hidden active:scale-[0.98] transition-all"
            >
              {/* Urgent Banner */}
              {announcement.priority === 'urgent' && (
                <div className="bg-gradient-to-r from-red-500 to-red-600 px-3.5 py-1.5 flex items-center gap-1.5">
                  <AlertTriangle className="w-3 h-3 text-white animate-pulse" strokeWidth={2.5} />
                  <span className="text-white text-[10px] font-bold uppercase tracking-wider">Urgent</span>
                </div>
              )}

              <div className="px-3.5 py-3">
                <div className="flex items-start gap-2.5 mb-2">
                  {announcement.priority !== 'urgent' && announcement.priority === 'high' && (
                    <div className="w-2 h-2 bg-chocolate-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-neutral-900 text-xs leading-snug mb-1">{announcement.title}</h3>
                    <p className="text-[10px] text-neutral-500 font-medium line-clamp-2 leading-relaxed">{announcement.snippet}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-300 flex-shrink-0 mt-0.5" strokeWidth={2} />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="flex items-center gap-1 text-yale-600 font-bold">
                      <Building2 className="w-3 h-3" strokeWidth={2} />
                      {announcement.department}
                    </span>
                    <span className="text-neutral-300">•</span>
                    <span className="text-neutral-400 font-medium">{announcement.date}</span>
                    {announcement.hasAttachment && (
                      <>
                        <span className="text-neutral-300">•</span>
                        <Paperclip className="w-3 h-3 text-neutral-400" strokeWidth={2} />
                      </>
                    )}
                  </div>
                  <span className="text-[10px] font-bold text-yale-600 bg-yale-50 px-2 py-0.5 rounded-md">
                    {announcement.category}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Load More */}
          <button className="w-full mt-3 py-2.5 border border-neutral-200 rounded-xl font-bold text-xs text-neutral-500 hover:bg-neutral-50 transition-all">
            Load More Announcements
          </button>
        </div>
      </div>
    </ScreenLayout>
  );
};

export default BulletinBoard;
