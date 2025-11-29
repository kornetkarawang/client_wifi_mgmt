import { X, Wifi, Clock, Activity, Shield, Smartphone, Laptop, Tablet, Tv, HelpCircle } from 'lucide-react';
import type { Client } from '../App';

interface ClientDetailsProps {
  client: Client;
  onClose: () => void;
  onBlockClient: (clientId: string) => void;
}

export function ClientDetails({ client, onClose, onBlockClient }: ClientDetailsProps) {
  const getDeviceIcon = () => {
    const iconClass = "w-6 h-6";
    switch (client.deviceType) {
      case 'phone':
        return <Smartphone className={iconClass} />;
      case 'laptop':
        return <Laptop className={iconClass} />;
      case 'tablet':
        return <Tablet className={iconClass} />;
      case 'tv':
        return <Tv className={iconClass} />;
      default:
        return <HelpCircle className={iconClass} />;
    }
  };

  const getSignalQuality = () => {
    if (client.signalStrength >= 80) return { label: 'Sangat Baik', color: 'text-green-600' };
    if (client.signalStrength >= 50) return { label: 'Baik', color: 'text-yellow-600' };
    return { label: 'Lemah', color: 'text-red-600' };
  };

  const signalQuality = getSignalQuality();

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-3xl">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-xl">
                {getDeviceIcon()}
              </div>
              <div>
                <h2 className="text-white">{client.name}</h2>
                <p className="text-sm text-blue-100">{client.ipAddress}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="bg-white/20 p-2 rounded-xl hover:bg-white/30 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full">
            <div className={`w-2 h-2 rounded-full ${client.status === 'active' ? 'bg-green-400' : 'bg-red-400'}`}></div>
            <span className="text-sm">{client.status === 'active' ? 'Terhubung' : 'Diblokir'}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Signal Strength */}
          <div className="bg-gray-50 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-gray-700">
                <Wifi className="w-5 h-5" />
                <span>Kekuatan Sinyal</span>
              </div>
              <span className={signalQuality.color}>
                {signalQuality.label}
              </span>
            </div>
            <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`absolute top-0 left-0 h-full rounded-full transition-all ${
                  client.signalStrength >= 80
                    ? 'bg-green-500'
                    : client.signalStrength >= 50
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}
                style={{ width: `${client.signalStrength}%` }}
              ></div>
            </div>
            <div className="text-right text-sm text-gray-600 mt-1">
              {client.signalStrength}%
            </div>
          </div>

          {/* Device Information */}
          <div className="space-y-3">
            <h3 className="text-gray-900">Informasi Device</h3>
            
            <div className="bg-gray-50 rounded-2xl divide-y divide-gray-200">
              <div className="flex items-center justify-between p-4">
                <span className="text-gray-600">MAC Address</span>
                <span className="text-gray-900 font-mono text-sm">{client.macAddress}</span>
              </div>
              <div className="flex items-center justify-between p-4">
                <span className="text-gray-600">IP Address</span>
                <span className="text-gray-900 font-mono text-sm">{client.ipAddress}</span>
              </div>
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>Waktu Koneksi</span>
                </div>
                <span className="text-gray-900">{client.connectionTime}</span>
              </div>
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <Activity className="w-4 h-4" />
                  <span>Bandwidth</span>
                </div>
                <span className="text-gray-900">{client.bandwidth.toFixed(1)} Mbps</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => {
                onBlockClient(client.id);
                onClose();
              }}
              className={`w-full py-4 rounded-xl transition-colors flex items-center justify-center gap-2 ${
                client.status === 'active'
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              <Shield className="w-5 h-5" />
              {client.status === 'active' ? 'Blokir Device' : 'Izinkan Device'}
            </button>
            
            <button
              onClick={onClose}
              className="w-full py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
