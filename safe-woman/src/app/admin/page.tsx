'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Admin() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [checkIns, setCheckIns] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'alerts' | 'checkins' | 'map'>('alerts');
  const router = useRouter();

  useEffect(() => {
    const storedAlerts = JSON.parse(localStorage.getItem('alerts') || '[]');
    const storedCheckIns = JSON.parse(localStorage.getItem('checkIns') || '[]');
    setAlerts(storedAlerts);
    setCheckIns(storedCheckIns);
  }, []);

  const sosAlerts = alerts.filter(a => a.type === 'sos');
  const noResponseAlerts = alerts.filter(a => a.type === 'no-response');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              📊 Painel de Controle - SafeWoman
            </h1>
            <p className="text-sm opacity-90 mt-1">Central de Segurança em Tempo Real</p>
          </div>
          <button
            onClick={() => router.push('/')}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg font-semibold transition"
          >
            ← Voltar
          </button>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition">
            <div className="text-3xl mb-2">🚨</div>
            <div className="text-gray-600 text-sm">SOS Acionados</div>
            <div className="text-3xl font-bold text-red-600">{sosAlerts.length}</div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition">
            <div className="text-3xl mb-2">⚠️</div>
            <div className="text-gray-600 text-sm">Sem Resposta</div>
            <div className="text-3xl font-bold text-orange-600">{noResponseAlerts.length}</div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition">
            <div className="text-3xl mb-2">✓</div>
            <div className="text-gray-600 text-sm">Check-ins</div>
            <div className="text-3xl font-bold text-green-600">{checkIns.length}</div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition">
            <div className="text-3xl mb-2">📈</div>
            <div className="text-gray-600 text-sm">Taxa de Resposta</div>
            <div className="text-3xl font-bold text-blue-600">
              {checkIns.length > 0 ? Math.round((checkIns.length / (checkIns.length + noResponseAlerts.length)) * 100) : 0}%
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 bg-white p-2 rounded-lg shadow">
          {(['alerts', 'checkins', 'map'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-4 rounded font-semibold transition ${
                activeTab === tab
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab === 'alerts' && '🚨 Alertas'}
              {tab === 'checkins' && '✓ Check-ins'}
              {tab === 'map' && '🗺️ Mapa'}
            </button>
          ))}
        </div>

        {/* Content */}
        <div>
          {activeTab === 'alerts' && (
            <div className="space-y-4">
              {/* SOS Alerts */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="bg-red-50 border-l-4 border-red-600 px-6 py-4">
                  <h2 className="text-2xl font-bold text-red-700">🚨 Alertas SOS ({sosAlerts.length})</h2>
                </div>
                <div className="divide-y">
                  {sosAlerts.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">Nenhum SOS acionado</div>
                  ) : (
                    sosAlerts.map((alert) => (
                      <div key={alert.id} className="p-6 hover:bg-red-50 transition">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-bold text-red-700 text-lg">🚨 SOS ACIONADO</span>
                          <span className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-full font-semibold">
                            CRÍTICO
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">
                          📍 Localização: {alert.location?.lat?.toFixed(4)}, {alert.location?.lng?.toFixed(4)}
                        </p>
                        <p className="text-xs text-gray-500">
                          🕐 {new Date(alert.timestamp).toLocaleString('pt-BR')}
                        </p>
                        <button className="mt-3 bg-red-600 text-white px-4 py-2 rounded text-sm font-semibold hover:bg-red-700">
                          Contactar Usuária
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* No Response Alerts */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="bg-orange-50 border-l-4 border-orange-600 px-6 py-4">
                  <h2 className="text-2xl font-bold text-orange-700">⚠️ Ausência de Resposta ({noResponseAlerts.length})</h2>
                </div>
                <div className="divide-y">
                  {noResponseAlerts.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">Sem alertas de ausência de resposta</div>
                  ) : (
                    noResponseAlerts.map((alert) => (
                      <div key={alert.id} className="p-6 hover:bg-orange-50 transition">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-bold text-orange-700">⚠️ Ausência de Resposta</span>
                          <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-semibold">
                            ATENÇÃO
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">
                          📍 Localização: {alert.location?.lat?.toFixed(4)}, {alert.location?.lng?.toFixed(4)}
                        </p>
                        <p className="text-xs text-gray-500">
                          🕐 {new Date(alert.timestamp).toLocaleString('pt-BR')}
                        </p>
                        <button className="mt-3 bg-orange-600 text-white px-4 py-2 rounded text-sm font-semibold hover:bg-orange-700">
                          Verificar Status
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'checkins' && (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-blue-50 border-l-4 border-blue-600 px-6 py-4">
                <h2 className="text-2xl font-bold text-blue-700">✓ Histórico de Check-ins ({checkIns.length})</h2>
              </div>
              <div className="divide-y max-h-96 overflow-y-auto">
                {checkIns.length === 0 ? (
                  <div className="p-6 text-center text-gray-500">Nenhum check-in realizado</div>
                ) : (
                  checkIns.slice().reverse().map((checkIn, idx) => (
                    <div key={checkIn.id} className="p-6 hover:bg-blue-50 transition">
                      <div className="flex justify-between items-start mb-3">
                        <span className="font-bold text-blue-700">Check-in #{checkIns.length - idx}</span>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                          checkIn.safe
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {checkIn.safe ? '✓ Segura' : '⚠ Alerta'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <p className="text-gray-600">
                          📍 <span className="font-semibold">{checkIn.locationText || `${checkIn.location?.lat?.toFixed(4)}, ${checkIn.location?.lng?.toFixed(4)}`}</span>
                        </p>
                        <p className="text-gray-600">
                          👥 <span className="font-semibold">{checkIn.company || 'Sozinha'}</span>
                        </p>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        🕐 {new Date(checkIn.timestamp).toLocaleString('pt-BR')}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'map' && (
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="h-96 bg-gray-200 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <div className="text-6xl mb-2">🗺️</div>
                  <p className="text-gray-500 text-lg font-semibold">Mapa de Alertas</p>
                  <p className="text-gray-400 mt-2">Integração com Google Maps ou Mapbox virá aqui</p>
                  {alerts.length > 0 && (
                    <div className="mt-4 bg-blue-50 p-4 rounded-lg inline-block">
                      <p className="text-sm text-blue-700">
                        <span className="font-bold">{alerts.length}</span> localização(ões) disponível(is) para exibir no mapa
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}