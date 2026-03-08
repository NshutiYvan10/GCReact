import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Laptop, Settings, Wifi, Mail, HelpCircle, ClipboardList, Upload, Send, Info, BookOpen, Phone, ChevronRight, Sparkles } from 'lucide-react';
import ScreenLayout from '../components/ScreenLayout';

const ITSupport: React.FC = () => {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);

  const categories = [
    { id: 'password', label: 'Password Reset', Icon: Lock, color: 'from-yale-500 to-yale-600' },
    { id: 'hardware', label: 'Hardware Issue', Icon: Laptop, color: 'from-bluebell-500 to-cyan-500' },
    { id: 'software', label: 'Software Problem', Icon: Settings, color: 'from-chocolate-500 to-chocolate-600' },
    { id: 'network', label: 'Network/WiFi', Icon: Wifi, color: 'from-cyan-500 to-cyan-600' },
    { id: 'email', label: 'Email Issue', Icon: Mail, color: 'from-shamrock-500 to-shamrock-600' },
    { id: 'other', label: 'Other', Icon: HelpCircle, color: 'from-oxford-600 to-yale-700' },
  ];

  if (showForm) {
    return (
      <ScreenLayout title="Create Ticket" showBack onBack={() => setShowForm(false)}>
        <div className="px-5 py-5">
          <form className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">Issue Category *</label>
              <select className="w-full px-3 py-2.5 border-2 border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500 focus:border-transparent transition-all bg-white text-sm">
                <option>Select a category...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">Affected Device</label>
              <select className="w-full px-3 py-2.5 border-2 border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500 focus:border-transparent transition-all bg-white text-sm">
                <option>Select a device...</option>
                <option>Dell Latitude 5430 (DL-2022-00234)</option>
                <option>iPhone 14 Pro (IP-2024-00789)</option>
                <option>Other Device</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">Subject *</label>
              <input
                type="text"
                placeholder="Brief description of the issue"
                className="w-full px-3 py-2.5 border-2 border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">Description *</label>
              <textarea
                placeholder="Provide detailed information about the issue..."
                rows={4}
                className="w-full px-3 py-2.5 border-2 border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500 focus:border-transparent transition-all resize-none text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">Attachment (Optional)</label>
              <div className="border-2 border-dashed border-neutral-200 rounded-xl p-5 text-center hover:border-yale-300 transition-all cursor-pointer">
                <div className="w-10 h-10 bg-neutral-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Upload className="w-5 h-5 text-neutral-400" strokeWidth={2} />
                </div>
                <p className="text-xs font-bold text-neutral-600 mb-0.5">Tap to upload screenshot</p>
                <p className="text-[10px] text-neutral-400 font-medium">PNG, JPG up to 10MB</p>
              </div>
            </div>

            <div className="bg-yale-50 rounded-xl px-3.5 py-3 border border-yale-100">
              <div className="flex gap-2.5">
                <div className="w-7 h-7 bg-yale-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Info className="w-3.5 h-3.5 text-yale-600" strokeWidth={2.5} />
                </div>
                <p className="text-[10px] text-yale-700 font-medium leading-relaxed">You'll receive email updates and push notifications as your ticket progresses.</p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-yale-600 text-white py-3 rounded-xl font-bold text-xs hover:bg-yale-700 transition-all active:scale-95 flex items-center justify-center gap-1.5 mb-28"
            >
              <Send className="w-4 h-4" strokeWidth={2.5} />
              Submit Ticket
            </button>
          </form>
        </div>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout title="IT Support" showBack onBack={() => navigate('/')}>
      <div className="px-5 py-5">
        {/* Quick Actions */}
        <div className="mb-5">
          <h2 className="text-sm font-bold text-neutral-800 mb-3 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-yale-600" strokeWidth={2.5} />
            How can we help?
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {categories.map((category) => {
              const IconComponent = category.Icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setShowForm(true)}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-neutral-100 active:scale-[0.97] transition-all text-center"
                >
                  <div className={`w-10 h-10 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mx-auto mb-2.5 shadow-sm`}>
                    <IconComponent className="w-5 h-5 text-white" strokeWidth={2} />
                  </div>
                  <p className="font-bold text-neutral-900 text-xs">{category.label}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="relative mb-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-200"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-3 bg-gradient-to-b from-neutral-50 to-white text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Or</span>
          </div>
        </div>

        <button
          onClick={() => navigate('/tickets')}
          className="w-full bg-gradient-to-r from-yale-600 to-oxford-900 text-white py-3 rounded-xl font-bold text-xs shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-1.5 mb-5"
        >
          <ClipboardList className="w-4 h-4" strokeWidth={2.5} />
          View My Tickets
        </button>

        {/* Support Resources */}
        <div className="pb-28">
          <h3 className="text-sm font-bold text-neutral-800 mb-3">Support Resources</h3>
          <div className="space-y-2">
            <button className="w-full bg-white rounded-xl px-3.5 py-3 shadow-sm border border-neutral-100 text-left flex items-center justify-between active:scale-[0.98] transition-all">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-yale-50 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-yale-600" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 text-xs">Knowledge Base</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Browse help articles</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-300" strokeWidth={2} />
            </button>

            <button className="w-full bg-white rounded-xl px-3.5 py-3 shadow-sm border border-neutral-100 text-left flex items-center justify-between active:scale-[0.98] transition-all">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-shamrock-50 rounded-xl flex items-center justify-center">
                  <Phone className="w-4 h-4 text-shamrock-600" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 text-xs">Call Helpdesk</p>
                  <p className="text-[10px] text-neutral-400 font-medium">(301) 555-HELP</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-300" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </ScreenLayout>
  );
};

export default ITSupport;
