












import React, { useState } from 'react';
import { UserCheck, UserPlus, Gift, ShieldCheck, Check } from 'lucide-react';
import { Button } from '../../ui/Button';
import { Keypad } from '../../ui/Keypad';
import { toFa } from '../../../lib/format';

/* C14 — Club membership choice */
export function MembershipChoiceScreen({ onMember, onJoin, onSkip }: {onMember: () => void;onJoin: () => void;onSkip: () => void;}) {
  return (
    <div className="flex h-full flex-col px-6 pb-6">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-amber-soft"><Gift size={40} className="text-amber" /></div>
        <h1 className="text-2xl font-extrabold">عضو باشگاه مشتریان هستید؟</h1>
        <p className="mt-2 max-w-xs text-sm text-ink-2">آماده‌سازی سفارش شما آغاز شده و منتظر این مرحله نمی‌ماند.</p>
      </div>
      <div className="space-y-3">
        <Button size="lg" fullWidth icon={UserCheck} onClick={onMember}>بله، کد مشتری دارم</Button>
        <Button size="md" variant="secondary" fullWidth icon={UserPlus} onClick={onJoin}>خیر، عضو باشگاه می‌شوم</Button>
        <Button size="md" variant="ghost" fullWidth onClick={onSkip}>فعلاً رد شوید</Button>
      </div>
    </div>);

}

/* C15 — Existing member */
export function MemberIdScreen({ onVerify, onSkip }: {onVerify: () => void;onSkip: () => void;}) {
  const [id, setId] = useState('');
  return (
    <div className="flex h-full flex-col px-6 pb-6">
      <div className="pt-1 text-center"><h1 className="text-2xl font-extrabold">شناسایی عضو</h1><p className="mt-1 text-sm text-ink-2">کد مشتری خود را وارد کنید</p></div>
      <div className="mt-5 rounded-xl border border-amber bg-surface-2 px-4 py-4 text-center">
        <div className="text-xs text-ink-3">کد مشتری</div>
        <div className="mt-1 h-8 font-mono text-2xl tracking-[0.3em] text-ink ft-nums">{id ? toFa(id) : <span className="text-ink-3">— — — —</span>}</div>
      </div>
      <div className="mt-auto">
        <Keypad onKey={(d) => id.length < 8 && setId(id + d)} onBackspace={() => setId(id.slice(0, -1))} />
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Button size="md" icon={Check} onClick={onVerify} disabled={id.length < 4}>تأیید</Button>
          <Button size="md" variant="ghost" onClick={onSkip}>رد کردن</Button>
        </div>
      </div>
    </div>);

}

