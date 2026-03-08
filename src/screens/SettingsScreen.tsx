import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Bell, Shield, Palette, Globe, Moon, Sun, Smartphone, Lock, Eye, EyeOff, ChevronRight, Sparkles, ToggleLeft, ToggleRight, Volume2, VolumeX, Fingerprint, Languages, HelpCircle, LogOut, Info } from 'lucide-react';
import ScreenLayout from '../components/ScreenLayout';

const SettingsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [biometricLogin, setBiometricLogin] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const ToggleSwitch = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
    <button
      onClick={onToggle}
      className="relative transition-all active:scale-95"
    >
      {enabled ? (
        <ToggleRight className="w-8 h-8 text-yale-600" strokeWidth={2} />
      ) : (
        <ToggleLeft className="w-8 h-8 text-neutral-300" strokeWidth={2} />
      )}
    </button>
  );

  return (
    <ScreenLayout title="Settings" showBack onBack={() => navigate('/')}>
      <div className="px-5 py-5">
        {/* Profile Quick Card */}
        <div className="bg-gradient-to-br from-yale-600 via-oxford-900 to-yale-800 rounded-2xl p-4 mb-4 text-white shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-40 h-40 bg-bluebell-400/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-bluebell-400 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
                  SJ
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold leading-tight">Sarah Johnson</h2>
                <p className="text-xs text-bluebell-200 font-medium mt-0.5">sarah.johnson@gc.adventist.org</p>
                <p className="text-[10px] text-white/50 font-medium mt-0.5">Last sign-in: Today, 8:32 AM</p>
              </div>
              <button
                onClick={() => navigate('/profile')}
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/15 hover:bg-white/20 transition-all"
              >
                <ChevronRight className="w-4 h-4 text-white" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 mb-3 overflow-hidden">
          <div className="bg-neutral-50/80 px-4 py-2.5 border-b border-neutral-100">
            <h3 className="font-bold text-neutral-900 text-xs flex items-center gap-2">
              <div className="w-6 h-6 bg-yale-50 rounded-lg flex items-center justify-center">
                <Palette className="w-3.5 h-3.5 text-yale-600" strokeWidth={2.5} />
              </div>
              Appearance
            </h3>
          </div>
          <div className="divide-y divide-neutral-50">
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-oxford-50 rounded-xl flex items-center justify-center">
                  {darkMode ? <Moon className="w-4 h-4 text-oxford-600" strokeWidth={2} /> : <Sun className="w-4 h-4 text-chocolate-500" strokeWidth={2} />}
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 text-xs">Dark Mode</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Switch to dark theme</p>
                </div>
              </div>
              <ToggleSwitch enabled={darkMode} onToggle={() => setDarkMode(!darkMode)} />
            </div>
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-bluebell-50 rounded-xl flex items-center justify-center">
                  <Languages className="w-4 h-4 text-bluebell-600" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 text-xs">Language</p>
                  <p className="text-[10px] text-neutral-400 font-medium">App display language</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-yale-600 bg-yale-50 px-2 py-0.5 rounded-md">English</span>
                <ChevronRight className="w-4 h-4 text-neutral-300" strokeWidth={2} />
              </div>
            </div>
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-cyan-50 rounded-xl flex items-center justify-center">
                  <Globe className="w-4 h-4 text-cyan-600" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 text-xs">Region</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Date, time & number format</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-yale-600 bg-yale-50 px-2 py-0.5 rounded-md">US</span>
                <ChevronRight className="w-4 h-4 text-neutral-300" strokeWidth={2} />
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Settings */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 mb-3 overflow-hidden">
          <div className="bg-neutral-50/80 px-4 py-2.5 border-b border-neutral-100">
            <h3 className="font-bold text-neutral-900 text-xs flex items-center gap-2">
              <div className="w-6 h-6 bg-chocolate-50 rounded-lg flex items-center justify-center">
                <Bell className="w-3.5 h-3.5 text-chocolate-600" strokeWidth={2.5} />
              </div>
              Notifications
            </h3>
          </div>
          <div className="divide-y divide-neutral-50">
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-shamrock-50 rounded-xl flex items-center justify-center">
                  <Smartphone className="w-4 h-4 text-shamrock-600" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 text-xs">Push Notifications</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Receive push alerts</p>
                </div>
              </div>
              <ToggleSwitch enabled={pushNotifications} onToggle={() => setPushNotifications(!pushNotifications)} />
            </div>
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-bluebell-50 rounded-xl flex items-center justify-center">
                  <Bell className="w-4 h-4 text-bluebell-600" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 text-xs">Email Notifications</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Get email summaries</p>
                </div>
              </div>
              <ToggleSwitch enabled={emailNotifications} onToggle={() => setEmailNotifications(!emailNotifications)} />
            </div>
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-chocolate-50 rounded-xl flex items-center justify-center">
                  {soundEnabled ? <Volume2 className="w-4 h-4 text-chocolate-600" strokeWidth={2} /> : <VolumeX className="w-4 h-4 text-neutral-400" strokeWidth={2} />}
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 text-xs">Sound</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Notification sounds</p>
                </div>
              </div>
              <ToggleSwitch enabled={soundEnabled} onToggle={() => setSoundEnabled(!soundEnabled)} />
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 mb-3 overflow-hidden">
          <div className="bg-neutral-50/80 px-4 py-2.5 border-b border-neutral-100">
            <h3 className="font-bold text-neutral-900 text-xs flex items-center gap-2">
              <div className="w-6 h-6 bg-red-50 rounded-lg flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 text-red-500" strokeWidth={2.5} />
              </div>
              Security & Privacy
            </h3>
          </div>
          <div className="divide-y divide-neutral-50">
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-yale-50 rounded-xl flex items-center justify-center">
                  <Fingerprint className="w-4 h-4 text-yale-600" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 text-xs">Biometric Login</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Face ID / Touch ID</p>
                </div>
              </div>
              <ToggleSwitch enabled={biometricLogin} onToggle={() => setBiometricLogin(!biometricLogin)} />
            </div>
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-shamrock-50 rounded-xl flex items-center justify-center">
                  <Lock className="w-4 h-4 text-shamrock-600" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 text-xs">Two-Factor Auth</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Extra layer of security</p>
                </div>
              </div>
              <ToggleSwitch enabled={twoFactor} onToggle={() => setTwoFactor(!twoFactor)} />
            </div>
            <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-neutral-50 transition-colors active:bg-neutral-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-oxford-50 rounded-xl flex items-center justify-center">
                  {showPassword ? <Eye className="w-4 h-4 text-oxford-600" strokeWidth={2} /> : <EyeOff className="w-4 h-4 text-oxford-600" strokeWidth={2} />}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-neutral-900 text-xs">Change Password</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Last changed 45 days ago</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-300" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Support & About */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 mb-3 overflow-hidden">
          <div className="bg-neutral-50/80 px-4 py-2.5 border-b border-neutral-100">
            <h3 className="font-bold text-neutral-900 text-xs flex items-center gap-2">
              <div className="w-6 h-6 bg-cyan-50 rounded-lg flex items-center justify-center">
                <Info className="w-3.5 h-3.5 text-cyan-600" strokeWidth={2.5} />
              </div>
              Support & About
            </h3>
          </div>
          <div className="divide-y divide-neutral-50">
            <button
              onClick={() => navigate('/support')}
              className="w-full px-4 py-3 flex items-center justify-between hover:bg-neutral-50 transition-colors active:bg-neutral-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-bluebell-50 rounded-xl flex items-center justify-center">
                  <HelpCircle className="w-4 h-4 text-bluebell-600" strokeWidth={2} />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-neutral-900 text-xs">Help & Support</p>
                  <p className="text-[10px] text-neutral-400 font-medium">FAQs, contact support</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-300" strokeWidth={2} />
            </button>
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-neutral-100 rounded-xl flex items-center justify-center">
                  <Smartphone className="w-4 h-4 text-neutral-500" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 text-xs">App Version</p>
                  <p className="text-[10px] text-neutral-400 font-medium">GoCorp Travel v2.1.0</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-shamrock-600 bg-shamrock-50 px-2 py-0.5 rounded-full">Up to date</span>
            </div>
          </div>
        </div>

        {/* Sign Out Button */}
        <button className="w-full bg-white rounded-2xl shadow-sm border border-red-100 p-3.5 flex items-center justify-center gap-2 hover:bg-red-50 transition-all active:scale-[0.98] mb-28">
          <LogOut className="w-4 h-4 text-red-500" strokeWidth={2.5} />
          <span className="font-bold text-red-500 text-sm">Sign Out</span>
        </button>
      </div>
    </ScreenLayout>
  );
};

export default SettingsScreen;
