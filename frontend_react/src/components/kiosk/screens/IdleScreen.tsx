




import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Ticket, Sparkles } from 'lucide-react';
import { Button } from '../../ui/Button';
import { toman } from '../../../lib/format';

const HERO = "/822c2506-8c16-4ced-a987-1ca4f2904cd1.jpg";

interface Props {
  price: number;
  onStart: () => void;
  onDiscount: () => void;
}

export function IdleScreen({ price, onStart, onDiscount }: Props) {
  return (
    <div className="flex h-full flex-col px-6 pb-6">
      {/* Hero */}
      <div className="relative flex-1 overflow-hidden rounded-3xl border border-line">
        <img src={HERO} alt="سیب‌زمینی سرخ‌کرده تازه و طلایی" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-shell via-shell/20 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="absolute inset-x-0 bottom-0 p-6 text-center">
          
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-amber-soft px-3 py-1 text-xs font-semibold text-amber">
            <Sparkles size={13} /> تازه، همین حالا سرخ می‌شود
          </div>
          <h1 className="text-[28px] font-black leading-tight">سیب‌زمینی طلایی و ترد</h1>
          <p className="mt-1.5 text-sm text-ink-2">آماده‌سازی کاملاً خودکار در کمتر از سه دقیقه</p>
        </motion.div>
      </div>

      {/* Price + actions */}
      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between rounded-2xl bg-surface px-5 py-3.5 border border-line">
          <span className="text-sm text-ink-2">یک وعده کامل</span>
          <span className="text-2xl font-extrabold text-gold ft-nums">{toman(price)}</span>
        </div>
        <Button size="lg" fullWidth glow icon={ArrowLeft} onClick={onStart}>
          شروع سفارش
        </Button>
        <Button size="md" variant="ghost" fullWidth icon={Ticket} onClick={onDiscount}>
          وارد کردن کد تخفیف
        </Button>
      </div>
    </div>);

}