'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGeolocation } from '@/lib/useGeolocation';
import Navbar from './Navbar';
import UserProfile from './UserProfile';
import MonitoringStatus from './MonitoringStatus';
import SOSButton from './SOSButton';
import CheckInModalNew from './CheckInModal';
import CheckInHistory from './CheckInHistory';
import StatsCard from './StatsCard';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [checkIns, setCheckIns] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [isActive, setIsActive] = useState(false);
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [alertTimer, setAlertTimer] = useState<NodeJS.Timeout | null>(null);
  const [activeTab, setActiveTab] = useState<'monitoring' | 'history' | 'profile'>('monitoring');
  const [isMobile, setIsMobile] = useState(false);
  const { location, error } = useGeolocation();
  const router = useRouter();

  // Load user and data on mount
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(userData));
    
    const storedCheckIns = JSON.parse(localStorage.getItem('checkIns') || '[]');
    const storedAlerts = JSON.parse(localStorage.getItem('alerts') || '[]');
    setCheckIns(storedCheckIns);
    setAlerts(storedAlerts);

    // Check if mobile
    setIsMobile(window.innerWidth < 768);
  }, [router]);

  // Timer logic
  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setShowCheckIn(true);
          const alertTimeout = setTimeout(() => {
            saveAlert('no-response');
            alert('⚠️ Alerta enviado por ausência de resposta!');
          }, 5 * 60 * 1000);
          setAlertTimer(alertTimeout);
          return 30 * 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSOS = () => {
    if (location) {
      saveAlert('sos');
      alert(`🚨 SOS acionado!\nLocalização: ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`);
    } else {
      alert('❌ Localização não disponível');
    }
  };

  const startMonitoring = () => {
    setTimeLeft(30 * 60);
    setIsActive(true);
    setActiveTab('monitoring');
  };

  const stopMonitoring = () => {
    setIsActive(false);
    if (alertTimer) {
      clearTimeout(alertTimer);
      setAlertTimer(null);
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  const saveCheckIn = (data: any) => {
    const newCheckIn = {
      id: Date.now().toString(),
      userId: user?.id,
      ...data,
      timestamp: new Date().toISOString(),
    };
    const updated = [...checkIns, newCheckIn];
    setCheckIns(updated);
    localStorage.setItem('checkIns', JSON.stringify(updated));
  };

  const saveAlert = (type: 'sos' | 'no-response') => {
    const newAlert = {
      id: Date.now().toString(),
      userId: user?.id,
      type,
      location,
      timestamp: new Date().toISOString(),
    };
    const updated = [...alerts, newAlert];
    setAlerts(updated);
    localStorage.setItem('alerts', JSON.stringify(updated));
  };

  const stats = {
    totalCheckIns: checkIns.length,
    alertsSent: alerts.length,
    timeActive: isActive ? formatTime(timeLeft) : '00:00',
  };

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userName={user.name} onLogout={logout} />

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Tabs for mobile */}
        {isMobile && (
          <div className="flex gap-2 bg-white p-2 rounded-lg">
            {(['monitoring', 'history', 'profile'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 px-3 rounded text-sm font-semibold transition ${
                  activeTab === tab
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                {tab === 'monitoring' && '📊'}
                {tab === 'history' && '📋'}
                {tab === 'profile' && '👤'}
              </button>
            ))}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {/* Sidebar - Profile (hidden on mobile) */}
          {(!isMobile || activeTab === 'profile') && (
            <div className="md:col-span-1 space-y-4">
              <UserProfile user={user} isActive={isActive} />
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h3 className="font-bold text-primary mb-3">📱 Contatos de Emergência</h3>
                <div className="space-y-2">
                  {user?.emergencyContacts && user.emergencyContacts.length > 0 ? (
                    user.emergencyContacts.map((contact: string, idx: number) => (
                      <div key={idx} className="p-2 bg-gray-50 rounded text-sm">
                        {contact}
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-sm">Nenhum contato cadastrado</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Main content */}
          <div className={isMobile ? 'col-span-1' : 'md:col-span-2'}>
            {/* Show monitoring tab */}
            {(isMobile ? activeTab === 'monitoring' : true) && (
              <div className="space-y-6">
                <StatsCard stats={stats} />
                <MonitoringStatus
                  isActive={isActive}
                  timeLeft={timeLeft}
                  formatTime={formatTime}
                  onStart={startMonitoring}
                  onStop={stopMonitoring}
                />
                <SOSButton isActive={isActive} onSOS={handleSOS} />
              </div>
            )}

            {/* Show history tab */}
            {(isMobile ? activeTab === 'history' : true) && (
              <div>
                <CheckInHistory checkIns={checkIns} />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Check-in Modal */}
      {showCheckIn && (
        <CheckInModalNew
          onClose={() => {
            setShowCheckIn(false);
            if (alertTimer) {
              clearTimeout(alertTimer);
              setAlertTimer(null);
            }
          }}
          location={location}
          onSave={saveCheckIn}
        />
      )}
    </div>
  );
}