import { X, Router, Antenna, Activity, Clock, Wifi, Shield, ShieldOff, Signal, HardDrive } from 'lucide-react';
import type { Customer } from '../App';

interface CustomerDetailsProps {
  customer: Customer;
  onClose: () => void;
  onToggleIsolate: (customerId: string) => void;
}

export function CustomerDetails({ customer, onClose, onToggleIsolate }: CustomerDetailsProps) {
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

  const getSignalQuality = () => {
    if (!customer.signalPower) return null;
    
    if (customer.signalPower > -23) return { label: 'Excellent', color: 'text-green-600', bg: 'bg-green-100' };
    if (customer.signalPower > -27) return { label: 'Good', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { label: 'Poor', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const signalQuality = getSignalQuality();

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`sticky top-0 ${
          customer.deviceType === 'mikrotik'
            ? 'bg-gradient-to-r from-blue-600 to-blue-700'
            : 'bg-gradient-to-r from-purple-600 to-purple-700'
        } text-white p-6 rounded-t-3xl`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start gap-4">
              <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                {customer.deviceType === 'mikrotik' ? (
                  <Router className="w-6 h-6" />
                ) : (
                  <Antenna className="w-6 h-6" />
                )}
              </div>
              <div>
                <h2 className="text-white mb-1">{customer.name}</h2>
                <p className="text-sm text-white/80 mb-2">@{customer.username}</p>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    customer.status === 'online' 
                      ? 'bg-green-400' 
                      : customer.status === 'isolated' 
                      ? 'bg-orange-400' 
                      : 'bg-gray-400'
                  }`}></div>
                  <span className="text-sm">
                    {customer.status === 'online' 
                      ? 'Online' 
                      : customer.status === 'isolated' 
                      ? 'Diisolir' 
                      : 'Offline'}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="bg-white/20 p-2 rounded-xl hover:bg-white/30 transition-colors backdrop-blur-sm"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Package Info */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Paket Layanan</div>
                <div className="text-xl text-gray-900">{customer.package}</div>
              </div>
              <div className="bg-white px-4 py-2 rounded-xl">
                <div className="text-sm text-gray-500">Tipe</div>
                <div className="text-gray-900">{getConnectionTypeText()}</div>
              </div>
            </div>
          </div>

          {/* Network Information */}
          <div className="space-y-3">
            <h3 className="text-gray-900">Informasi Jaringan</h3>
            
            <div className="bg-gray-50 rounded-2xl divide-y divide-gray-200">
              <div className="flex items-center justify-between p-4">
                <span className="text-gray-600">IP Address</span>
                <span className="text-gray-900 font-mono text-sm">{customer.ipAddress}</span>
              </div>
              <div className="flex items-center justify-between p-4">
                <span className="text-gray-600">MAC Address</span>
                <span className="text-gray-900 font-mono text-sm">{customer.macAddress}</span>
              </div>
              <div className="flex items-center justify-between p-4">
                <span className="text-gray-600">VLAN ID</span>
                <span className="text-gray-900">{customer.vlan || 'N/A'}</span>
              </div>
              <div className="flex items-center justify-between p-4">
                <span className="text-gray-600">Device</span>
                <span className="text-gray-900 text-sm">{customer.device}</span>
              </div>
              {customer.ontSerial && (
                <div className="flex items-center justify-between p-4">
                  <span className="text-gray-600">ONT Serial</span>
                  <span className="text-gray-900 font-mono text-sm">{customer.ontSerial}</span>
                </div>
              )}
            </div>
          </div>

          {/* Signal Power (OLT Only) */}
          {customer.deviceType === 'olt' && customer.signalPower !== undefined && signalQuality && (
            <div className="space-y-3">
              <h3 className="text-gray-900">Signal Information</h3>
              <div className="bg-gray-50 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Signal className="w-5 h-5" />
                    <span>Optical Power</span>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-sm ${signalQuality.bg} ${signalQuality.color}`}>
                    {signalQuality.label}
                  </span>
                </div>
                <div className="text-2xl text-gray-900 font-mono mb-1">
                  {customer.signalPower.toFixed(2)} dBm
                </div>
                <div className="text-sm text-gray-500">
                  Normal range: -18 dBm to -27 dBm
                </div>
              </div>
            </div>
          )}

          {/* Bandwidth & Uptime */}
          {customer.status === 'online' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-blue-700 mb-3">
                  <Activity className="w-5 h-5" />
                  <span>Bandwidth Usage</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Download</div>
                    <div className="text-xl text-gray-900">
                      {customer.bandwidth.download.toFixed(1)} Mbps
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Upload</div>
                    <div className="text-xl text-gray-900">
                      {customer.bandwidth.upload.toFixed(1)} Mbps
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-green-700 mb-3">
                  <Clock className="w-5 h-5" />
                  <span>Connection Info</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Uptime</div>
                    <div className="text-xl text-gray-900">{customer.uptime}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Last Seen</div>
                    <div className="text-sm text-gray-900">{customer.lastSeen}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3 pt-2 border-t border-gray-200">
            <button
              onClick={() => {
                onToggleIsolate(customer.id);
                onClose();
              }}
              className={`w-full py-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                customer.status === 'isolated'
                  ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-500/30'
                  : 'bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-500/30'
              }`}
            >
              {customer.status === 'isolated' ? (
                <>
                  <Shield className="w-5 h-5" />
                  <span>Aktifkan Kembali</span>
                </>
              ) : (
                <>
                  <ShieldOff className="w-5 h-5" />
                  <span>Isolir Pelanggan</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button className="py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors flex items-center justify-center gap-2">
                <Wifi className="w-4 h-4" />
                <span className="text-sm">Reset Connection</span>
              </button>
              <button className="py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors flex items-center justify-center gap-2">
                <HardDrive className="w-4 h-4" />
                <span className="text-sm">View Logs</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="w-full py-4 bg-white hover:bg-gray-50 text-gray-700 rounded-xl transition-colors border border-gray-200"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
