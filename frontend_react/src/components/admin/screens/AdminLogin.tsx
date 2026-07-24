







import React, { useState } from 'react';
import { Lock, X, Delete } from 'lucide-react';
import { motion } from 'framer-motion';
import { toFa } from '../../../lib/format';

interface Props {
  onLogin: () => void;
  onCancel: () => void;
}

export function AdminLogin({ onLogin, onCancel }: Props) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const submit = (p: string) => {
    if (p.length === 4) {
      if (p === '۱۳۵۷' || p === '1357') onLogin();else
      {setError(true);setTimeout(() => {setPin('');setError(false);}, 700);}
    }
  };
  const add = (d: string) => {const n = pin + d;setPin(n);submit(n);};

  return (
    <div className="flex h-full w-full flex-col bg-shell px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] text-ink">
      <button onClick={onCancel} className="mr-auto flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2 text-ink-2"><X size={22} /></button>
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-soft"><Lock size={30} className="text-amber" /></div>
        <h1 className="text-xl font-extrabold">ورود مدیریت</h1>
        <p className="mt-1 text-sm text-ink-3">رمز عبور ۴ رقمی را وارد کنید</p>
        <motion.div animate={error ? { x: [-8, 8, -8, 8, 0] } : {}} className="mt-6 flex gap-3" dir="ltr">
          {[0, 1, 2, 3].map((i) =>
          <div key={i} className={`h-4 w-4 rounded-full ${i < pin.length ? error ? 'bg-error' : 'bg-amber' : 'bg-surface-3'}`} />
          )}
        </motion.div>
        {error && <div className="mt-3 text-sm text-error">رمز اشتباه است — دوباره تلاش کنید</div>}
      </div>
      <div className="grid grid-cols-3 gap-3" dir="ltr">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((k) =>
        <button key={k} onClick={() => add(toFa(k))} className="h-16 rounded-xl bg-surface-2 text-2xl font-semibold ft-nums active:bg-surface-3">{toFa(k)}</button>
        )}
        <div />
        <button onClick={() => add(toFa('0'))} className="h-16 rounded-xl bg-surface-2 text-2xl font-semibold ft-nums active:bg-surface-3">{toFa('0')}</button>
        <button onClick={() => setPin(pin.slice(0, -1))} className="flex h-16 items-center justify-center rounded-xl bg-surface-2 active:bg-surface-3"><Delete size={24} /></button>
      </div>
      <div className="mt-4 text-center text-xs text-ink-3">راهنما: رمز نمونه ۱۳۵۷</div>
    </div>);

}