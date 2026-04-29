'use client';

interface UserProfileProps {
  user: any;
  isActive: boolean;
}

export default function UserProfile({ user, isActive }: UserProfileProps) {
  return (
    <div className="bg-gradient-to-br from-secondary to-primary text-white p-6 rounded-lg shadow-md">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
          👩
        </div>
        <div>
          <h3 className="text-xl font-bold">{user?.name || 'Usuária'}</h3>
          <div className={`text-sm font-semibold ${isActive ? 'text-green-200' : 'text-yellow-200'}`}>
            {isActive ? '🟢 Monitoramento Ativo' : '⚪ Inativo'}
          </div>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <span>📱</span>
          <span>{user?.phone || 'Não informado'}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>🚨</span>
          <span>{user?.emergencyContacts?.length || 0} contatos de emergência</span>
        </div>
      </div>
    </div>
  );
}