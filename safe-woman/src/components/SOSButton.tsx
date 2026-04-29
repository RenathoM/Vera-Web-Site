'use client';

import { useState } from 'react';

interface SOSButtonProps {
  isActive: boolean;
  onSOS: () => void;
}

export default function SOSButton({ isActive, onSOS }: SOSButtonProps) {
  const [pulse, setPulse] = useState(true);

  if (!isActive) {
    return null;
  }

  return (
    <div className="flex flex-col items-center gap-4 my-8">
      <div className="relative w-32 h-32 md:w-40 md:h-40">
        {/* Pulse animations */}
        <div
          className={`absolute inset-0 rounded-full bg-danger opacity-30 ${
            pulse ? 'animate-pulse' : ''
          }`}
        />
        <div
          className={`absolute inset-2 rounded-full bg-danger opacity-20 ${
            pulse ? 'animate-pulse animation-delay-200' : ''
          }`}
        />

        {/* Main button */}
        <button
          onClick={onSOS}
          className="absolute inset-0 rounded-full bg-gradient-to-br from-danger to-red-700 text-white font-bold text-3xl md:text-4xl shadow-2xl hover:shadow-danger/50 hover:scale-105 transition transform active:scale-95 flex items-center justify-center"
        >
          SOS
        </button>
      </div>

      <p className="text-center text-sm text-gray-600 max-w-xs">
        Pressione o botão em caso de emergência. Sua localização será enviada imediatamente.
      </p>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animation-delay-200 {
          animation-delay: 200ms;
        }
      `}</style>
    </div>
  );
}