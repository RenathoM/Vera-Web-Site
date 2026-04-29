'use client';

interface CheckInHistoryProps {
  checkIns: any[];
}

export default function CheckInHistory({ checkIns }: CheckInHistoryProps) {
  const recentCheckIns = checkIns.slice(-5).reverse();

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-primary mb-4">📋 Histórico de Check-ins</h2>

      {recentCheckIns.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Nenhum check-in realizado ainda</p>
      ) : (
        <div className="space-y-3">
          {recentCheckIns.map((checkIn, index) => (
            <div key={checkIn.id} className="border-l-4 border-secondary p-3 bg-gray-50 rounded">
              <div className="flex justify-between items-start mb-2">
                <span className="font-semibold text-sm">Check-in #{recentCheckIns.length - index}</span>
                <span className={`text-xs font-bold px-2 py-1 rounded ${
                  checkIn.safe
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {checkIn.safe ? '✓ Segura' : '⚠ Alerta'}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-1">
                📍 {checkIn.locationText || `${checkIn.location?.lat?.toFixed(4)}, ${checkIn.location?.lng?.toFixed(4)}`}
              </p>
              <p className="text-sm text-gray-600 mb-1">👥 {checkIn.company || 'Sozinha'}</p>
              <p className="text-xs text-gray-500">
                🕐 {new Date(checkIn.timestamp).toLocaleString('pt-BR')}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}