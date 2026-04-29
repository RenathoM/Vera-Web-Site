'use client';

import { useState } from 'react';

interface CheckInModalProps {
  onClose: () => void;
  location: { lat: number; lng: number } | null;
  onSave: (data: any) => void;
}

export default function CheckInModal({ onClose, location, onSave }: CheckInModalProps) {
  const [locationText, setLocationText] = useState('');
  const [company, setCompany] = useState('');
  const [safe, setSafe] = useState<boolean | null>(null);
  const [step, setStep] = useState(1); // Multi-step form

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleSubmit = () => {
    if (safe === null) return;
    const data = { location, locationText, company, safe };
    onSave(data);
    onClose();
  };

  const isStepValid = () => {
    if (step === 1) return locationText.length > 0;
    if (step === 2) return company.length > 0;
    if (step === 3) return safe !== null;
    return false;
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-6">
          <h2 className="text-2xl font-bold">✓ Check-in de Segurança</h2>
          <p className="text-sm opacity-90 mt-1">Etapa {step} de 3</p>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1 bg-gray-200">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {step === 1 && (
            <div className="space-y-3 animate-fadeIn">
              <label className="block">
                <span className="text-lg font-semibold text-gray-800 mb-2 block">
                  📍 Onde você está?
                </span>
                <input
                  type="text"
                  value={locationText}
                  onChange={(e) => setLocationText(e.target.value)}
                  placeholder="Ex: Festa da Praça Central"
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition"
                  autoFocus
                />
              </label>
              {location && (
                <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                  <p className="text-xs text-blue-700">
                    📡 Localização GPS capturada: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                  </p>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3 animate-fadeIn">
              <label className="block">
                <span className="text-lg font-semibold text-gray-800 mb-2 block">
                  👥 Com quem você está?
                </span>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Ex: João, Maria e Pedro"
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition"
                  autoFocus
                />
              </label>
              <div className="bg-purple-50 p-3 rounded-lg border border-purple-200 text-sm text-purple-700">
                💡 Descreva brevemente com quem você está acompanhada.
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <span className="text-lg font-semibold text-gray-800 block mb-3">
                  😊 Você se sente segura?
                </span>
              </div>

              <button
                onClick={() => setSafe(true)}
                className={`w-full p-4 rounded-lg font-semibold text-lg transition transform hover:scale-105 ${
                  safe === true
                    ? 'bg-green-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 border-2 border-gray-300'
                }`}
              >
                ✓ Sim, estou segura!
              </button>

              <button
                onClick={() => setSafe(false)}
                className={`w-full p-4 rounded-lg font-semibold text-lg transition transform hover:scale-105 ${
                  safe === false
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 border-2 border-gray-300'
                }`}
              >
                ⚠️ Não, preciso de ajuda!
              </button>

              {safe === false && (
                <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                  <p className="text-sm text-red-700 font-semibold">
                    🚨 Um alerta será enviado para a central de segurança!
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex gap-3 border-t">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              ← Voltar
            </button>
          )}

          {step < 3 ? (
            <button
              onClick={handleNext}
              disabled={!isStepValid()}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition ${
                isStepValid()
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-lg'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Próximo →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!isStepValid()}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition ${
                isStepValid()
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-lg'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              ✓ Confirmar Check-in
            </button>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}