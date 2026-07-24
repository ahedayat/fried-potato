













import React, { useState } from 'react';
import { AlertTriangle, AlertOctagon, Info, ChevronLeft, X, ShieldCheck, Wrench } from 'lucide-react';
import { Button } from '../../ui/Button';
import { toFa } from '../../../lib/format';

type Sev = 'critical' | 'warning' | 'info';
interface Err {
  code: string;title: string;time: string;sev: Sev;module: string;state: string;
  tech: string;friendly: string;action: string;
}

const ERRORS: Err[] = [
{ code: 'E-۲۰۴', title: 'دمای روغن پایین‌تر از حد پخت', time: '۱۴:۰۲ امروز', sev: 'warning', module: 'سرخ‌کن', state: 'فعال',
  tech: 'oil_temp=148C < cook_threshold=175C for 320s', friendly: 'روغن هنوز به دمای پخت نرسیده است.', action: 'صبر کنید تا گرم شود یا هیتر را بررسی کنید.' },
{ code: 'E-۱۱۷', title: 'عدم تشخیص لیوان در بازو', time: '۱۳:۴۸ امروز', sev: 'critical', module: 'بازوی لیوان', state: 'رفع‌نشده',
  tech: 'cup_sensor=NO_SIGNAL at arm_pos_2', friendly: 'دستگاه نتوانست لیوان را در بازو تشخیص دهد.', action: 'مسیر لیوان و سنسور فاصله را بررسی کنید.' },
{ code: 'E-۰۸۹', title: 'اختلاف جزئی در لودسل', time: 'دیروز ۱۹:۱۰', sev: 'info', module: 'لودسل', state: 'رفع‌شده',
  tech: 'loadcell_drift=+3g', friendly: 'اختلاف کوچکی در وزن‌سنجی ثبت شد.', action: 'در صورت تکرار کالیبراسیون انجام شود.' }];


const sevMap: Record<Sev, {icon: any;text: string;bg: string;label: string;}> = {
  critical: { icon: AlertOctagon, text: 'text-error', bg: 'bg-error-soft', label: 'بحرانی' },
  warning: { icon: AlertTriangle, text: 'text-warn', bg: 'bg-warn-soft', label: 'هشدار' },
  info: { icon: Info, text: 'text-info', bg: 'bg-info-soft', label: 'اطلاعاتی' }
};

export function ErrorsScreen() {
  const [detail, setDetail] = useState<Err | null>(null);
  const [filter, setFilter] = useState<Sev | 'all'>('all');
  const list = ERRORS.filter((e) => filter === 'all' || e.sev === filter);

  return (
    <div className="p-4">
      {/* summary */}
      <div className="mb-3 grid grid-cols-3 gap-2">
        <Stat label="فعال" value={toFa(2)} tone="text-warn" />
        <Stat label="بحرانی" value={toFa(1)} tone="text-error" />
        <Stat label="امروز" value={toFa(5)} tone="text-ink" />
      </div>

      {/* filters */}
      <div className="mb-3 flex gap-2 overflow-x-auto ft-noscroll">
        {(['all', 'critical', 'warning', 'info'] as const).map((f) =>
        <button key={f} onClick={() => setFilter(f)}
        className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${filter === f ? 'bg-amber text-[#241a02]' : 'bg-surface-2 text-ink-3'}`}>
            {f === 'all' ? 'همه' : sevMap[f].label}
          </button>
        )}
      </div>

      <div className="space-y-2.5">
        {list.map((e) => {
          const s = sevMap[e.sev];
          return (
            <button key={e.code} onClick={() => setDetail(e)} className="flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-3.5 text-right active:bg-surface-2">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${s.bg}`}><s.icon size={20} className={s.text} /></span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-ink-3 ft-nums">{e.code}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] ${s.text} ${s.bg}`}>{s.label}</span>
                </div>
                <div className="mt-0.5 truncate text-sm font-semibold">{e.title}</div>
                <div className="text-[11px] text-ink-3 ft-nums">{e.module} · {e.time} · {e.state}</div>
              </div>
              <ChevronLeft size={18} className="text-ink-3" />
            </button>);

        })}
      </div>

      {detail && <ErrorDetail err={detail} onClose={() => setDetail(null)} />}
    </div>);

}

function Stat({ label, value, tone }: {label: string;value: string;tone: string;}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-3 text-center">
      <div className={`text-xl font-bold ft-nums ${tone}`}>{value}</div>
      <div className="text-[11px] text-ink-3">{label}</div>
    </div>);

}

function ErrorDetail({ err, onClose }: {err: Err;onClose: () => void;}) {
  const s = sevMap[err.sev];
  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/60" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="max-h-[85%] w-full overflow-y-auto rounded-t-3xl border-t border-line bg-shell-2 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] ft-scroll">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-surface-3" />
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.bg}`}><s.icon size={22} className={s.text} /></span>
            <div>
              <div className="font-mono text-xs text-ink-3 ft-nums">{err.code}</div>
              <div className="font-bold">{err.title}</div>
            </div>
          </div>
          <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 text-ink-3"><X size={18} /></button>
        </div>

        <Section title="توضیح برای اپراتور">{err.friendly}</Section>
        <Section title="توضیح فنی"><span className="font-mono text-xs text-ink-2 ft-nums">{err.tech}</span></Section>
        <Section title="اقدام پیشنهادی">{err.action}</Section>

        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
          <KV label="ماژول" value={err.module} />
          <KV label="وضعیت" value={err.state} />
          <KV label="زمان" value={err.time} />
          <KV label="شدت" value={s.label} />
        </div>

        <div className="mt-4 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <Button size="md" variant="secondary" icon={ShieldCheck}>تأیید</Button>
            <Button size="md" icon={Wrench}>عیب‌یابی</Button>
          </div>
          <Button size="md" variant="ghost" fullWidth onClick={onClose}>بستن</Button>
        </div>
      </div>
    </div>);

}

function Section({ title, children }: {title: string;children: React.ReactNode;}) {
  return (
    <div className="mt-3 rounded-xl border border-line bg-surface p-3">
      <div className="mb-1 text-xs text-ink-3">{title}</div>
      <div className="text-sm text-ink-2">{children}</div>
    </div>);

}
function KV({ label, value }: {label: string;value: string;}) {
  return <div className="rounded-lg bg-surface px-3 py-2"><div className="text-[11px] text-ink-3">{label}</div><div className="text-sm font-medium">{value}</div></div>;
}