import { Smartphone, Laptop, Tablet, Tv, HelpCircle, Wifi } from 'lucide-react';
import type { Client } from '../App';

interface ClientCardProps {
  client: Client;
  onClick: () => void;
}

export function ClientCard({ client, onClick }: ClientCardProps) {
  const getDeviceIcon = () => {
    switch (client.deviceType) {
      case 'phone':
        return <Smartphone className="w-5 h-5" />;
      case 'laptop':
        return <Laptop className="w-5 h-5" />;
      case 'tablet':
        return <Tablet className="w-5 h-5" />;
      case 'tv':
        return <Tv className="w-5 h-5" />;
      default:
        return <HelpCircle className="w-5 h-5" />;
    }
  };

  const getSignalColor = () => {
    if (client.signalStrength >= 80) return 'text-green-600 bg-green-100';
    if (client.signalStrength >= 50) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow text-left"
    >
      <div className="flex items-start gap-4">
        {/* Device Icon */}
        <div className={`p-3 rounded-xl ${client.status === 'blocked' ? 'bg-gray-100 text-gray-400' : 'bg-blue-100 text-blue-600'}`}>
          {getDeviceIcon()}
        </div>

        {/* Device Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="text-gray-900 truncate">{client.name}</div>
            {client.status === 'blocked' && (
              <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs rounded-full whitespace-nowrap">
                Diblokir
              </span>
            )}
          </div>
          <div className="text-sm text-gray-500 mb-2">{client.ipAddress}</div>
          
          {/* Stats Row */}
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <div className={`p-1 rounded ${getSignalColor()}`}>
                <Wifi className="w-3 h-3" />
              </div>
              <span className="text-gray-600">{client.signalStrength}%</span>
            </div>
            <div className="text-gray-500">
              {client.bandwidth.toFixed(1)} Mbps
            </div>
            <div className="text-gray-500">
              {client.connectionTime}
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
