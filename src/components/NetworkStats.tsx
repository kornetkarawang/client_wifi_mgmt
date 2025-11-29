import { Wifi, Activity, Users } from 'lucide-react';

interface NetworkStatsProps {
  activeClients: number;
  totalClients: number;
  totalBandwidth: number;
}

export function NetworkStats({
  activeClients,
  totalClients,
  totalBandwidth
}: NetworkStatsProps) {
  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-green-100 p-2 rounded-lg">
            <Wifi className="w-4 h-4 text-green-600" />
          </div>
        </div>
        <div className="text-gray-900">{activeClients}</div>
        <div className="text-xs text-gray-500">Aktif</div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Users className="w-4 h-4 text-blue-600" />
          </div>
        </div>
        <div className="text-gray-900">{totalClients}</div>
        <div className="text-xs text-gray-500">Total</div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-purple-100 p-2 rounded-lg">
            <Activity className="w-4 h-4 text-purple-600" />
          </div>
        </div>
        <div className="text-gray-900">{totalBandwidth.toFixed(1)}</div>
        <div className="text-xs text-gray-500">Mbps</div>
      </div>
    </div>
  );
}
