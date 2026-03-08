import React, { type ReactNode } from 'react';
import { ChevronLeft, Signal, Wifi, Battery } from 'lucide-react';
import BottomNav from './BottomNav';

interface ScreenLayoutProps {
  children: ReactNode;
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
}

const ScreenLayout: React.FC<ScreenLayoutProps> = ({ 
  children, 
  title, 
  showBack = false,
  onBack 
}) => {
  return (
    <div className="h-screen flex flex-col bg-neutral-50">
      {/* Status Bar — always shown */}
      <div className="flex-shrink-0 h-11 bg-gradient-to-r from-yale-600 to-oxford-900 flex items-center justify-between px-6 text-xs text-white font-semibold">
        <span>9:41</span>
        <div className="flex items-center gap-2">
          <Signal size={14} strokeWidth={2.5} />
          <Wifi size={14} strokeWidth={2.5} />
          <Battery size={14} strokeWidth={2.5} />
          <span>100%</span>
        </div>
      </div>

      {/* Scrollable area */}
      <div className="flex-1 overflow-y-auto scroll-smooth">
        {title ? (
          /* Dark wrapper so rounded corners reveal dark behind them */
          <div className="bg-oxford-900">
            {/* Premium Header */}
            <div className="relative bg-gradient-to-br from-yale-600 via-oxford-900 to-yale-800 px-5 pt-4 pb-12 overflow-hidden">
              {/* Background Effects */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-bluebell-400/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-400/10 rounded-full blur-3xl"></div>
              <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
              
              <div className="relative z-10 flex items-center justify-center min-h-[44px]">
                {showBack && (
                  <button 
                    onClick={onBack} 
                    className="absolute left-0 w-9 h-9 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-all duration-300 border border-white/15"
                  >
                    <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2.5} />
                  </button>
                )}
                <h1 className="text-lg font-bold text-white">{title}</h1>
              </div>
            </div>

            {/* Light content area — curves up into the header */}
            <div className="relative bg-neutral-50 rounded-t-[24px] -mt-6 pt-5 pb-20 min-h-screen shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
              {children}
            </div>
          </div>
        ) : (
          <div className="pb-20">
            {children}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
};

export default ScreenLayout;
