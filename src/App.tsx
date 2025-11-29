import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { CustomerList } from './components/CustomerList';
import { CustomerDetails } from './components/CustomerDetails';
import { DeviceManager } from './components/DeviceManager';
import { LayoutDashboard, Users, Server, Settings } from 'lucide-react';

export interface Customer {
  id: string;
  name: string;
  username: string;
  package: string;
  ipAddress: string;
  status: 'online' | 'offline' | 'isolated';
  connectionType: 'pppoe' | 'hotspot' | 'static';
  deviceType: 'mikrotik' | 'olt';
  device: string;
  signalPower?: number; // untuk OLT
  bandwidth: {
    download: number;
    upload: number;
  };
  uptime: string;
  lastSeen: string;
  macAddress: string;
  ontSerial?: string; // untuk OLT
  vlan?: number;
}

export interface NetworkDevice {
  id: string;
  name: string;
  type: 'mikrotik' | 'olt';
  ipAddress: string;
  status: 'online' | 'offline';
  model: string;
  location: string;
  customers: number;
  uptime: string;
}

const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'PT Maju Jaya',
    username: 'majujaya001',
    package: 'Corporate 100 Mbps',
    ipAddress: '10.10.10.5',
    status: 'online',
    connectionType: 'pppoe',
    deviceType: 'mikrotik',
    device: 'MikroTik-Gateway-1',
    bandwidth: { download: 95.5, upload: 87.2 },
    uptime: '15d 8h 23m',
    lastSeen: '2 menit lalu',
    macAddress: '00:0C:42:12:34:56',
    vlan: 100
  },
  {
    id: '2',
    name: 'Budi Santoso',
    username: 'budi.santoso',
    package: 'Home 50 Mbps',
    ipAddress: '10.10.20.15',
    status: 'online',
    connectionType: 'pppoe',
    deviceType: 'olt',
    device: 'OLT-Central-1',
    signalPower: -22.5,
    bandwidth: { download: 48.3, upload: 45.1 },
    uptime: '8d 15h 42m',
    lastSeen: '1 menit lalu',
    macAddress: '00:0C:42:12:34:57',
    ontSerial: 'ZTEG12345678',
    vlan: 200
  },
  {
    id: '3',
    name: 'Warung Kopi Sejahtera',
    username: 'warkopsejahtera',
    package: 'Business 30 Mbps',
    ipAddress: '10.10.30.8',
    status: 'isolated',
    connectionType: 'hotspot',
    deviceType: 'mikrotik',
    device: 'MikroTik-Gateway-2',
    bandwidth: { download: 0, upload: 0 },
    uptime: '0d 0h 0m',
    lastSeen: '2 hari lalu',
    macAddress: '00:0C:42:12:34:58',
    vlan: 150
  },
  {
    id: '4',
    name: 'Siti Aminah',
    username: 'siti.aminah',
    package: 'Home 20 Mbps',
    ipAddress: '10.10.20.28',
    status: 'online',
    connectionType: 'pppoe',
    deviceType: 'olt',
    device: 'OLT-Central-1',
    signalPower: -19.8,
    bandwidth: { download: 19.8, upload: 18.5 },
    uptime: '22d 4h 15m',
    lastSeen: '30 detik lalu',
    macAddress: '00:0C:42:12:34:59',
    ontSerial: 'ZTEG87654321',
    vlan: 200
  },
  {
    id: '5',
    name: 'CV Digital Media',
    username: 'digitalmedia',
    package: 'Corporate 200 Mbps',
    ipAddress: '10.10.10.12',
    status: 'offline',
    connectionType: 'static',
    deviceType: 'mikrotik',
    device: 'MikroTik-Gateway-1',
    bandwidth: { download: 0, upload: 0 },
    uptime: '0d 0h 0m',
    lastSeen: '3 jam lalu',
    macAddress: '00:0C:42:12:34:60',
    vlan: 100
  },
  {
    id: '6',
    name: 'Ahmad Fauzi',
    username: 'ahmad.fauzi',
    package: 'Home 30 Mbps',
    ipAddress: '10.10.20.45',
    status: 'online',
    connectionType: 'pppoe',
    deviceType: 'olt',
    device: 'OLT-East-1',
    signalPower: -25.1,
    bandwidth: { download: 28.5, upload: 27.9 },
    uptime: '5d 12h 30m',
    lastSeen: '45 detik lalu',
    macAddress: '00:0C:42:12:34:61',
    ontSerial: 'ZTEG11223344',
    vlan: 210
  }
];

