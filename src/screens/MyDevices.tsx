import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Laptop, Monitor, Smartphone, CheckCircle, Clock, Circle, RefreshCw, Plus, Info } from 'lucide-react';
import ScreenLayout from '../components/ScreenLayout';

const MyDevices: React.FC = () => {
  const navigate = useNavigate();

  const devices = [
    {
      id: 1,
      type: 'Laptop',
      icon: 'laptop',
      make: 'Dell',
      model: 'Latitude 5430',
      assignedDate: 'Jan 15, 2022',
      monthsUsed: 50,
      refreshCycleMonths: 48,
      status: 'eligible',
      serialNumber: 'DL-2022-00234',
    },
    {
      id: 2,
      type: 'Monitor',
      icon: 'monitor',
      make: 'Dell',
      model: 'UltraSharp 27"',
      assignedDate: 'Jan 15, 2022',
      monthsUsed: 50,
      refreshCycleMonths: 60,
      status: 'upcoming',
      serialNumber: 'MON-2022-00456',
    },
    {
      id: 3,
      type: 'Mobile Phone',
      icon: 'phone',
      make: 'Apple',
      model: 'iPhone 14 Pro',
      assignedDate: 'Sep 20, 2024',
      monthsUsed: 17,
      refreshCycleMonths: 36,
      status: 'not-eligible',
      serialNumber: 'IP-2024-00789',
    },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'eligible':
        return { bg: 'bg-shamrock-50', text: 'text-shamrock-700', border: 'border-shamrock-200', label: 'Eligible for Refresh', barColor: 'bg-shamrock-500' };
      case 'upcoming':
        return { bg: 'bg-chocolate-50', text: 'text-chocolate-700', border: 'border-chocolate-200', label: 'Refresh Soon', barColor: 'bg-chocolate-500' };
      default:
        return { bg: 'bg-neutral-50', text: 'text-neutral-600', border: 'border-neutral-200', label: 'Not Yet Eligible', barColor: 'bg-yale-500' };
    }
  };

  const getDeviceIcon = (icon: string) => {
    switch (icon) {
      case 'laptop': return <Laptop className="w-5 h-5" strokeWidth={2} />;
      case 'monitor': return <Monitor className="w-5 h-5" strokeWidth={2} />;
      case 'phone': return <Smartphone className="w-5 h-5" strokeWidth={2} />;
      default: return null;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'eligible': return <CheckCircle className="w-4 h-4 text-shamrock-500" strokeWidth={2.5} />;
      case 'upcoming': return <Clock className="w-4 h-4 text-chocolate-500" strokeWidth={2.5} />;
      default: return <Circle className="w-4 h-4 text-neutral-400" strokeWidth={2} />;
    }
  };

  return (
    <ScreenLayout title="My Devices" showBack onBack={() => navigate('/')}>
      <div className="px-5 py-5">
        {/* Info Banner */}
        <div className="bg-yale-50 rounded-xl px-3.5 py-3 mb-4 border border-yale-100">
          <div className="flex gap-2.5">
            <div className="w-7 h-7 bg-yale-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Info className="w-3.5 h-3.5 text-yale-600" strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-bold text-yale-900 text-xs mb-0.5">Device Refresh Policy</p>
              <p className="text-yale-700 text-[10px] font-medium">Laptops: 48 mo • Monitors: 60 mo • Phones: 36 mo</p>
            </div>
          </div>
        </div>

        {/* Devices List */}
        <div className="space-y-3 pb-28">
          {devices.map((device) => {
            const statusConfig = getStatusConfig(device.status);
            const monthsUntilRefresh = device.refreshCycleMonths - device.monthsUsed;
            const progressPercent = (device.monthsUsed / device.refreshCycleMonths) * 100;

            return (
              <div
                key={device.id}
                className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden"
              >
                <div className="p-4">
                  {/* Device Header */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yale-100 to-bluebell-100 rounded-xl flex items-center justify-center text-yale-600 flex-shrink-0">
                      {getDeviceIcon(device.icon)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-xs text-neutral-900 leading-tight">{device.type}</h3>
                      <p className="text-[10px] text-neutral-500 font-medium">{device.make} {device.model}</p>
                    </div>
                    {getStatusIcon(device.status)}
                  </div>

                  {/* Status Badge */}
                  <div className={`${statusConfig.bg} ${statusConfig.text} border ${statusConfig.border} rounded-lg px-3 py-1.5 mb-3 flex items-center justify-between`}>
                    <span className="font-bold text-[10px]">{statusConfig.label}</span>
                    {device.status !== 'eligible' && (
                      <span className="text-[10px] font-bold">{monthsUntilRefresh > 0 ? monthsUntilRefresh : 0} months</span>
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-3">
                    <div className="flex justify-between text-[10px] text-neutral-500 mb-1">
                      <span className="font-medium">Device Age</span>
                      <span className="font-bold">{device.monthsUsed} / {device.refreshCycleMonths} mo</span>
                    </div>
                    <div className="w-full bg-neutral-100 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${statusConfig.barColor}`}
                        style={{ width: `${Math.min(progressPercent, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Device Details */}
                  <div className="space-y-1.5 text-[10px]">
                    <div className="flex justify-between">
                      <span className="text-neutral-400 font-medium">Assigned</span>
                      <span className="font-semibold text-neutral-700">{device.assignedDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400 font-medium">Serial</span>
                      <span className="font-mono font-semibold text-neutral-700">{device.serialNumber}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  {device.status === 'eligible' && (
                    <button className="w-full mt-3 bg-shamrock-600 text-white py-2.5 rounded-xl font-bold text-xs hover:bg-shamrock-700 transition-all active:scale-95 flex items-center justify-center gap-1.5">
                      <RefreshCw className="w-3.5 h-3.5" strokeWidth={2.5} />
                      Request Refresh
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {/* Request Equipment (V2) */}
          <button className="w-full mt-3 py-3 border-2 border-dashed border-neutral-200 rounded-xl font-bold text-xs text-neutral-500 hover:bg-neutral-50 transition-all flex items-center justify-center gap-1.5">
            <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
            Request Additional Equipment
            <span className="text-[10px] font-bold text-neutral-400 bg-neutral-100 px-1.5 py-0.5 rounded ml-1">V2</span>
          </button>
        </div>
      </div>
    </ScreenLayout>
  );
};

export default MyDevices;
