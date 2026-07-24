











import React, { useState } from 'react';
import {
  Power, RefreshCw, Scale, FlaskConical, PackageMinus, Trash2, Sparkles, Droplets,
  AlertTriangle, X, Square, Loader2, Check } from
'lucide-react';
import { Button } from '../../ui/Button';
import { HoldToConfirm } from '../../ui/HoldToConfirm';

type Risk = 'common' | 'impactful' | 'dangerous';
interface Op {id: string;label: string;icon: any;risk: Risk;desc: string;}

const OPS: Op[] = [
{ id: 'power', label: 'روشن / خاموش دستگاه', icon: Power, risk: 'impactful', desc: 'کنترل روشن و خاموش دستگاه و یخچال' },
{ id: 'reset', label: 'ری‌ست دستگاه', icon: RefreshCw, risk: 'impactful', desc: 'بازنشانی وضعیت کنترل‌کننده' },
{ id: 'calib', label: 'کالیبراسیون لودسل', icon: Scale, risk: 'common', desc: 'تنظیم دقیق سنسور وزن' },
{ id: 'warm', label: 'تست فرآیند گرم', icon: FlaskConical, risk: 'dangerous', desc: 'پخت واقعی سیب‌زمینی جهت تست' },
{ id: 'discharge', label: 'تخلیه وعده', icon: PackageMinus, risk: 'impactful', desc: 'تخلیه از لودسل یا سبد سرخ‌کن' },
{ id: 'empty', label: 'تخلیه مخزن سیب‌زمینی', icon: Trash2, risk: 'dangerous', desc: 'تخلیه کامل مخزن' },
{ id: 'clean', label: 'حالت نظافت', icon: Sparkles, risk: 'dangerous', desc: 'کنترل دستی قطعات — نیاز به حالت نگهداری' },
{ id: 'oil', label: 'تعویض روغن', icon: Droplets, risk: 'dangerous', desc: 'خالی کردن و تعویض روغن سرخ‌کن' }];


const riskLabel: Record<Risk, {label: string;text: string;border: string;}> = {
  common: { label: 'کم‌خطر', text: 'text-success', border: 'border-line' },
  impactful: { label: 'تأثیرگذار', text: 'text-warn', border: 'border-warn/25' },
  dangerous: { label: 'پرخطر', text: 'text-error', border: 'border-error/25' }
};

export function OperationsScreen() {
  const [active, setActive] = useState<Op | null>(null);

  const groups: {title: string;risk: Risk;}[] = [
  { title: 'عملیات رایج', risk: 'common' },
  { title: 'عملیات تأثیرگذار', risk: 'impactful' },
  { title: 'عملیات پرخطر', risk: 'dangerous' }];


  return (
    <div className="space-y-4 p-4">
      {groups.map((g) =>
      <div key={g.risk}>
          <div className={`mb-2 flex items-center gap-2 text-xs font-semibold ${riskLabel[g.risk].text}`}>
            {g.risk === 'dangerous' && <AlertTriangle size={14} />} {g.title}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {OPS.filter((o) => o.risk === g.risk).map((o) =>
          <button key={o.id} onClick={() => setActive(o)}
          className={`flex flex-col items-start gap-2 rounded-2xl border ${riskLabel[o.risk].border} bg-surface p-3.5 text-right active:bg-surface-2`}>
                <o.icon size={22} className={riskLabel[o.risk].text} />
                <span className="text-sm font-semibold leading-tight">{o.label}</span>
                <span className="text-[11px] leading-snug text-ink-3">{o.desc}</span>
              </button>
          )}
          </div>
        </div>
      )}

      {active && <OperationSheet op={active} onClose={() => setActive(null)} />}
    </div>);

}

/* Confirmation sheet demonstrating command lifecycle + safety levels */
function OperationSheet({ op, onClose }: {op: Op;onClose: () => void;}) {
  const [phase, setPhase] = useState<'confirm' | 'running' | 'done'>('confirm');
  const [elapsed, setElapsed] = useState(0);

  React.useEffect(() => {
    if (phase !== 'running') return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    const done = setTimeout(() => setPhase('done'), 5000);
    return () => {clearInterval(t);clearTimeout(done);};
  }, [phase]);

  const risk = riskLabel[op.risk];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[600px] rounded-t-3xl border-t border-line bg-shell-2 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-surface-3" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2`}><op.icon size={22} className={risk.text} /></span>
            <div><div className="font-bold">{op.label}</div><div className={`text-[11px] ${risk.text}`}>{risk.label}</div></div>
          </div>
          <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 text-ink-3"><X size={18} /></button>
        </div>

        {phase === 'confirm' &&
        <>
            <div className="mt-4 rounded-xl border border-line bg-surface p-3 text-sm text-ink-2">
              <div className="mb-1.5 font-medium text-ink">پیامدها و پیش‌شرط‌ها</div>
              <ul className="list-disc space-y-1 pr-4 text-[13px]">
                <li>{op.desc}</li>
                <li>وضعیت فعلی دستگاه: آماده سرویس</li>
                {op.risk === 'dangerous' && <li className="text-error">هیچ سفارش فعالی نباید در حال انجام باشد</li>}
              </ul>
            </div>
            <div className="mt-4">
              {op.risk === 'dangerous' ?
            <HoldToConfirm label="برای اجرا نگه دارید" icon={op.icon} onConfirm={() => setPhase('running')} /> :

            <Button size="lg" fullWidth variant={op.risk === 'impactful' ? 'destructive' : 'primary'} onClick={() => setPhase('running')}>
                  تأیید و اجرا
                </Button>
            }
              <Button size="md" variant="ghost" fullWidth className="mt-2" onClick={onClose}>انصراف</Button>
            </div>
          </>
        }

        {phase === 'running' &&
        <div className="mt-5 text-center">
            <Loader2 size={40} className="mx-auto animate-spin text-amber" />
            <div className="mt-3 font-semibold">در حال اجرای فرمان…</div>
            <div className="mt-1 text-xs text-ink-3">دستور ارسال شد · تأییدشده توسط دستگاه · در حال اجرا</div>
            <div className="mt-1 text-xs text-ink-3 ft-nums">زمان سپری‌شده: {elapsed} ثانیه</div>
            <button className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-2xl border border-error/40 font-bold text-error" onClick={onClose}>
              <Square size={18} fill="currentColor" /> توقف اضطراری
            </button>
          </div>
        }

        {phase === 'done' &&
        <div className="mt-5 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-soft"><Check size={34} className="text-success" /></div>
            <div className="mt-3 font-semibold text-success">عملیات با موفقیت انجام شد</div>
            <Button size="lg" fullWidth className="mt-4" onClick={onClose}>بستن</Button>
          </div>
        }
      </div>
    </div>);

}