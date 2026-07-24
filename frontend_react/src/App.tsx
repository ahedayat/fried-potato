
import React, { useState } from 'react';
import { KioskApp } from './components/kiosk/KioskApp';
import { AdminApp } from './components/admin/AdminApp';
import { AdminLogin } from './components/admin/screens/AdminLogin';

type Mode = 'kiosk' | 'login' | 'admin';

export function App() {
  const [mode, setMode] = useState<Mode>('kiosk');

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#050506] p-0 sm:p-6">
      {/* Portrait kiosk device frame — reference 600×1024, scales down gracefully */}
      <div
        className="relative h-screen w-full overflow-hidden bg-shell sm:h-[1024px] sm:max-h-[calc(100vh-3rem)] sm:w-[600px] sm:rounded-[2.25rem] sm:border sm:border-line-strong sm:shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)]"
        dir="rtl">
        
        {mode === 'kiosk' && <KioskApp onAdminAccess={() => setMode('login')} />}
        {mode === 'login' && <AdminLogin onLogin={() => setMode('admin')} onCancel={() => setMode('kiosk')} />}
        {mode === 'admin' && <AdminApp onExit={() => setMode('kiosk')} />}
      </div>
    </div>);

}