import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Camera, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import ScreenLayout from '../components/ScreenLayout';

const ExpenseSubmission: React.FC = () => {
  const navigate = useNavigate();
  const [lineItems, setLineItems] = useState([{ id: 1, date: '', category: '', vendor: '', amount: '', purpose: '', receipt: false }]);

  const categories = ['Meals', 'Lodging', 'Transportation', 'Airfare', 'Ground Transport', 'Parking', 'Office Supplies', 'Other'];

  const addLineItem = () => {
    setLineItems([...lineItems, { id: lineItems.length + 1, date: '', category: '', vendor: '', amount: '', purpose: '', receipt: false }]);
  };

  const removeLineItem = (id: number) => {
    setLineItems(lineItems.filter(item => item.id !== id));
  };

  const totalAmount = lineItems.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);

  return (
    <ScreenLayout title="Expense Report" showBack onBack={() => navigate('/')}>
      <div className="px-5 py-5">
        {/* Report Header */}
        <div className="bg-gradient-to-br from-yale-600 via-oxford-900 to-yale-800 rounded-2xl p-4 mb-4 text-white shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-40 h-40 bg-bluebell-400/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-[10px] text-white/60 font-medium mb-0.5">Report Name</p>
                <h3 className="text-sm font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-bluebell-300" strokeWidth={2.5} />
                  Expense Report - Feb 2026
                </h3>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-white/60 font-medium mb-0.5">Total</p>
                <p className="text-2xl font-bold leading-none">${totalAmount.toFixed(2)}</p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/15">
              <p className="text-[10px] text-white/60 font-medium mb-0.5">Cost Center</p>
              <p className="font-bold text-xs">IT Department - 4200</p>
            </div>
          </div>
        </div>

        {/* Line Items */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-neutral-800">Expense Items</h3>
            <span className="text-[10px] font-bold text-neutral-500 bg-neutral-100 px-2.5 py-0.5 rounded-full">
              {lineItems.length} {lineItems.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="space-y-3">
            {lineItems.map((item, index) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden">
                <div className="bg-neutral-50/80 px-3.5 py-2 border-b border-neutral-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-neutral-600">Item #{index + 1}</span>
                  {lineItems.length > 1 && (
                    <button
                      onClick={() => removeLineItem(item.id)}
                      className="text-red-400 hover:text-red-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
                    </button>
                  )}
                </div>
                <div className="p-3.5 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-500 mb-1">Date *</label>
                      <input
                        type="date"
                        className="w-full px-2.5 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yale-500 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-500 mb-1">Amount *</label>
                      <div className="relative">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-500 font-bold text-xs">$</span>
                        <input
                          type="number"
                          placeholder="0.00"
                          className="w-full pl-6 pr-2.5 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yale-500 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-500 mb-1">Category *</label>
                    <select className="w-full px-2.5 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yale-500 text-xs bg-white">
                      <option>Select category...</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-500 mb-1">Vendor *</label>
                    <input
                      type="text"
                      placeholder="e.g., Marriott Hotel"
                      className="w-full px-2.5 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yale-500 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-500 mb-1">Business Purpose *</label>
                    <input
                      type="text"
                      placeholder="Describe the business purpose..."
                      className="w-full px-2.5 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yale-500 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-500 mb-1">Receipt</label>
                    <button className="w-full border-2 border-dashed border-neutral-200 rounded-lg p-3 hover:border-yale-300 transition-all flex items-center justify-center gap-1.5 text-xs font-bold text-neutral-500">
                      <Camera className="w-4 h-4" strokeWidth={2} />
                      Capture Receipt
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={addLineItem}
            className="w-full mt-3 py-2.5 border-2 border-dashed border-yale-200 rounded-xl font-bold text-xs text-yale-600 hover:bg-yale-50 transition-all flex items-center justify-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
            Add Another Item
          </button>
        </div>

        {/* Policy Tips */}
        <div className="bg-chocolate-50 rounded-xl px-3.5 py-3 mb-4 border border-chocolate-100">
          <div className="flex gap-2.5">
            <div className="w-7 h-7 bg-chocolate-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-3.5 h-3.5 text-chocolate-600" strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-bold text-chocolate-900 text-xs mb-0.5">Policy Reminder</p>
              <ul className="text-chocolate-700 text-[10px] space-y-0.5 list-disc list-inside font-medium">
                <li>Meals over $50 require itemized receipts</li>
                <li>Lodging must show daily rate breakdown</li>
                <li>Submit within 30 days</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button className="w-full bg-shamrock-600 text-white py-3 rounded-xl font-bold text-xs hover:bg-shamrock-700 transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-lg mb-28">
          <CheckCircle className="w-4 h-4" strokeWidth={2.5} />
          Submit for Approval
        </button>
      </div>
    </ScreenLayout>
  );
};

export default ExpenseSubmission;
