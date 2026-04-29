'use client';

interface Stats {
  totalCheckIns: number;
  alertsSent: number;
  timeActive: string;
}

interface StatsCardProps {
  stats: Stats;
}

export default function StatsCard({ stats }: StatsCardProps) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="bg-blue-50 p-4 rounded-lg text-center border-2 border-blue-200">
        <div className="text-3xl mb-2">✓</div>
        <div className="text-2xl font-bold text-blue-700">{stats.totalCheckIns}</div>
        <div className="text-xs text-blue-600">Check-ins</div>
      </div>

      <div className="bg-red-50 p-4 rounded-lg text-center border-2 border-red-200">
        <div className="text-3xl mb-2">🚨</div>
        <div className="text-2xl font-bold text-red-700">{stats.alertsSent}</div>
        <div className="text-xs text-red-600">Alertas</div>
      </div>

      <div className="bg-purple-50 p-4 rounded-lg text-center border-2 border-purple-200">
        <div className="text-3xl mb-2">⏱️</div>
        <div className="text-sm font-bold text-purple-700">{stats.timeActive}</div>
        <div className="text-xs text-purple-600">Tempo Ativo</div>
      </div>
    </div>
  );
}