import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Briefcase, FileText, FolderOpen, Users, ChevronRight, Info, Edit3, ClipboardList } from 'lucide-react';
import ScreenLayout from '../components/ScreenLayout';

const PersonalProfile: React.FC = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  return (
    <ScreenLayout title="My Profile" showBack onBack={() => navigate('/')}>
      <div className="px-5 py-5">
        {/* Profile Header */}
        <div className="bg-gradient-to-br from-yale-600 via-oxford-900 to-yale-800 rounded-2xl p-4 mb-4 text-white shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-40 h-40 bg-bluebell-400/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-16 h-16 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-bluebell-400 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
                  SJ
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl font-bold leading-tight">Sarah Johnson</h2>
                <p className="text-xs text-bluebell-200 font-medium mt-0.5">Senior Project Manager</p>
                <p className="text-[10px] text-white/60 font-medium mt-0.5">ID: EMP-00234</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 border border-white/15">
                <p className="text-[10px] text-white/60 mb-0.5 font-medium">Hire Date</p>
                <p className="font-bold text-sm leading-tight">Jan 15, 2019</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 border border-white/15">
                <p className="text-[10px] text-white/60 mb-0.5 font-medium">Years at GC</p>
                <p className="font-bold text-sm leading-tight">7.1 years</p>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 mb-3 overflow-hidden">
          <div className="bg-neutral-50/80 px-4 py-2.5 border-b border-neutral-100">
            <h3 className="font-bold text-neutral-900 text-xs flex items-center gap-2">
              <div className="w-6 h-6 bg-yale-50 rounded-lg flex items-center justify-center">
                <ClipboardList className="w-3.5 h-3.5 text-yale-600" strokeWidth={2.5} />
              </div>
              Legal Information
            </h3>
          </div>
          <div className="px-4 py-3 space-y-3">
            <div>
              <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-0.5">Legal Name</label>
              <p className="text-sm text-neutral-900 font-medium">Sarah Marie Johnson</p>
            </div>
            <div>
              <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-0.5">Department</label>
              <p className="text-sm text-neutral-900 font-medium">Information Technology</p>
            </div>
            <div>
              <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-0.5">Manager</label>
              <p className="text-sm text-neutral-900 font-medium">David Anderson</p>
            </div>
            <div className="pt-1">
              <p className="text-[10px] text-neutral-400 italic flex items-center gap-1">
                <Info className="w-3 h-3" strokeWidth={2} />
                Contact HR to update legal information
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 mb-3 overflow-hidden">
          <div className="bg-neutral-50/80 px-4 py-2.5 border-b border-neutral-100 flex items-center justify-between">
            <h3 className="font-bold text-neutral-900 text-xs flex items-center gap-2">
              <div className="w-6 h-6 bg-bluebell-50 rounded-lg flex items-center justify-center">
                <Mail className="w-3.5 h-3.5 text-bluebell-600" strokeWidth={2.5} />
              </div>
              Contact Information
            </h3>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="text-xs font-bold text-yale-600 hover:text-yale-700 flex items-center gap-1"
            >
              <Edit3 className="w-3 h-3" strokeWidth={2.5} />
              {isEditing ? 'Cancel' : 'Edit'}
            </button>
          </div>
          <div className="px-4 py-3 space-y-3">
            <div>
              <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mb-1 block">Preferred Name</label>
              {isEditing ? (
                <input 
                  type="text" 
                  defaultValue="Sarah" 
                  className="w-full px-3 py-2 border-2 border-yale-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500 transition-all text-sm"
                />
              ) : (
                <p className="text-sm text-neutral-900 font-medium">Sarah</p>
              )}
            </div>
            <div>
              <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mb-1 block">Work Email</label>
              {isEditing ? (
                <input 
                  type="email" 
                  defaultValue="sarah.johnson@gc.adventist.org" 
                  className="w-full px-3 py-2 border-2 border-yale-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500 transition-all text-sm"
                />
              ) : (
                <p className="text-sm text-neutral-900 font-medium">sarah.johnson@gc.adventist.org</p>
              )}
            </div>
            <div>
              <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mb-1 block">Phone</label>
              {isEditing ? (
                <input 
                  type="tel" 
                  defaultValue="(301) 555-0123" 
                  className="w-full px-3 py-2 border-2 border-yale-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500 transition-all text-sm"
                />
              ) : (
                <p className="text-sm text-neutral-900 font-medium">(301) 555-0123</p>
              )}
            </div>
            <div>
              <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mb-1 block">Office Location</label>
              {isEditing ? (
                <input 
                  type="text" 
                  defaultValue="Building A, Floor 3, Room 312" 
                  className="w-full px-3 py-2 border-2 border-yale-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500 transition-all text-sm"
                />
              ) : (
                <p className="text-sm text-neutral-900 font-medium">Building A, Floor 3, Room 312</p>
              )}
            </div>
            {isEditing && (
              <div className="flex gap-2.5 pt-2">
                <button 
                  onClick={() => setIsEditing(false)}
                  className="flex-1 bg-yale-600 text-white py-2.5 rounded-xl font-bold text-xs hover:bg-yale-700 transition-colors active:scale-95"
                >
                  Save Changes
                </button>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="flex-1 bg-neutral-100 text-neutral-700 py-2.5 rounded-xl font-bold text-xs hover:bg-neutral-200 transition-colors active:scale-95"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Employment Summary */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 mb-3 overflow-hidden">
          <div className="bg-neutral-50/80 px-4 py-2.5 border-b border-neutral-100">
            <h3 className="font-bold text-neutral-900 text-xs flex items-center gap-2">
              <div className="w-6 h-6 bg-shamrock-50 rounded-lg flex items-center justify-center">
                <Briefcase className="w-3.5 h-3.5 text-shamrock-600" strokeWidth={2.5} />
              </div>
              Employment Summary
            </h3>
          </div>
          <div className="px-4 py-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-0.5">Employment Type</label>
                <p className="text-sm text-neutral-900 font-medium">Full-Time</p>
              </div>
              <div>
                <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-0.5">Work Schedule</label>
                <p className="text-sm text-neutral-900 font-medium">40 hrs/week</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden mb-28">
          <div className="bg-neutral-50/80 px-4 py-2.5 border-b border-neutral-100">
            <h3 className="font-bold text-neutral-900 text-xs">Quick Links</h3>
          </div>
          <div className="divide-y divide-neutral-100">
            <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-neutral-50 transition-colors active:bg-neutral-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-yale-50 rounded-xl flex items-center justify-center">
                  <FileText className="w-4 h-4 text-yale-600" strokeWidth={2} />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-neutral-900 text-xs">Pay Statements</p>
                  <p className="text-[10px] text-neutral-400 font-medium">View pay stubs & tax docs</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-300" strokeWidth={2} />
            </button>
            <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-neutral-50 transition-colors active:bg-neutral-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-shamrock-50 rounded-xl flex items-center justify-center">
                  <FolderOpen className="w-4 h-4 text-shamrock-600" strokeWidth={2} />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-neutral-900 text-xs">My Documents</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Access personal files</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-300" strokeWidth={2} />
            </button>
            <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-neutral-50 transition-colors active:bg-neutral-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-chocolate-50 rounded-xl flex items-center justify-center">
                  <Users className="w-4 h-4 text-chocolate-600" strokeWidth={2} />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-neutral-900 text-xs">Emergency Contacts</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Manage contacts</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded">V2</span>
            </button>
          </div>
        </div>
      </div>
    </ScreenLayout>
  );
};

export default PersonalProfile;
