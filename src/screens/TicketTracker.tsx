import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Clock, MessageSquare, ChevronRight, AlertCircle, CheckCircle } from 'lucide-react';
import ScreenLayout from '../components/ScreenLayout';

const TicketTracker: React.FC = () => {
  const navigate = useNavigate();

  const tickets = [
    {
      id: 'TKT-2026-0234',
      subject: 'Password Reset Request',
      category: 'Password Reset',
      status: 'In Progress',
      priority: 'normal',
      created: '2 hours ago',
      lastUpdate: '1 hour ago',
      assignedTo: 'John Smith',
      updates: 3,
    },
    {
      id: 'TKT-2026-0198',
      subject: 'Laptop Screen Flickering',
      category: 'Hardware Issue',
      status: 'Open',
      priority: 'high',
      created: '1 day ago',
      lastUpdate: '6 hours ago',
      assignedTo: 'Unassigned',
      updates: 1,
    },
    {
      id: 'TKT-2026-0156',
      subject: 'Email Not Syncing on Mobile',
      category: 'Email Issue',
      status: 'Resolved',
      priority: 'normal',
      created: '3 days ago',
      lastUpdate: '2 days ago',
      assignedTo: 'Maria Garcia',
      updates: 5,
    },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'Open': return { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' };
      case 'In Progress': return { bg: 'bg-chocolate-50', text: 'text-chocolate-700', border: 'border-chocolate-200' };
      case 'Resolved': return { bg: 'bg-shamrock-50', text: 'text-shamrock-700', border: 'border-shamrock-200' };
      default: return { bg: 'bg-neutral-50', text: 'text-neutral-600', border: 'border-neutral-200' };
    }
  };

  return (
    <ScreenLayout title="My Tickets" showBack onBack={() => navigate('/support')}>
      <div className="px-5 py-5">
        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          <button className="px-3 py-1.5 rounded-lg font-bold text-xs bg-yale-600 text-white shadow-sm whitespace-nowrap">
            All (3)
          </button>
          <button className="px-3 py-1.5 rounded-lg font-bold text-xs bg-white text-neutral-500 border border-neutral-200 whitespace-nowrap">
            Open (1)
          </button>
          <button className="px-3 py-1.5 rounded-lg font-bold text-xs bg-white text-neutral-500 border border-neutral-200 whitespace-nowrap">
            In Progress (1)
          </button>
          <button className="px-3 py-1.5 rounded-lg font-bold text-xs bg-white text-neutral-500 border border-neutral-200 whitespace-nowrap">
            Resolved (1)
          </button>
        </div>

        {/* Tickets List */}
        <div className="space-y-2.5 pb-28">
          {tickets.map((ticket) => {
            const statusConfig = getStatusConfig(ticket.status);
            return (
              <div
                key={ticket.id}
                className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden"
              >
                <div className="p-4">
                  {/* Ticket Header */}
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="font-mono text-[10px] font-bold text-yale-600 bg-yale-50 px-2 py-0.5 rounded">
                          {ticket.id}
                        </span>
                        {ticket.priority === 'high' && (
                          <AlertCircle className="w-3.5 h-3.5 text-red-500" strokeWidth={2.5} />
                        )}
                      </div>
                      <h3 className="font-bold text-neutral-900 text-xs leading-tight mb-0.5">{ticket.subject}</h3>
                      <p className="text-[10px] text-neutral-500 font-medium">{ticket.category}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusConfig.bg} ${statusConfig.text} border ${statusConfig.border} flex-shrink-0 ml-2`}>
                      {ticket.status}
                    </span>
                  </div>

                  {/* Ticket Info */}
                  <div className="space-y-1.5 mb-3 text-[10px]">
                    <div className="flex items-center gap-1.5 text-neutral-500">
                      <User className="w-3 h-3" strokeWidth={2} />
                      <span className="font-medium">{ticket.assignedTo}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-neutral-500">
                      <Clock className="w-3 h-3" strokeWidth={2} />
                      <span className="font-medium">Created {ticket.created}</span>
                    </div>
                  </div>

                  {/* Communication Thread */}
                  <div className="bg-neutral-50 rounded-lg px-3 py-2 mb-3">
                    <div className="flex items-center gap-1.5 text-[10px] text-neutral-500 mb-1">
                      <MessageSquare className="w-3 h-3" strokeWidth={2} />
                      <span className="font-bold">{ticket.updates} updates</span>
                      <span className="text-neutral-300">•</span>
                      <span className="font-medium">Last {ticket.lastUpdate}</span>
                    </div>
                    {ticket.status === 'In Progress' && (
                      <p className="text-[10px] text-neutral-600 italic font-medium leading-relaxed">
                        "Working on your password reset. Will be completed within the hour."
                      </p>
                    )}
                  </div>

                  {/* View Details */}
                  <button className="w-full bg-yale-50 text-yale-600 py-2 rounded-lg font-bold text-xs hover:bg-yale-100 transition-all flex items-center justify-center gap-1">
                    View Details & Updates
                    <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            );
          })}

          {/* Empty State */}
          {tickets.length === 0 && (
            <div className="text-center py-10">
              <div className="w-16 h-16 bg-neutral-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-8 h-8 text-neutral-300" strokeWidth={1.5} />
              </div>
              <h3 className="text-sm font-bold text-neutral-900 mb-1">No Support Tickets</h3>
              <p className="text-[10px] text-neutral-500 font-medium mb-4">You haven't submitted any support tickets yet.</p>
              <button
                onClick={() => navigate('/support')}
                className="bg-yale-600 text-white px-5 py-2.5 rounded-xl font-bold text-xs hover:bg-yale-700 transition-all"
              >
                Create Your First Ticket
              </button>
            </div>
          )}
        </div>
      </div>
    </ScreenLayout>
  );
};

export default TicketTracker;
