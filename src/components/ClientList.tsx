import { ClientCard } from './ClientCard';
import type { Client } from '../App';

interface ClientListProps {
  clients: Client[];
  onSelectClient: (client: Client) => void;
}

export function ClientList({ clients, onSelectClient }: ClientListProps) {
  if (clients.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
        <div className="text-gray-400 mb-2">Tidak ada device ditemukan</div>
        <div className="text-sm text-gray-500">
          Coba ubah kata kunci pencarian
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 pb-24">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-gray-900">Connected Devices</h2>
        <span className="text-sm text-gray-500">{clients.length} device</span>
      </div>
      {clients.map((client) => (
        <ClientCard
          key={client.id}
          client={client}
          onClick={() => onSelectClient(client)}
        />
      ))}
    </div>
  );
}
