










import React from 'react';
import { motion } from 'framer-motion';
import { PartyPopper, ArrowDown, Bell, Hand, Coffee } from 'lucide-react';
import { Button } from '../../ui/Button';
import { faCountdown } from '../../../lib/format';

const READY = "/336c4b1d-b83a-437f-8e0d-89a8a08bb31f.jpg";

/* C22 — Order ready */
export function OrderReadyScreen({ seconds }: {seconds: number;}) {
  return (
    <div className="flex h-full flex-col items-center px-6 pb-6">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 12 }}
        className="relative mb-6">
          <div className="absolute -inset-3 rounded-full bg-success-soft ft-pulse" />
          <img src={READY} alt="سفارش آماده" className="relative h-40 w-40 rounded-full border-4 border-success object-cover" />
          <motion.div initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
          className="absolute -right-2 -top-2 flex h-11 w-11 items-center justify-center rounded-full bg-success text-white">
            <PartyPopper size={22} />
          </motion.div>
        </motion.div>
        <h1 className="text-3xl font-black text-success">سفارش شما آماده است!</h1>
        <p className="mt-2 text-[15px] text-ink-2">لطفاً لیوان خود را بردارید</p>
      </div>

      {/* directional pickup cue */}
      <div className="w-full rounded-2xl border border-success/30 bg-success-soft p-5">
        <div className="mb-3 flex items-center justify-center gap-2 text-sm font-medium text-success">
          <Bell size={16} /> محفظه تحویل باز شد
        </div>
        <div className="flex flex-col items-center">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.1 }}>
            <ArrowDown size={44} className="text-success" strokeWidth={2.5} />
          </motion.div>
          <div className="mt-1 rounded-xl border border-dashed border-success/40 px-6 py-3 text-sm font-semibold text-ink">
            محفظه تحویل — پایین دستگاه
          </div>
        </div>
        <div className="mt-4 text-center text-xs text-ink-3">برداشت خودکار تا <span className="font-mono text-warn ft-nums">{faCountdown(seconds)}</span></div>
      </div>
    </div>);

}

/* C23 — Pickup reminder */
export function PickupReminderScreen({ seconds }: {seconds: number;}) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 pb-6 text-center">
      <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 1 }}
      className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-warn-soft">
        <Hand size={52} className="text-warn" />
      </motion.div>
      <h1 className="text-2xl font-extrabold text-warn">لطفاً لیوان خود را بردارید</h1>
      <p className="mt-2 max-w-xs text-[15px] text-ink-2">سفارش شما در محفظه تحویل پایین دستگاه منتظر شماست</p>
      <div className="mt-6 flex items-center gap-2 rounded-xl bg-surface px-4 py-2.5 text-sm text-ink-2">
        <Bell size={16} className="text-warn" /> بازر و چراغ راهنما فعال است
      </div>
      <div className="mt-3 text-xs text-ink-3">مهلت برداشت: <span className="font-mono text-warn ft-nums">{faCountdown(seconds)}</span></div>
    </div>);

}

/* C24 — Thank you */
export function ThankYouScreen({ seconds }: {seconds: number;}) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 pb-6 text-center">
      <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
      className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-amber-soft">
        <Coffee size={48} className="text-amber" />
      </motion.div>
      <h1 className="text-3xl font-black">نوش جان!</h1>
      <p className="mt-3 max-w-xs text-[15px] text-ink-2">از خرید شما سپاسگزاریم. امیدواریم از سیب‌زمینی تازه و ترد ما لذت ببرید.</p>
      <div className="mt-8 text-xs text-ink-3 ft-nums">بازگشت به صفحه اصلی تا {faCountdown(seconds)}</div>
    </div>);

}