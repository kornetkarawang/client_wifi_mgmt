import { Users, UserCheck, UserX, ShieldAlert, Router, Antenna } from 'lucide-react';
import type { Customer, NetworkDevice } from '../App';
import { DeviceCard } from './DeviceCard';

interface DashboardProps {
  stats: {
    totalCustomers: number;
    onlineCustomers: number;
    offlineCustomers: number;
    isolatedCustomers: number;
    mikrotikDevices: number;
    oltDevices: number;
  };
  devices: NetworkDevice[];
  recentCustomers: Customer[];
  onViewCustomer: (customer: Customer) => void;
}

export function Dashboard({ stats, devices, recentCustomers, onViewCustomer }: DashboardProps) {
  const uptimePercentage = ((stats.onlineCustomers / stats.totalCustomers) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border-l-4 border-blue-500">
          <div className="flex items-center justify-between mb-3">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="text-2xl text-gray-900 mb-1">{stats.totalCustomers}</div>
          <div className="text-sm text-gray-500">Total Pelanggan</div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border-l-4 border-green-500">
          <div className="flex items-center justify-between mb-3">
            <div className="bg-green-100 p-3 rounded-xl">
              <UserCheck className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="text-2xl text-gray-900 mb-1">{stats.onlineCustomers}</div>
          <div className="text-sm text-gray-500">Online</div>
          <div className="text-xs text-green-600 mt-1">{uptimePercentage}% uptime</div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border-l-4 border-red-500">
          <div className="flex items-center justify-between mb-3">
            <div className="bg-red-100 p-3 rounded-xl">
              <UserX className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <div className="text-2xl text-gray-900 mb-1">{stats.offlineCustomers}</div>
          <div className="text-sm text-gray-500">Offline</div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border-l-4 border-orange-500">
          <div className="flex items-center justify-between mb-3">
            <div className="bg-orange-100 p-3 rounded-xl">
              <ShieldAlert className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div className="text-2xl text-gray-900 mb-1">{stats.isolatedCustomers}</div>
          <div className="text-sm text-gray-500">Diisolir</div>
        </div>
      </div>

      {/* Network Devices Status */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="mb-4">Status Perangkat Jaringan</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
            <div className="bg-blue-600 p-3 rounded-xl">
              <Router className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-2xl text-gray-900">{stats.mikrotikDevices}</div>
              <div className="text-sm text-gray-600">MikroTik Active</div>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
            <div className="bg-purple-600 p-3 rounded-xl">
              <Antenna className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-2xl text-gray-900">{stats.oltDevices}</div>
              <div className="text-sm text-gray-600">OLT Active</div>
            </div>
          </div>
        </div>
      </div>

      {/* Devices List */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-gray-900">Perangkat Jaringan</h2>
          <span className="text-sm text-gray-500">{devices.length} devices</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {devices.map(device => (
            <DeviceCard key={device.id} device={device} />
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="mb-4">Aktivitas Terbaru</h2>
        <div className="space-y-3">
          {recentCustomers.map(customer => (
            <button
              key={customer.id}
              onClick={() => onViewCustomer(customer)}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  customer.status === 'online' 
                    ? 'bg-green-500' 
                    : customer.status === 'isolated' 
                    ? 'bg-orange-500' 
                    : 'bg-gray-400'
                }`}></div>
                <div>
                  <div className="text-gray-900">{customer.name}</div>
                  <div className="text-sm text-gray-500">{customer.username}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-900">{customer.package}</div>
                <div className="text-xs text-gray-500">{customer.lastSeen}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
