'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface NavbarProps {
  userName: string;
  onLogout: () => void;
}

export default function Navbar({ userName, onLogout }: NavbarProps) {
  const [showMenu, setShowMenu] = useState(false);
  const router = useRouter();

  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold">🛡️</div>
          <span className="text-xl font-bold">SafeWoman</span>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <span className="text-sm">Bem-vinda, {userName}</span>
          <button
            onClick={() => router.push('/admin')}
            className="px-3 py-1 text-sm bg-secondary rounded hover:bg-opacity-90"
          >
            Admin
          </button>
        </div>

        <button
          onClick={() => setShowMenu(!showMenu)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>

        {showMenu && (
          <div className="absolute top-14 right-4 bg-primary border border-secondary rounded-lg p-4 w-64 md:hidden">
            <div className="space-y-3">
              <div className="text-sm font-medium">Olá, {userName}</div>
              <button
                onClick={() => {
                  router.push('/admin');
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 rounded hover:bg-secondary/20"
              >
                📊 Admin
              </button>
              <button
                onClick={() => {
                  onLogout();
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 rounded hover:bg-danger/20 text-danger"
              >
                🚪 Sair
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}