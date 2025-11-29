import { Router, Antenna, Activity, Clock } from 'lucide-react';
import type { Customer } from '../App';

interface CustomerCardProps {
  customer: Customer;
  onClick: () => void;
}

export function CustomerCard({ customer, onClick }: CustomerCardProps) {
  const getStatusColor = () => {
    switch (customer.status) {
      case 'online':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'offline':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'isolated':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusText = () => {
    switch (customer.status) {
      case 'online':
        return 'Online';
      case 'offline':
        return 'Offline';
      case 'isolated':
        return 'Isolir';
      default:
        return 'Unknown';
    }
  };

  const getConnectionTypeText = () => {
    switch (customer.connectionType) {
      case 'pppoe':
        return 'PPPoE';
      case 'hotspot':
        return 'Hotspot';
      case 'static':
        return 'Static IP';
      default:
        return customer.connectionType;
    }
  };

  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all text-left border border-gray-100 hover:border-indigo-200"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className={`p-3 rounded-xl ${
            customer.deviceType === 'mikrotik' 
              ? 'bg-blue-100 text-blue-600' 
              : 'bg-purple-100 text-purple-600'
          }`}>
            {customer.deviceType === 'mikrotik' ? (
              <Router className="w-5 h-5" />
            ) : (
              <Antenna className="w-5 h-5" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-gray-900 truncate mb-1">{customer.name}</div>
            <div className="text-sm text-gray-500 mb-2">@{customer.username}</div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-2 py-1 rounded-lg text-xs border ${getStatusColor()}`}>
                {getStatusText()}
              </span>
              <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs">
                {getConnectionTypeText()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Paket</span>
          <span className="text-gray-900">{customer.package}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">IP Address</span>
          <span className="text-gray-900 font-mono text-xs">{customer.ipAddress}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Device</span>
          <span className="text-gray-900 text-xs">{customer.device}</span>
        </div>

        {customer.deviceType === 'olt' && customer.signalPower !== undefined && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Signal Power</span>
            <span className={`font-mono text-xs ${
              customer.signalPower > -23 
                ? 'text-green-600' 
                : customer.signalPower > -27 
                ? 'text-yellow-600' 
                : 'text-red-600'
            }`}>
              {customer.signalPower.toFixed(1)} dBm
            </span>
          </div>
        )}

        {customer.status === 'online' && (
          <div className="pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Activity className="w-4 h-4" />
                <span>Bandwidth</span>
              </div>
              <div className="text-xs text-gray-900">
                ↓ {customer.bandwidth.download.toFixed(1)} / ↑ {customer.bandwidth.upload.toFixed(1)} Mbps
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Clock className="w-4 h-4" />
                <span>Uptime</span>
              </div>
              <div className="text-xs text-gray-900">{customer.uptime}</div>
            </div>
          </div>
        )}
      </div>
    </button>
  );
}
