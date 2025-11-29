import { Router, Antenna, TrendingUp, Users, Activity } from 'lucide-react';
import { DeviceCard } from './DeviceCard';
import type { NetworkDevice, Customer } from '../App';

interface DeviceManagerProps {
  devices: NetworkDevice[];
  customers: Customer[];
}

export function DeviceManager({ devices, customers }: DeviceManagerProps) {
  const mikrotikDevices = devices.filter(d => d.type === 'mikrotik');
  const oltDevices = devices.filter(d => d.type === 'olt');

  const mikrotikCustomers = customers.filter(c => c.deviceType === 'mikrotik');
  const oltCustomers = customers.filter(c => c.deviceType === 'olt');

  const totalMikrotikBandwidth = mikrotikCustomers
    .filter(c => c.status === 'online')
    .reduce((sum, c) => sum + c.bandwidth.download + c.bandwidth.upload, 0);

  const totalOltBandwidth = oltCustomers
    .filter(c => c.status === 'online')
    .reduce((sum, c) => sum + c.bandwidth.download + c.bandwidth.upload, 0);

  return (
    <div className="space-y-6">
      {/* MikroTik Section */}
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Router className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-white">MikroTik Devices</h2>
              <p className="text-sm text-blue-100">{mikrotikDevices.length} perangkat aktif</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-blue-200" />
              </div>
              <div className="text-2xl mb-1">{mikrotikCustomers.length}</div>
              <div className="text-xs text-blue-200">Customers</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-4 h-4 text-blue-200" />
              </div>
              <div className="text-2xl mb-1">
                {mikrotikCustomers.filter(c => c.status === 'online').length}
              </div>
              <div className="text-xs text-blue-200">Online</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-blue-200" />
              </div>
              <div className="text-2xl mb-1">{totalMikrotikBandwidth.toFixed(0)}</div>
              <div className="text-xs text-blue-200">Mbps Total</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {mikrotikDevices.map(device => (
            <DeviceCard key={device.id} device={device} />
          ))}
        </div>
      </div>

      {/* OLT Section */}
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Antenna className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-white">OLT Devices</h2>
              <p className="text-sm text-purple-100">{oltDevices.length} perangkat aktif</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-purple-200" />
              </div>
              <div className="text-2xl mb-1">{oltCustomers.length}</div>
              <div className="text-xs text-purple-200">Customers</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-4 h-4 text-purple-200" />
              </div>
              <div className="text-2xl mb-1">
                {oltCustomers.filter(c => c.status === 'online').length}
              </div>
              <div className="text-xs text-purple-200">Online</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-purple-200" />
              </div>
              <div className="text-2xl mb-1">{totalOltBandwidth.toFixed(0)}</div>
              <div className="text-xs text-purple-200">Mbps Total</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {oltDevices.map(device => (
            <DeviceCard key={device.id} device={device} />
          ))}
        </div>
      </div>

      {/* Connection Info */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-gray-900 mb-4">API Connection Status</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <div className="text-sm text-gray-900">MikroTik API</div>
                <div className="text-xs text-gray-500">Connected via RouterOS API</div>
              </div>
            </div>
            <span className="text-sm text-green-600">Active</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <div className="text-sm text-gray-900">OLT SNMP</div>
                <div className="text-xs text-gray-500">Connected via SNMP v2c</div>
              </div>
            </div>
            <span className="text-sm text-green-600">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
