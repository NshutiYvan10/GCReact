import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Check, CheckCheck, Trash2, Plane, Receipt, AlertTriangle, Calendar, Clock, ChevronRight, Sparkles, Settings, Filter, MailOpen } from 'lucide-react';
import ScreenLayout from '../components/ScreenLayout';

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'travel' | 'expense' | 'alert' | 'calendar' | 'system';
  category: string;
}

const Notifications: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: 'Travel Request Approved',
      message: 'Your travel request for the Annual Conference in Washington, DC has been approved by David Anderson.',
      time: '10 min ago',
      read: false,
      type: 'travel',
      category: 'Travel',
    },
    {
      id: 2,
      title: 'Expense Report Requires Action',
      message: 'Your Q4 Client Meetings expense report needs additional receipts before processing.',
      time: '1 hour ago',
      read: false,
      type: 'expense',
      category: 'Expense',
    },
    {
      id: 3,
      title: 'Security Training Due',
      message: 'Mandatory cybersecurity awareness training must be completed by March 31st, 2026.',
      time: '3 hours ago',
      read: false,
      type: 'alert',
      category: 'Alert',
    },
    {
      id: 4,
      title: 'Team Meeting Reminder',
      message: 'Weekly project standup starts in 30 minutes. Conference Room 4B or join via Teams.',
      time: '5 hours ago',
      read: true,
      type: 'calendar',
      category: 'Calendar',
    },
    {
      id: 5,
      title: 'PTO Balance Updated',
      message: 'Your PTO balance has been updated. Current balance: 15.5 days remaining for 2026.',
      time: '1 day ago',
      read: true,
      type: 'system',
      category: 'System',
    },
    {
      id: 6,
      title: 'New Travel Policy',
      message: 'Important changes to the international travel approval process and per diem rates effective March 2026.',
      time: '1 day ago',
      read: true,
      type: 'alert',
      category: 'Alert',
    },
    {
      id: 7,
      title: 'Expense Reimbursement Processed',
      message: 'Your expense report #EXP-2026-0042 for $347.50 has been reimbursed to your account.',
      time: '2 days ago',
      read: true,
      type: 'expense',
      category: 'Expense',
    },
    {
      id: 8,
      title: 'Upcoming Trip: NYC → London',
      message: 'Your trip to London departs in 14 days. Don\'t forget to check visa requirements and packing list.',
      time: '3 days ago',
      read: true,
      type: 'travel',
      category: 'Travel',
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;
  const filtered = filter === 'unread' ? notifications.filter(n => !n.read) : notifications;

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const typeConfig: Record<string, { icon: React.ReactNode; bg: string; iconBg: string }> = {
    travel: {
      icon: <Plane className="w-4 h-4 text-bluebell-600" strokeWidth={2.5} />,
      bg: 'bg-bluebell-50',
      iconBg: 'bg-bluebell-100',
    },
    expense: {
      icon: <Receipt className="w-4 h-4 text-shamrock-600" strokeWidth={2.5} />,
      bg: 'bg-shamrock-50',
      iconBg: 'bg-shamrock-100',
    },
    alert: {
      icon: <AlertTriangle className="w-4 h-4 text-chocolate-600" strokeWidth={2.5} />,
      bg: 'bg-chocolate-50',
      iconBg: 'bg-chocolate-100',
    },
    calendar: {
      icon: <Calendar className="w-4 h-4 text-cyan-600" strokeWidth={2.5} />,
      bg: 'bg-cyan-50',
      iconBg: 'bg-cyan-100',
    },
    system: {
      icon: <Settings className="w-4 h-4 text-yale-600" strokeWidth={2.5} />,
      bg: 'bg-yale-50',
      iconBg: 'bg-yale-100',
    },
  };

  return (
    <ScreenLayout title="Notifications" showBack onBack={() => navigate('/')}>
      <div className="px-5 py-5">
        {/* Summary Card */}
        <div className="bg-gradient-to-br from-yale-600 via-oxford-900 to-yale-800 rounded-2xl p-4 mb-4 text-white shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-40 h-40 bg-bluebell-400/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-bluebell-300" strokeWidth={2.5} />
              <p className="text-xs font-bold text-white/90">Notification Center</p>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 text-center border border-white/15">
                <p className="text-xl font-bold leading-none mb-0.5">{notifications.length}</p>
                <p className="text-[10px] text-white/60 font-medium">Total</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 text-center border border-white/15">
                <p className="text-xl font-bold leading-none mb-0.5">{unreadCount}</p>
                <p className="text-[10px] text-white/60 font-medium">Unread</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 text-center border border-white/15">
                <p className="text-xl font-bold leading-none mb-0.5">{notifications.length - unreadCount}</p>
                <p className="text-[10px] text-white/60 font-medium">Read</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter & Actions Row */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all ${
                filter === 'all'
                  ? 'bg-yale-600 text-white shadow-sm'
                  : 'bg-white text-neutral-500 border border-neutral-200'
              }`}
            >
              <span className="flex items-center gap-1">
                <Filter className="w-3 h-3" strokeWidth={2.5} />
                All
              </span>
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all ${
                filter === 'unread'
                  ? 'bg-yale-600 text-white shadow-sm'
                  : 'bg-white text-neutral-500 border border-neutral-200'
              }`}
            >
              <span className="flex items-center gap-1">
                <Bell className="w-3 h-3" strokeWidth={2.5} />
                Unread ({unreadCount})
              </span>
            </button>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-[10px] font-bold text-yale-600 flex items-center gap-1 hover:text-yale-700 transition-colors"
            >
              <CheckCheck className="w-3.5 h-3.5" strokeWidth={2.5} />
              Mark all read
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="space-y-2.5 mb-28">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-16 h-16 bg-neutral-100 rounded-2xl flex items-center justify-center mb-4">
                <MailOpen className="w-8 h-8 text-neutral-300" strokeWidth={1.5} />
              </div>
              <p className="text-sm font-bold text-neutral-400">All caught up!</p>
              <p className="text-xs text-neutral-300 mt-1">No unread notifications</p>
            </div>
          ) : (
            filtered.map((notification) => {
              const config = typeConfig[notification.type];
              return (
                <div
                  key={notification.id}
                  className={`bg-white rounded-2xl shadow-sm border overflow-hidden transition-all active:scale-[0.98] ${
                    notification.read ? 'border-neutral-100' : 'border-yale-200 ring-1 ring-yale-100'
                  }`}
                >
                  <div className="p-3.5">
                    <div className="flex items-start gap-3">
                      {/* Icon */}
                      <div className={`w-10 h-10 ${config.iconBg} rounded-xl flex items-center justify-center flex-shrink-0 relative`}>
                        {config.icon}
                        {!notification.read && (
                          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-chocolate-500 rounded-full border-2 border-white"></span>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className={`text-xs leading-tight ${notification.read ? 'font-semibold text-neutral-700' : 'font-bold text-neutral-900'}`}>
                            {notification.title}
                          </h4>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${config.bg} ${
                            notification.type === 'travel' ? 'text-bluebell-600' :
                            notification.type === 'expense' ? 'text-shamrock-600' :
                            notification.type === 'alert' ? 'text-chocolate-600' :
                            notification.type === 'calendar' ? 'text-cyan-600' :
                            'text-yale-600'
                          }`}>
                            {notification.category}
                          </span>
                        </div>
                        <p className={`text-[11px] leading-relaxed mb-2 ${notification.read ? 'text-neutral-400' : 'text-neutral-500'}`}>
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-neutral-400 font-medium flex items-center gap-1">
                            <Clock className="w-3 h-3" strokeWidth={2} />
                            {notification.time}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {!notification.read && (
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="w-7 h-7 rounded-lg bg-yale-50 flex items-center justify-center hover:bg-yale-100 transition-colors"
                              >
                                <Check className="w-3.5 h-3.5 text-yale-600" strokeWidth={2.5} />
                              </button>
                            )}
                            <button
                              onClick={() => deleteNotification(notification.id)}
                              className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center hover:bg-red-100 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-red-500" strokeWidth={2.5} />
                            </button>
                            <button className="w-7 h-7 rounded-lg bg-neutral-50 flex items-center justify-center hover:bg-neutral-100 transition-colors">
                              <ChevronRight className="w-3.5 h-3.5 text-neutral-400" strokeWidth={2.5} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </ScreenLayout>
  );
};

export default Notifications;
