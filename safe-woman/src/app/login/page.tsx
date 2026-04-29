'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [emergencyContacts, setEmergencyContacts] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      const user = {
        id: Date.now().toString(),
        name: isLogin ? 'Usuária' : name,
        phone,
        emergencyContacts: emergencyContacts.split(',').map(c => c.trim()).filter(c => c),
      };
      localStorage.setItem('user', JSON.stringify(user));
      setLoading(false);
      router.push('/');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-primary flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-warning/20 rounded-full blur-3xl" />
      </div>

      {/* Main card */}
      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-secondary to-primary text-white p-8 text-center">
            <div className="text-5xl mb-3">🛡️</div>
            <h1 className="text-3xl font-bold">SafeWoman</h1>
            <p className="text-sm opacity-90 mt-2">Sua segurança é nossa prioridade</p>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Tabs */}
            <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 rounded transition font-semibold ${
                  isLogin
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Entrar
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 rounded transition font-semibold ${
                  !isLogin
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Cadastrar
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    👤 Nome Completo
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  📱 Telefone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(XX) 99999-9999"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition"
                />
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    🚨 Contatos de Emergência
                  </label>
                  <textarea
                    value={emergencyContacts}
                    onChange={(e) => setEmergencyContacts(e.target.value)}
                    placeholder="João: (XX) 98765-4321&#10;Maria: (XX) 97654-3210"
                    required
                    rows={3}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition resize-none"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Adicione nomes e telefones separados por quebra de linha
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-secondary to-primary text-white py-3 rounded-lg font-bold text-lg hover:shadow-lg transition transform hover:scale-105 active:scale-95 disabled:opacity-50"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-spin">⏳</span>
                    Processando...
                  </span>
                ) : (
                  <>
                    {isLogin ? '🔓 Entrar' : '✨ Cadastrar'}
                  </>
                )}
              </button>
            </form>

            {/* Features */}
            {!isLogin && (
              <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
                <div className="flex gap-3 text-sm">
                  <span className="text-xl">✓</span>
                  <span className="text-gray-600">Monitoramento em tempo real</span>
                </div>
                <div className="flex gap-3 text-sm">
                  <span className="text-xl">✓</span>
                  <span className="text-gray-600">Botão SOS com um toque</span>
                </div>
                <div className="flex gap-3 text-sm">
                  <span className="text-xl">✓</span>
                  <span className="text-gray-600">Alertas automáticos de segurança</span>
                </div>
              </div>
            )}
          </div>

          {/* Footer info */}
          <div className="bg-gray-50 px-8 py-4 border-t border-gray-200 text-xs text-gray-600 text-center">
            Seus dados são confidenciais e protegidos
          </div>
        </div>
      </div>
    </div>
  );
}