


import React, { useRef } from 'react';
import { Phone } from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { toFa } from '../../lib/format';
import { StatusTone } from '../../lib/types';

interface Props {
  children: React.ReactNode;
  /** availability badge in header, hide with null */
  availability?: {tone: StatusTone;label: string;} | null;
  onAdminAccess?: () => void;
  showContact?: boolean;
}

const OPERATOR_PHONE = '۰۹۱۲ ۳۴۵ ۶۷۸۹';

/**
 * Persistent customer-mode chrome: brand header + subtle operator contact.
 * Admin entry is hidden behind a 900ms long-press on the logo.
 */
export function KioskFrame({ children, availability, onAdminAccess, showContact = true }: Props) {
  const timer = useRef<number | null>(null);

  const startPress = () => {
    if (!onAdminAccess) return;
    timer.current = window.setTimeout(() => onAdminAccess(), 900);
  };
  const cancelPress = () => {
    if (timer.current) window.clearTimeout(timer.current);
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-shell text-ink">
      {/* atmospheric glow */}
      <div
        className="pointer-events-none absolute -top-40 right-1/2 h-96 w-96 translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(255,176,32,0.25), transparent 70%)' }} />
      

      <header className="relative z-10 flex items-center justify-between px-6 pt-[max(1.25rem,env(safe-area-inset-top))] pb-3">
        <button
          onPointerDown={startPress}
          onPointerUp={cancelPress}
          onPointerLeave={cancelPress}
          className="flex items-center gap-2.5"
          aria-label="سیب‌زمینی طلایی">
          
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber text-xl font-black text-[#241a02]">
            🍟
          </span>
          <span className="text-right leading-tight">
            <span className="block text-base font-extrabold tracking-tight">سیب‌زمینی طلایی</span>
            <span className="block text-[11px] font-medium text-ink-3">GOLDEN FRIES · تازه و خودکار</span>
          </span>
        </button>
        {availability && <StatusBadge tone={availability.tone} pulse>{availability.label}</StatusBadge>}
      </header>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col">{children}</div>

      {showContact &&
      <footer className="relative z-10 flex items-center justify-center gap-2 px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 text-ink-3">
          <Phone size={13} />
          <span className="text-xs font-medium ft-nums">پشتیبانی: {OPERATOR_PHONE}</span>
        </footer>
      }
    </div>);

}