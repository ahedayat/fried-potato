







import React from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard, Loader2, CheckCircle2, XCircle, HelpCircle, ArrowLeftRight,
  KeyRound, TimerOff, Ban, WifiOff, ShieldAlert } from
'lucide-react';
import { Button } from '../../ui/Button';
import { InfoState } from '../InfoState';
import { toman, faCountdown } from '../../../lib/format';
import { PayFailReason } from '../../../lib/types';

/* C08 — Send amount to POS */
export function SendPosScreen({ amount }: {amount: number;}) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
      <div className="relative mb-8 flex items-center gap-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-surface-2 text-2xl">🖥️</div>
        <motion.div animate={{ x: [-8, 8, -8] }} transition={{ repeat: Infinity, duration: 1.4 }}>
          <ArrowLeftRight className="text-amber" size={34} />
        </motion.div>
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-amber text-3xl">💳</div>
      </div>
      <h1 className="text-2xl font-extrabold">در حال ارسال مبلغ به کارت‌خوان</h1>
      <p className="mt-2 text-sm text-ink-2">لطفاً چند لحظه صبر کنید…</p>
      <div className="mt-6 rounded-2xl border border-amber/30 bg-amber-soft px-6 py-3 text-2xl font-black text-gold ft-nums">
        {toman(amount)}
      </div>
    </div>);

}

/* C09 — Payment instruction */
export function PayInstructionScreen({ amount, seconds, onCancel }: {amount: number;seconds: number;onCancel?: () => void;}) {
  const steps = [
  { icon: CreditCard, label: 'کارت را بکشید یا وارد کنید' },
  { icon: KeyRound, label: 'رمز کارت را وارد کنید' },
  { icon: Loader2, label: 'منتظر تأیید بمانید' }];

  return (
    <div className="flex h-full flex-col px-6 pb-6">
      <div className="pt-1 text-center">
        <h1 className="text-2xl font-extrabold">پرداخت روی کارت‌خوان</h1>
        <p className="mt-1 text-sm text-ink-2">از دستگاه کارت‌خوان فیزیکی کنار صفحه استفاده کنید</p>
      </div>

      <div className="mt-4 rounded-2xl border border-amber/30 bg-amber-soft py-4 text-center">
        <div className="text-sm text-amber">مبلغ قابل پرداخت</div>
        <div className="text-4xl font-black text-gold ft-nums">{toman(amount)}</div>
      </div>

      {/* distinguish touchscreen vs physical terminal */}
      <div className="mt-4 flex items-center justify-center gap-3 rounded-2xl border border-dashed border-line-strong bg-surface p-3 text-xs text-ink-3">
        <span className="rounded-lg bg-surface-2 px-2 py-1">📱 این صفحه لمسی</span>
        <ArrowLeftRight size={16} />
        <span className="rounded-lg bg-amber/20 px-2 py-1 text-amber">💳 کارت‌خوان فیزیکی</span>
      </div>

      <div className="mt-5 space-y-3">
        {steps.map((s, i) =>
        <div key={i} className="flex items-center gap-3 rounded-xl bg-surface p-3.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber text-sm font-bold text-[#241a02] ft-nums">{i + 1}</span>
            <s.icon size={20} className="text-ink-2" />
            <span className="text-[15px] font-medium">{s.label}</span>
          </div>
        )}
      </div>

      <div className="mt-auto pt-5 text-center">
        <div className="mb-3 text-sm text-ink-3">مهلت پرداخت: <span className="font-mono text-warn ft-nums">{faCountdown(seconds)}</span></div>
        {onCancel && <Button variant="ghost" size="md" fullWidth onClick={onCancel}>انصراف از پرداخت</Button>}
      </div>
    </div>);

}

/* C10 — Processing */
export function PayProcessingScreen() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }} className="mb-7">
        <Loader2 size={64} className="text-amber" />
      </motion.div>
      <h1 className="text-2xl font-extrabold">در حال پردازش پرداخت</h1>
      <p className="mt-3 max-w-xs text-[15px] text-ink-2">لطفاً کارت خود را از دستگاه خارج نکنید</p>
    </div>);

}

/* C11 — Success */
export function PaySuccessScreen({ amount }: {amount: number;}) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 14 }}
      className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-success-soft">
        <CheckCircle2 size={64} className="text-success" strokeWidth={2.2} />
      </motion.div>
      <h1 className="text-2xl font-extrabold">پرداخت موفق بود</h1>
      <div className="mt-3 text-3xl font-black text-success ft-nums">{toman(amount)}</div>
      <p className="mt-3 text-[15px] text-ink-2">آماده‌سازی سفارش شما آغاز می‌شود…</p>
    </div>);

}

/* C12 — Failed variants */
const failMap: Record<PayFailReason, {icon: any;title: string;msg: string;}> = {
  wrongPin: { icon: KeyRound, title: 'رمز کارت اشتباه بود', msg: 'رمز واردشده صحیح نبود. لطفاً دوباره تلاش کنید.' },
  noCard: { icon: CreditCard, title: 'کارت وارد نشد', msg: 'کارتی روی دستگاه کارت‌خوان شناسایی نشد.' },
  pinTimeout: { icon: TimerOff, title: 'مهلت وارد کردن رمز به پایان رسید', msg: 'رمز کارت در زمان مجاز وارد نشد.' },
  cancelled: { icon: Ban, title: 'پرداخت لغو شد', msg: 'تراکنش روی کارت‌خوان لغو شد.' },
  rejected: { icon: XCircle, title: 'تراکنش تأیید نشد', msg: 'بانک این تراکنش را رد کرد. با کارت دیگری تلاش کنید.' },
  terminalError: { icon: WifiOff, title: 'خطای دستگاه کارت‌خوان', msg: 'ارتباط با کارت‌خوان برقرار نشد. لطفاً دوباره تلاش کنید.' }
};

export function PayFailedScreen({ reason, onRetry, onCancel }: {reason: PayFailReason;onRetry: () => void;onCancel: () => void;}) {
  const f = failMap[reason];
  return (
    <InfoState icon={f.icon} tone="error" title={f.title} message={f.msg}>
      <Button size="lg" fullWidth onClick={onRetry}>تلاش دوباره برای پرداخت</Button>
      <Button size="md" variant="secondary" fullWidth onClick={onCancel}>لغو سفارش</Button>
      <button className="w-full py-2 text-sm text-ink-3">تماس با اپراتور</button>
    </InfoState>);

}

/* C13 — Unknown payment status */
export function PayUnknownScreen({ reference, onReport }: {reference: string;onReport: () => void;}) {
  return (
    <InfoState
      icon={HelpCircle}
      tone="warn"
      animatedIcon
      title="در حال بررسی وضعیت پرداخت"
      message="پرداخت شما در حال بررسی است. لطفاً دوباره پرداخت نکنید؛ نتیجه به‌صورت خودکار به‌روزرسانی می‌شود."
      reference={reference}>
      
      <div className="flex items-center justify-center gap-2 rounded-xl bg-surface py-3 text-sm text-ink-2">
        <Loader2 size={16} className="animate-spin text-warn" /> بررسی خودکار در حال انجام…
      </div>
      <Button size="md" variant="secondary" fullWidth icon={ShieldAlert} onClick={onReport}>گزارش مشکل</Button>
    </InfoState>);

}