import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, CheckCircle, Calculator, AlertCircle, Sparkles } from 'lucide-react';
import ScreenLayout from '../components/ScreenLayout';

const TravelRequest: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    purpose: '',
    destination: '',
    startDate: '',
    endDate: '',
    estimatedCost: '',
    description: '',
  });

  const estimatedBudgetImpact = 1200;
  const remainingBudget = 4540;

  return (
    <ScreenLayout title="New Travel Request" showBack onBack={() => navigate('/travel-budget')}>
      <div className="px-5 py-5">
        {/* Progress Steps */}
        <div className="mb-6">
          <div className="flex items-center mb-2.5">
            {/* Step 1 */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all flex-shrink-0 ${
              step === 1 ? 'bg-yale-600 text-white shadow-md ring-4 ring-yale-100' :
              step > 1 ? 'bg-shamrock-500 text-white' :
              'bg-neutral-100 text-neutral-400'
            }`}>
              {step > 1 ? <Check className="w-4 h-4" strokeWidth={3} /> : '1'}
            </div>
            <div className={`flex-1 h-[3px] mx-2 rounded-full transition-all ${step > 1 ? 'bg-shamrock-500' : 'bg-neutral-200'}`} />
            
            {/* Step 2 */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all flex-shrink-0 ${
              step === 2 ? 'bg-yale-600 text-white shadow-md ring-4 ring-yale-100' :
              step > 2 ? 'bg-shamrock-500 text-white' :
              'bg-neutral-100 text-neutral-400'
            }`}>
              {step > 2 ? <Check className="w-4 h-4" strokeWidth={3} /> : '2'}
            </div>
            <div className={`flex-1 h-[3px] mx-2 rounded-full transition-all ${step > 2 ? 'bg-shamrock-500' : 'bg-neutral-200'}`} />
            
            {/* Step 3 */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all flex-shrink-0 ${
              step === 3 ? 'bg-yale-600 text-white shadow-md ring-4 ring-yale-100' :
              'bg-neutral-100 text-neutral-400'
            }`}>
              3
            </div>
          </div>
          <div className="flex justify-between px-0">
            <span className={`text-[10px] font-bold w-8 text-center ${step >= 1 ? 'text-yale-600' : 'text-neutral-400'}`}>Details</span>
            <span className={`text-[10px] font-bold text-center ${step >= 2 ? 'text-yale-600' : 'text-neutral-400'}`}>Dates</span>
            <span className={`text-[10px] font-bold w-8 text-center ${step >= 3 ? 'text-yale-600' : 'text-neutral-400'}`}>Review</span>
          </div>
        </div>

        {/* Step 1: Trip Details */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">Trip Purpose <span className="text-red-400">*</span></label>
              <input
                type="text"
                placeholder="e.g., Annual Conference"
                value={formData.purpose}
                onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                className="w-full px-3.5 py-3 bg-white border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500/20 focus:border-yale-500 transition-all text-sm placeholder:text-neutral-300"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">Destination <span className="text-red-400">*</span></label>
              <input
                type="text"
                placeholder="City, State/Country"
                value={formData.destination}
                onChange={(e) => setFormData({...formData, destination: e.target.value})}
                className="w-full px-3.5 py-3 bg-white border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500/20 focus:border-yale-500 transition-all text-sm placeholder:text-neutral-300"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">Business Justification <span className="text-red-400">*</span></label>
              <textarea
                placeholder="Describe the purpose and expected outcomes..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows={3}
                className="w-full px-3.5 py-3 bg-white border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500/20 focus:border-yale-500 transition-all resize-none text-sm placeholder:text-neutral-300"
              />
            </div>
          </div>
        )}

        {/* Step 2: Dates & Cost */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1.5">Start Date <span className="text-red-400">*</span></label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  className="w-full px-3.5 py-3 bg-white border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500/20 focus:border-yale-500 transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1.5">End Date <span className="text-red-400">*</span></label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  className="w-full px-3.5 py-3 bg-white border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500/20 focus:border-yale-500 transition-all text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">Estimated Total Cost <span className="text-red-400">*</span></label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 font-bold text-sm">$</span>
                <input
                  type="number"
                  placeholder="1200"
                  value={formData.estimatedCost}
                  onChange={(e) => setFormData({...formData, estimatedCost: e.target.value})}
                  className="w-full pl-8 pr-3.5 py-3 bg-white border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yale-500/20 focus:border-yale-500 transition-all text-sm placeholder:text-neutral-300"
                />
              </div>
            </div>

            {/* Budget Impact Preview */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-sm">
              <h3 className="font-bold text-neutral-900 text-xs mb-3 flex items-center gap-1.5">
                <div className="w-6 h-6 bg-yale-50 rounded-lg flex items-center justify-center">
                  <Calculator className="w-3.5 h-3.5 text-yale-600" strokeWidth={2.5} />
                </div>
                Budget Impact Preview
              </h3>
              <div className="space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-[11px] text-neutral-500 font-medium">Current Remaining</span>
                  <span className="font-bold text-sm text-neutral-800">${remainingBudget.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] text-neutral-500 font-medium">This Request</span>
                  <span className="font-bold text-sm text-red-500">-${estimatedBudgetImpact.toLocaleString()}</span>
                </div>
                <div className="border-t border-neutral-100 pt-2.5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-neutral-700">After Approval</span>
                    <span className="font-bold text-base text-shamrock-600">${(remainingBudget - estimatedBudgetImpact).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden">
              <div className="bg-gradient-to-r from-yale-600 to-oxford-900 px-4 py-3">
                <h3 className="font-bold text-white text-xs flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-bluebell-300" strokeWidth={2.5} />
                  Request Summary
                </h3>
              </div>
              <div className="p-4 space-y-3.5">
                <div>
                  <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Trip Purpose</label>
                  <p className="font-semibold text-neutral-900 text-sm">{formData.purpose || 'Annual Conference'}</p>
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Destination</label>
                  <p className="font-semibold text-neutral-900 text-sm">{formData.destination || 'Washington, DC'}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Start Date</label>
                    <p className="font-semibold text-neutral-900 text-sm">{formData.startDate || 'Mar 15, 2026'}</p>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">End Date</label>
                    <p className="font-semibold text-neutral-900 text-sm">{formData.endDate || 'Mar 18, 2026'}</p>
                  </div>
                </div>
                <div className="border-t border-neutral-100 pt-3">
                  <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Estimated Cost</label>
                  <p className="font-bold text-xl text-yale-600">${estimatedBudgetImpact.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="bg-chocolate-50 rounded-xl px-3.5 py-3 border border-chocolate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 bg-chocolate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-3.5 h-3.5 text-chocolate-600" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="font-bold text-chocolate-900 text-xs mb-0.5">Approval Workflow</p>
                  <p className="text-chocolate-700 text-[10px] font-medium">Manager → Department Head → Travel Office</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-3 mt-6 pb-28">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 bg-white text-neutral-700 py-3.5 rounded-xl font-bold text-xs border border-neutral-200 hover:bg-neutral-50 transition-all active:scale-[0.97] shadow-sm"
            >
              Back
            </button>
          )}
          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              className={`${step === 1 ? 'w-full' : 'flex-1'} bg-yale-600 text-white py-3.5 rounded-xl font-bold text-xs hover:bg-yale-700 transition-all active:scale-[0.97] flex items-center justify-center gap-1.5 shadow-sm`}
            >
              Continue
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
          ) : (
            <button
              onClick={() => navigate('/travel-budget')}
              className="flex-1 bg-shamrock-600 text-white py-3.5 rounded-xl font-bold text-xs hover:bg-shamrock-700 transition-all active:scale-[0.97] flex items-center justify-center gap-1.5 shadow-sm"
            >
              <CheckCircle className="w-4 h-4" strokeWidth={2.5} />
              Submit Request
            </button>
          )}
        </div>
      </div>
    </ScreenLayout>
  );
};

export default TravelRequest;
