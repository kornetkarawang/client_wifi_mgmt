import { Router, Antenna, Users, Clock } from 'lucide-react';
import type { NetworkDevice } from '../App';

interface DeviceCardProps {
  device: NetworkDevice;
}

export function DeviceCard({ device }: DeviceCardProps) {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-5 border border-gray-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className={`p-3 rounded-xl ${
            device.type === 'mikrotik' 
              ? 'bg-blue-600' 
              : 'bg-purple-600'
          }`}>
            {device.type === 'mikrotik' ? (
              <Router className="w-5 h-5 text-white" />
            ) : (
              <Antenna className="w-5 h-5 text-white" />
            )}
          </div>
          <div>
            <div className="text-gray-900 mb-1">{device.name}</div>
            <div className="text-sm text-gray-500">{device.model}</div>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-lg text-xs ${
          device.status === 'online'
            ? 'bg-green-100 text-green-700 border border-green-200'
            : 'bg-red-100 text-red-700 border border-red-200'
        }`}>
          {device.status === 'online' ? 'Online' : 'Offline'}
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between py-2 border-t border-gray-200">
          <span className="text-gray-600">IP Address</span>
          <span className="text-gray-900 font-mono text-xs">{device.ipAddress}</span>
        </div>
        <div className="flex items-center justify-between py-2 border-t border-gray-200">
          <span className="text-gray-600">Location</span>
          <span className="text-gray-900 text-xs">{device.location}</span>
        </div>
        <div className="flex items-center justify-between py-2 border-t border-gray-200">
          <div className="flex items-center gap-2 text-gray-600">
            <Users className="w-4 h-4" />
            <span>Customers</span>
          </div>
          <span className="text-gray-900">{device.customers}</span>
        </div>
        <div className="flex items-center justify-between py-2 border-t border-gray-200">
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-4 h-4" />
            <span>Uptime</span>
          </div>
          <span className="text-gray-900">{device.uptime}</span>
        </div>
      </div>
    </div>
  );
}