const mockDevices: NetworkDevice[] = [
  {
    id: '1',
    name: 'MikroTik-Gateway-1',
    type: 'mikrotik',
    ipAddress: '192.168.1.1',
    status: 'online',
    model: 'CCR1036-12G-4S',
    location: 'Data Center - Rack A1',
    customers: 145,
    uptime: '45d 12h 35m'
  },
  {
    id: '2',
    name: 'MikroTik-Gateway-2',
    type: 'mikrotik',
    ipAddress: '192.168.1.2',
    status: 'online',
    model: 'RB4011',
    location: 'Data Center - Rack A2',
    customers: 98,
    uptime: '32d 8h 15m'
  },
  {
    id: '3',
    name: 'OLT-Central-1',
    type: 'olt',
    ipAddress: '192.168.2.1',
    status: 'online',
    model: 'ZTE C320',
    location: 'Central Office - Floor 2',
    customers: 256,
    uptime: '78d 22h 45m'
  },
  {
    id: '4',
    name: 'OLT-East-1',
    type: 'olt',
    ipAddress: '192.168.2.2',
    status: 'online',
    model: 'Huawei MA5608T',
    location: 'East Office - Floor 1',
    customers: 187,
    uptime: '65d 15h 20m'
  }
];

export default function App() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [devices] = useState<NetworkDevice[]>(mockDevices);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'customers' | 'devices' | 'settings'>('dashboard');
  const [filterStatus, setFilterStatus] = useState<'all' | 'online' | 'offline' | 'isolated'>('all');
  const [filterDevice, setFilterDevice] = useState<'all' | 'mikrotik' | 'olt'>('all');

  const handleToggleIsolate = (customerId: string) => {
    setCustomers(prevCustomers =>
      prevCustomers.map(customer =>
        customer.id === customerId
          ? {
              ...customer,
              status: customer.status === 'isolated' ? 'offline' : 'isolated',
              bandwidth: customer.status === 'isolated' 
                ? customer.bandwidth 
                : { download: 0, upload: 0 }
            }
          : customer
      )
    );
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.ipAddress.includes(searchQuery);
    
    const matchesStatus = filterStatus === 'all' || customer.status === filterStatus;
    const matchesDevice = filterDevice === 'all' || customer.deviceType === filterDevice;
    
    return matchesSearch && matchesStatus && matchesDevice;
  });

  const stats = {
    totalCustomers: customers.length,
    onlineCustomers: customers.filter(c => c.status === 'online').length,
    offlineCustomers: customers.filter(c => c.status === 'offline').length,
    isolatedCustomers: customers.filter(c => c.status === 'isolated').length,
    mikrotikDevices: devices.filter(d => d.type === 'mikrotik' && d.status === 'online').length,
    oltDevices: devices.filter(d => d.type === 'olt' && d.status === 'online').length
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white sticky top-0 z-10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                <Server className="w-6 h-6" />
              </div>
              <div>
                <h1>ISP NOC Manager</h1>
                <p className="text-purple-100 text-sm">Network Operations Center</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 bg-white/20 px-3 py-2 rounded-lg backdrop-blur-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">System Online</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'dashboard' && (
          <Dashboard
            stats={stats}
            devices={devices}
            recentCustomers={customers.slice(0, 5)}
            onViewCustomer={setSelectedCustomer}
          />
        )}

        {activeTab === 'customers' && (
          <CustomerList
            customers={filteredCustomers}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            filterDevice={filterDevice}
            onFilterDeviceChange={setFilterDevice}
            onSelectCustomer={setSelectedCustomer}
          />
        )}

        {activeTab === 'devices' && (
          <DeviceManager devices={devices} customers={customers} />
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="mb-6">Pengaturan Sistem</h2>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl">
                <h3 className="text-gray-900 mb-2">API Configuration</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">MikroTik API Status</span>
                    <span className="text-green-600">Connected</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">OLT API Status</span>
                    <span className="text-green-600">Connected</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Auto Refresh</span>
                    <span className="text-gray-900">30 detik</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <h3 className="text-gray-900 mb-2">Notification Settings</h3>
                <div className="space-y-3 text-sm">
                  <label className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Customer Offline Alert</span>
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                  </label>
                  <label className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Device Down Alert</span>
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                  </label>
                  <label className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Low Signal Alert (OLT)</span>
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <CustomerDetails
          customer={selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
          onToggleIsolate={handleToggleIsolate}
        />
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-4 gap-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-4 flex flex-col items-center gap-1 transition-colors ${
                activeTab === 'dashboard'
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span className="text-xs">Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab('customers')}
              className={`py-4 flex flex-col items-center gap-1 transition-colors ${
                activeTab === 'customers'
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Users className="w-5 h-5" />
              <span className="text-xs">Pelanggan</span>
            </button>
            <button
              onClick={() => setActiveTab('devices')}
              className={`py-4 flex flex-col items-center gap-1 transition-colors ${
                activeTab === 'devices'
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Server className="w-5 h-5" />
              <span className="text-xs">Perangkat</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`py-4 flex flex-col items-center gap-1 transition-colors ${
                activeTab === 'settings'
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span className="text-xs">Pengaturan</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
