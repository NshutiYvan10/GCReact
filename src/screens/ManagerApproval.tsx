import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, X, Eye, Calendar, Clock, Plane, Receipt, Sparkles, CheckCircle } from 'lucide-react';
import ScreenLayout from '../components/ScreenLayout';

const ManagerApproval: React.FC = () => {
  const navigate = useNavigate();
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const approvalItems = [
    { id: 1, employee: 'Sarah Johnson', type: 'Travel Request', destination: 'NYC → London', amount: 4250.00, submitted: 'Jan 15', urgency: 'high', days: 3 },
    { id: 2, employee: 'Mike Chen', type: 'Expense Report', destination: 'Q4 Client Meetings', amount: 1875.50, submitted: 'Jan 14', urgency: 'medium', days: 5 },
    { id: 3, employee: 'Emma Wilson', type: 'Travel Request', destination: 'SF → Tokyo', amount: 6100.00, submitted: 'Jan 13', urgency: 'low', days: 7 },
    { id: 4, employee: 'James Park', type: 'Expense Report', destination: 'Team Building Event', amount: 920.75, submitted: 'Jan 12', urgency: 'medium', days: 8 },
  ];

  const toggleSelection = (id: number) => {
    setSelectedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const selectAll = () => setSelectedItems(approvalItems.map(i => i.id));
  const deselectAll = () => setSelectedItems([]);

  const totalPending = approvalItems.reduce((sum, item) => sum + item.amount, 0);

  const urgencyConfig: Record<string, { bg: string; text: string; label: string }> = {
    high: { bg: 'bg-red-50', text: 'text-red-600', label: 'Urgent' },
    medium: { bg: 'bg-chocolate-50', text: 'text-chocolate-600', label: 'Normal' },
    low: { bg: 'bg-shamrock-50', text: 'text-shamrock-600', label: 'Low' },
  };

  return (
    <ScreenLayout title="Approvals" showBack onBack={() => navigate('/')}>
      <div className="px-5 py-5">
        {/* Summary Card */}
        <div className="bg-gradient-to-br from-yale-600 via-oxford-900 to-yale-800 rounded-2xl p-4 mb-4 text-white shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-40 h-40 bg-bluebell-400/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-bluebell-300" strokeWidth={2.5} />
              <p className="text-xs font-bold text-white/90">Pending Approvals</p>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 text-center border border-white/15">
                <p className="text-xl font-bold leading-none mb-0.5">{approvalItems.length}</p>
                <p className="text-[10px] text-white/60 font-medium">Items</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 text-center border border-white/15">
                <p className="text-xl font-bold leading-none mb-0.5">${(totalPending / 1000).toFixed(1)}k</p>
                <p className="text-[10px] text-white/60 font-medium">Total</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 text-center border border-white/15">
                <p className="text-xl font-bold leading-none mb-0.5">1</p>
                <p className="text-[10px] text-white/60 font-medium">Urgent</p>
              </div>
            </div>
          </div>
        </div>

        {/* Batch Actions */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-neutral-800">Review Queue</h3>
            {selectedItems.length > 0 && (
              <span className="text-[10px] font-bold text-yale-600 bg-yale-50 px-2 py-0.5 rounded-full">
                {selectedItems.length} selected
              </span>
            )}
          </div>
          <button
            onClick={selectedItems.length === approvalItems.length ? deselectAll : selectAll}
            className="text-[10px] font-bold text-yale-600"
          >
            {selectedItems.length === approvalItems.length ? 'Deselect All' : 'Select All'}
          </button>
        </div>

        {selectedItems.length > 0 && (
          <div className="flex gap-2.5 mb-3">
            <button className="flex-1 bg-shamrock-600 text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-sm">
              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
              Approve ({selectedItems.length})
            </button>
            <button className="flex-1 bg-red-500 text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-sm">
              <X className="w-3.5 h-3.5" strokeWidth={2.5} />
              Reject ({selectedItems.length})
            </button>
          </div>
        )}

        {/* Approval Items */}
        <div className="space-y-3 mb-28">
          {approvalItems.map((item) => {
            const isSelected = selectedItems.includes(item.id);
            const urgency = urgencyConfig[item.urgency];
            const isTravel = item.type === 'Travel Request';

            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl shadow-sm border overflow-hidden transition-all ${
                  isSelected ? 'border-yale-400 ring-2 ring-yale-100' : 'border-neutral-100'
                }`}
              >
                {/* Card Header */}
                <div className="px-3.5 py-2.5 border-b border-neutral-50 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => toggleSelection(item.id)}
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-yale-600 border-yale-600'
                          : 'border-neutral-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                    </button>
                    <div className="flex items-center gap-1.5">
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                        isTravel ? 'bg-bluebell-50' : 'bg-chocolate-50'
                      }`}>
                        {isTravel
                          ? <Plane className="w-3 h-3 text-bluebell-600" strokeWidth={2.5} />
                          : <Receipt className="w-3 h-3 text-chocolate-600" strokeWidth={2.5} />
                        }
                      </div>
                      <span className="text-[10px] font-bold text-neutral-600">{item.type}</span>
                    </div>
                  </div>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${urgency.bg} ${urgency.text}`}>
                    {urgency.label}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-3.5">
                  <div className="flex items-start justify-between mb-2.5">
                    <div>
                      <h4 className="font-bold text-sm text-neutral-800">{item.employee}</h4>
                      <p className="text-[10px] text-neutral-500 font-medium">{item.destination}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-neutral-800">${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-[10px] text-neutral-400 font-medium mb-2.5">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" strokeWidth={2} />
                      {item.submitted}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" strokeWidth={2} />
                      {item.days}d ago
                    </span>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex gap-2">
                    <button className="flex-1 bg-neutral-50 py-2 rounded-lg font-bold text-[10px] text-neutral-600 flex items-center justify-center gap-1 hover:bg-neutral-100 transition-all">
                      <Eye className="w-3 h-3" strokeWidth={2} />
                      Details
                    </button>
                    <button className="flex-1 bg-shamrock-50 py-2 rounded-lg font-bold text-[10px] text-shamrock-700 flex items-center justify-center gap-1 hover:bg-shamrock-100 transition-all">
                      <CheckCircle className="w-3 h-3" strokeWidth={2} />
                      Approve
                    </button>
                    <button className="flex-1 bg-red-50 py-2 rounded-lg font-bold text-[10px] text-red-600 flex items-center justify-center gap-1 hover:bg-red-100 transition-all">
                      <X className="w-3 h-3" strokeWidth={2} />
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ScreenLayout>
  );
};

export default ManagerApproval;