/* C16 — New member registration */
export function MemberRegisterScreen({ onContinue, onSkip }: {onContinue: () => void;onSkip: () => void;}) {
  const [f, setF] = useState({ first: '', last: '', phone: '' });
  const [consent, setConsent] = useState(false);
  return (
    <div className="flex h-full flex-col px-6 pb-6">
      <div className="pt-1 text-center"><h1 className="text-2xl font-extrabold">عضویت در باشگاه</h1><p className="mt-1 text-sm text-ink-2">مرحله ۱ از ۲</p></div>
      <div className="mt-5 space-y-3">
        <Input label="نام" value={f.first} onChange={(v) => setF({ ...f, first: v })} placeholder="مثلاً علی" />
        <Input label="نام خانوادگی" value={f.last} onChange={(v) => setF({ ...f, last: v })} placeholder="مثلاً رضایی" />
        <Input label="شماره موبایل" value={f.phone} onChange={(v) => setF({ ...f, phone: v })} placeholder="۰۹۱۲۳۴۵۶۷۸۹" ltr />
      </div>
      <button onClick={() => setConsent(!consent)} className="mt-4 flex items-start gap-3 rounded-xl bg-surface p-3.5 text-right">
        <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${consent ? 'border-amber bg-amber text-[#241a02]' : 'border-line-strong'}`}>{consent && <Check size={16} strokeWidth={3} />}</span>
        <span className="text-xs leading-relaxed text-ink-2">با عضویت، دریافت پیامک‌های اطلاع‌رسانی و شرایط باشگاه مشتریان را می‌پذیرم.</span>
      </button>
      <div className="mt-auto grid grid-cols-2 gap-3 pt-5">
        <Button size="md" icon={UserPlus} onClick={onContinue} disabled={!f.first || !f.phone || !consent}>ادامه</Button>
        <Button size="md" variant="ghost" onClick={onSkip}>رد کردن</Button>
      </div>
    </div>);

}

/* C17 — OTP */
export function OtpScreen({ onVerify, onSkip }: {onVerify: () => void;onSkip: () => void;}) {
  const [otp, setOtp] = useState('');
  const [count, setCount] = useState(58);
  React.useEffect(() => {const t = setInterval(() => setCount((c) => c > 0 ? c - 1 : 0), 1000);return () => clearInterval(t);}, []);
  const digits = otp.padEnd(6, ' ').split('');
  return (
    <div className="flex h-full flex-col px-6 pb-6">
      <div className="pt-1 text-center"><h1 className="text-2xl font-extrabold">کد تأیید</h1><p className="mt-1 text-sm text-ink-2">کد ۶ رقمی ارسال‌شده به <span className="ft-nums">۰۹۱۲۳۴۵۶۷۸۹</span></p></div>
      <div className="mt-5 flex justify-center gap-2" dir="ltr">
        {digits.map((d, i) =>
        <div key={i} className={`flex h-14 w-11 items-center justify-center rounded-xl border text-2xl font-bold ft-nums ${i === otp.length ? 'border-amber bg-surface-2' : 'border-line bg-surface'}`}>{d !== ' ' ? toFa(d) : ''}</div>
        )}
      </div>
      <div className="mt-3 text-center text-xs text-ink-3">{count > 0 ? <>ارسال مجدد تا <span className="ft-nums">{toFa(count)}</span> ثانیه</> : <button className="text-amber">ارسال مجدد کد</button>}</div>
      <div className="mt-auto">
        <Keypad onKey={(d) => otp.length < 6 && setOtp(otp + d)} onBackspace={() => setOtp(otp.slice(0, -1))} />
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Button size="md" icon={ShieldCheck} onClick={onVerify} disabled={otp.length < 6}>تأیید کد</Button>
          <Button size="md" variant="ghost" onClick={onSkip}>ادامه بدون عضویت</Button>
        </div>
      </div>
    </div>);

}

/* C18 — Membership success */
export function MembershipSuccessScreen({ onContinue }: {onContinue: () => void;}) {
  return (
    <div className="flex h-full flex-col items-center px-6 pb-6">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-success-soft"><UserCheck size={48} className="text-success" /></div>
        <h1 className="text-2xl font-extrabold">به باشگاه خوش آمدید!</h1>
        <p className="mt-2 text-sm text-ink-2">کد مشتری شما با پیامک نیز ارسال شد</p>
        <div className="mt-5 rounded-xl border border-line bg-surface px-6 py-3 text-center">
          <div className="text-xs text-ink-3">کد مشتری شما</div>
          <div className="font-mono text-2xl font-bold tracking-widest text-gold ft-nums">۱۰۲۴۸۷</div>
        </div>
      </div>
      <Button size="lg" fullWidth glow onClick={onContinue}>ادامه به آماده‌سازی</Button>
    </div>);

}

function Input({ label, value, onChange, placeholder, ltr }: {label: string;value: string;onChange: (v: string) => void;placeholder?: string;ltr?: boolean;}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs text-ink-3">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      dir={ltr ? 'ltr' : 'rtl'}
      className={`h-14 w-full rounded-xl border border-line bg-surface px-4 text-base text-ink outline-none placeholder:text-ink-3 focus:border-amber ${ltr ? 'text-left ft-nums' : ''}`} />
    </label>);

}