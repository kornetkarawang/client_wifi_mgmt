import { Search, Filter } from 'lucide-react';
import { CustomerCard } from './CustomerCard';
import type { Customer } from '../App';

interface CustomerListProps {
  customers: Customer[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterStatus: 'all' | 'online' | 'offline' | 'isolated';
  onFilterStatusChange: (status: 'all' | 'online' | 'offline' | 'isolated') => void;
  filterDevice: 'all' | 'mikrotik' | 'olt';
  onFilterDeviceChange: (device: 'all' | 'mikrotik' | 'olt') => void;
  onSelectCustomer: (customer: Customer) => void;
}

export function CustomerList({
  customers,
  searchQuery,
  onSearchChange,
  filterStatus,
  onFilterStatusChange,
  filterDevice,
  onFilterDeviceChange,
  onSelectCustomer
}: CustomerListProps) {
  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Cari nama, username, atau IP..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <div className="flex items-center gap-1 text-gray-600 text-sm whitespace-nowrap">
            <Filter className="w-4 h-4" />
            <span>Status:</span>
          </div>
          
          <button
            onClick={() => onFilterStatusChange('all')}
            className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
              filterStatus === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => onFilterStatusChange('online')}
            className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
              filterStatus === 'online'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Online
          </button>
          <button
            onClick={() => onFilterStatusChange('offline')}
            className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
              filterStatus === 'offline'
                ? 'bg-red-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Offline
          </button>
          <button
            onClick={() => onFilterStatusChange('isolated')}
            className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
              filterStatus === 'isolated'
                ? 'bg-orange-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Isolir
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <div className="flex items-center gap-1 text-gray-600 text-sm whitespace-nowrap">
            <Filter className="w-4 h-4" />
            <span>Device:</span>
          </div>
          
          <button
            onClick={() => onFilterDeviceChange('all')}
            className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
              filterDevice === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => onFilterDeviceChange('mikrotik')}
            className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
              filterDevice === 'mikrotik'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            MikroTik
          </button>
          <button
            onClick={() => onFilterDeviceChange('olt')}
            className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
              filterDevice === 'olt'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            OLT
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between px-2">
        <span className="text-sm text-gray-600">
          Menampilkan {customers.length} pelanggan
        </span>
      </div>

      {/* Customer List */}
      {customers.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
          <div className="text-gray-400 mb-2">Tidak ada pelanggan ditemukan</div>
          <div className="text-sm text-gray-500">
            Coba ubah filter atau kata kunci pencarian
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {customers.map(customer => (
            <CustomerCard
              key={customer.id}
              customer={customer}
              onClick={() => onSelectCustomer(customer)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
