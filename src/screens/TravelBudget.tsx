import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Calendar, Info, TrendingUp, Heart, Sparkles } from 'lucide-react';
import ScreenLayout from '../components/ScreenLayout';

const TravelBudget: React.FC = () => {
  const navigate = useNavigate();

  const trips = [
    { id: 1, purpose: 'Annual Conference', location: 'Washington, DC', dates: 'Mar 15-18, 2026', status: 'Approved', amount: 1450, type: 'actual' },
    { id: 2, purpose: 'Regional Meeting', location: 'Atlanta, GA', dates: 'Feb 10-12, 2026', status: 'Completed', amount: 890, type: 'actual' },
    { id: 3, purpose: 'Training Workshop', location: 'Orlando, FL', dates: 'Apr 5-7, 2026', status: 'Pending', amount: 1200, type: 'estimated' },
  ];

  const totalBudget = 8000;
  const spent = 890;
  const encumbered = 2650;
  const remaining = totalBudget - spent - encumbered;
  const percentUsed = ((spent + encumbered) / totalBudget) * 100;

  return (
    <ScreenLayout title="Travel Budget" showBack onBack={() => navigate('/')}>
      <div className="px-5 py-5">
        {/* Budget Overview Card */}
        <div className="bg-gradient-to-br from-yale-600 via-oxford-900 to-yale-800 rounded-2xl p-4 mb-4 text-white shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-40 h-40 bg-bluebell-400/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-bluebell-300" strokeWidth={2.5} />
                2026 Travel Budget
              </h2>
              <button 
                onClick={() => navigate('/travel-request')}
                className="bg-white/15 backdrop-blur-sm hover:bg-white/25 px-3 py-1.5 rounded-lg font-bold text-xs flex items-center gap-1.5 transition-all border border-white/20"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                New Request
              </button>
            </div>

            {/* Progress Ring */}
            <div className="flex items-center gap-4 mb-3">
              <div className="relative w-24 h-24 flex-shrink-0">
                <svg className="transform -rotate-90 w-24 h-24">
                  <circle cx="48" cy="48" r="40" stroke="rgba(255,255,255,0.15)" strokeWidth="8" fill="none" />
                  <circle 
                    cx="48" 
                    cy="48" 
                    r="40" 
                    stroke="white" 
                    strokeWidth="8" 
                    fill="none"
                    strokeDasharray={`${percentUsed * 2.51} 251`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold leading-none">{Math.round(percentUsed)}%</span>
                  <span className="text-[10px] text-white/60 font-medium">Used</span>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <div>
                  <p className="text-[10px] text-white/60 font-medium">Total Budget</p>
                  <p className="text-lg font-bold leading-tight">${totalBudget.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] text-white/60 font-medium">Remaining</p>
                  <p className="text-lg font-bold text-shamrock-300 leading-tight">${remaining.toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* Budget Breakdown */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 border border-white/15">
                <p className="text-[10px] text-white/60 mb-0.5 font-medium">Spent YTD</p>
                <p className="text-lg font-bold leading-none">${spent.toLocaleString()}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 border border-white/15">
                <p className="text-[10px] text-white/60 mb-0.5 font-medium">Encumbered</p>
                <p className="text-lg font-bold leading-none">${encumbered.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Spouse Travel Card (V2) */}
        <div className="bg-gradient-to-br from-chocolate-50 to-chocolate-100 rounded-2xl p-4 mb-4 border border-chocolate-200">
          <div className="flex items-start justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-chocolate-200 rounded-lg flex items-center justify-center">
                <Heart className="w-4 h-4 text-chocolate-600" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="font-bold text-neutral-900 text-xs flex items-center gap-1.5">
                  Spouse Travel
                  <span className="text-[10px] font-bold text-chocolate-600 bg-chocolate-200 px-1.5 py-0.5 rounded">V2</span>
                </h3>
                <p className="text-[10px] text-neutral-500 font-medium">Available for next trip</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-chocolate-600 leading-none">3</p>
              <p className="text-[10px] text-neutral-400 font-medium">credits</p>
            </div>
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div 
                key={i} 
                className={`h-1.5 flex-1 rounded-full ${i <= 3 ? 'bg-chocolate-500' : 'bg-chocolate-200'}`}
              />
            ))}
          </div>
        </div>

        {/* Trip History */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-neutral-800 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-yale-600" strokeWidth={2.5} />
              Trip History
            </h3>
            <div className="flex gap-1.5">
              <button className="text-xs font-bold text-yale-600 bg-yale-50 px-2.5 py-1 rounded-lg">
                2026
              </button>
              <button className="text-xs font-medium text-neutral-400 px-2.5 py-1 rounded-lg hover:bg-neutral-100">
                2025
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {trips.map((trip) => (
              <div 
                key={trip.id}
                className="bg-white rounded-xl px-3.5 py-3 shadow-sm border border-neutral-100 active:scale-[0.98] transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-neutral-900 text-xs leading-tight">{trip.purpose}</h4>
                    <p className="text-[10px] text-neutral-500 font-medium mt-0.5">{trip.location}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ml-2 flex-shrink-0 ${
                    trip.status === 'Approved' ? 'bg-shamrock-50 text-shamrock-700' :
                    trip.status === 'Completed' ? 'bg-neutral-100 text-neutral-600' :
                    'bg-chocolate-50 text-chocolate-700'
                  }`}>
                    {trip.status}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                  <div className="flex items-center gap-3 text-[10px] text-neutral-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" strokeWidth={2} />
                      {trip.dates}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-neutral-900">${trip.amount.toLocaleString()}</span>
                    <span className="text-[10px] text-neutral-400">({trip.type})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Budget Tip */}
        <div className="bg-yale-50 rounded-xl px-3.5 py-3 mb-28 border border-yale-100">
          <div className="flex gap-2.5">
            <div className="w-7 h-7 bg-yale-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Info className="w-3.5 h-3.5 text-yale-600" strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-bold text-yale-900 text-xs mb-0.5">Budget Tip</p>
              <p className="text-yale-700 text-[10px] leading-relaxed font-medium">Approved trips are encumbered but not yet spent. Actual costs may vary from estimates.</p>
            </div>
          </div>
        </div>
      </div>
    </ScreenLayout>
  );
};

export default TravelBudget;
