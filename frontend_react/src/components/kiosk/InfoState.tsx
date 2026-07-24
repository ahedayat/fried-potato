import React from "react";
import { motion } from "framer-motion";
import { StatusTone } from "../../lib/types";
import { BoxIcon } from "lucide-react";
interface Props {
  icon: BoxIcon;
  tone?: Exclude<StatusTone, 'neutral' | 'active'> | 'active';
  title: string;
  message: string;
  reference?: string;
  children?: React.ReactNode; // action area
  animatedIcon?: boolean;
}
const toneMap = {
  success: {
    fg: 'text-success',
    bg: 'bg-success-soft',
    ring: 'rgba(52,209,125,0.35)'
  },
  error: {
    fg: 'text-error',
    bg: 'bg-error-soft',
    ring: 'rgba(255,90,82,0.35)'
  },
  warn: {
    fg: 'text-warn',
    bg: 'bg-warn-soft',
    ring: 'rgba(255,159,67,0.35)'
  },
  info: {
    fg: 'text-info',
    bg: 'bg-info-soft',
    ring: 'rgba(69,182,255,0.35)'
  },
  active: {
    fg: 'text-amber',
    bg: 'bg-amber-soft',
    ring: 'rgba(255,176,32,0.35)'
  }
};
export function InfoState({
  icon: Icon,
  tone = 'warn',
  title,
  message,
  reference,
  children,
  animatedIcon
}: Props) {
  const t = toneMap[tone];
  return <div className="flex h-full flex-col items-center px-6 pb-6">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <motion.div initial={{
        scale: 0.85,
        opacity: 0
      }} animate={{
        scale: 1,
        opacity: 1
      }} transition={{
        type: 'spring',
        stiffness: 180,
        damping: 16
      }} className={`mb-7 flex h-28 w-28 items-center justify-center rounded-full ${t.bg} ${animatedIcon ? 'ft-pulse' : ''}`} style={animatedIcon ? {
        boxShadow: `0 0 0 0 ${t.ring}`
      } : undefined}>
          <Icon className={t.fg} size={52} strokeWidth={2} />
        </motion.div>
        <h1 className="mb-3 text-2xl font-extrabold leading-snug">{title}</h1>
        <p className="max-w-[22rem] text-[15px] leading-relaxed text-ink-2">{message}</p>
        {reference && <div className="mt-5 rounded-xl border border-line bg-surface px-4 py-2.5">
            <span className="text-xs text-ink-3">کد پیگیری سفارش</span>
            <div className="font-mono text-lg font-semibold tracking-wider text-ink ft-nums">{reference}</div>
          </div>}
      </div>
      {children && <div className="w-full space-y-3">{children}</div>}
    </div>;
}