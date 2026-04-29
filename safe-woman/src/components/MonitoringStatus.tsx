'use client';

interface MonitoringStatusProps {
  isActive: boolean;
  timeLeft: number;
  formatTime: (seconds: number) => string;
  onStart: () => void;
  onStop: () => void;
}

export default function MonitoringStatus({
  isActive,
  timeLeft,
  formatTime,
  onStart,
  onStop,
}: MonitoringStatusProps) {
  const percentage = (timeLeft / 1800) * 100; // 1800 = 30 minutos

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-primary mb-4">⏱️ Status de Monitoramento</h2>

      {!isActive ? (
        <button
          onClick={onStart}
          className="w-full bg-gradient-to-r from-secondary to-primary text-white font-bold py-4 rounded-lg hover:shadow-lg transition text-lg"
        >
          🎉 Iniciar Modo Festa
        </button>
      ) : (
        <>
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold text-gray-700">Próximo Check-in</span>
              <span className="text-2xl font-bold text-primary">{formatTime(timeLeft)}</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-full transition-all duration-1000"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <p className="text-xs text-gray-500 mt-2">
              {Math.ceil(timeLeft / 60)} minutos restantes
            </p>
          </div>

          <button
            onClick={onStop}
            className="w-full bg-gray-300 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-400 transition"
          >
            ⏹️ Parar Monitoramento
          </button>
        </>
      )}
    </div>
  );
}