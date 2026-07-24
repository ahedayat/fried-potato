















import React, { useState } from 'react';
import {
  Sliders, Stethoscope, Cog, MonitorPlay, LogOut, ChevronLeft, Check, X,
  CheckCircle2, XCircle, Loader2, CircleDot, CreditCard, History } from
'lucide-react';
import { Button } from '../../ui/Button';
import { Stepper } from '../../ui/Stepper';
import { toFa } from '../../../lib/format';

interface Props {onLogout: () => void;}

type Page = 'home' | 'settings' | 'diagnostics' | 'moduleTest' | 'pos' | 'media' | 'activity';

export function MoreScreen({ onLogout }: Props) {
  const [page, setPage] = useState<Page>('home');

  if (page === 'settings') return <Sub title="تنظیمات اپراتور" onBack={() => setPage('home')}><SettingsPanel /></Sub>;
  if (page === 'diagnostics') return <Sub title="عیب‌یابی" onBack={() => setPage('home')}><Diagnostics onModule={() => setPage('moduleTest')} /></Sub>;
  if (page === 'moduleTest') return <Sub title="تست ماژول‌ها" onBack={() => setPage('diagnostics')}><ModuleTest /></Sub>;
  if (page === 'pos') return <Sub title="وضعیت کارت‌خوان" onBack={() => setPage('home')}><PosStatus /></Sub>;
  if (page === 'media') return <Sub title="وضعیت رسانه" onBack={() => setPage('home')}><MediaStatus /></Sub>;
  if (page === 'activity') return <Sub title="تاریخچه فعالیت" onBack={() => setPage('home')}><ActivityLog /></Sub>;

  const items: {id: Page;label: string;icon: any;sub: string;}[] = [
  { id: 'settings', label: 'تنظیمات اپراتور', icon: Sliders, sub: 'وزن وعده، قیمت، زمان پخت' },
  { id: 'diagnostics', label: 'عیب‌یابی', icon: Stethoscope, sub: 'تست کامل و تست ماژولی' },
  { id: 'pos', label: 'وضعیت کارت‌خوان', icon: CreditCard, sub: 'شناسه ترمینال و تست اتصال' },
  { id: 'media', label: 'وضعیت رسانه', icon: MonitorPlay, sub: 'بسته تبلیغاتی و همگام‌سازی' },
  { id: 'activity', label: 'تاریخچه فعالیت', icon: History, sub: 'گزارش اقدامات محلی' }];

  return (
    <div className="space-y-2.5 p-4">
      {items.map((i) =>
      <button key={i.id} onClick={() => setPage(i.id)} className="flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-4 text-right active:bg-surface-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2"><i.icon size={22} className="text-amber" /></span>
          <div className="flex-1"><div className="text-sm font-semibold">{i.label}</div><div className="text-[11px] text-ink-3">{i.sub}</div></div>
          <ChevronLeft size={18} className="text-ink-3" />
        </button>
      )}
      <div className="rounded-2xl border border-line bg-surface p-4">
        <div className="mb-1 text-xs text-ink-3">کاربر فعلی</div>
        <div className="mb-3 text-sm font-semibold">اپراتور — سطح دسترسی: عادی</div>
        <Button variant="destructive" size="md" fullWidth icon={LogOut} onClick={onLogout}>خروج و بازگشت به کیوسک</Button>
      </div>
    </div>);

}

function Sub({ title, onBack, children }: {title: string;onBack: () => void;children: React.ReactNode;}) {
  return (
    <div>
      <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-line bg-shell px-4 py-3">
        <button onClick={onBack} className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 text-ink-2"><ChevronLeft size={20} className="rotate-180" /></button>
        <span className="font-semibold">{title}</span>
      </div>
      {children}
    </div>);

}

function SettingsPanel() {
  const [weight, setWeight] = useState(150);
  const [price, setPrice] = useState(65);
  const [cook, setCook] = useState(180);
  const [drain, setDrain] = useState(12);
  const [dirty, setDirty] = useState(false);
  const wrap = (fn: (v: number) => void) => (v: number) => {fn(v);setDirty(true);};
  return (
    <div className="space-y-3 p-4">
      <Stepper label="وزن وعده" value={weight} unit="گرم" min={100} max={250} step={5} onChange={wrap(setWeight)} />
      <Stepper label="قیمت" value={price} unit="هزار تومان" min={30} max={150} step={5} onChange={wrap(setPrice)} />
      <Stepper label="مدت پخت" value={cook} unit="ثانیه" min={120} max={300} step={5} onChange={wrap(setCook)} />
      <Stepper label="مدت روغن‌گیری" value={drain} unit="ثانیه" min={5} max={30} onChange={wrap(setDrain)} />
      {dirty &&
      <div className="sticky bottom-2 flex items-center gap-2 rounded-xl border border-amber/30 bg-amber-soft p-3">
          <span className="flex-1 text-xs text-amber">تغییرات ذخیره‌نشده دارید</span>
          <Button size="sm" icon={Check} onClick={() => setDirty(false)}>ذخیره</Button>
        </div>
      }
    </div>);

}

function Diagnostics({ onModule }: {onModule: () => void;}) {
  return (
    <div className="space-y-3 p-4">
      <div className="rounded-2xl border border-line bg-surface p-4 text-sm">
        <div className="flex justify-between py-1"><span className="text-ink-3">آخرین نتیجه</span><span className="text-success">موفق</span></div>
        <div className="flex justify-between py-1"><span className="text-ink-3">حالت نگهداری</span><span className="text-ink">غیرفعال</span></div>
        <div className="flex justify-between py-1"><span className="text-ink-3">هشدارهای فعال</span><span className="text-warn ft-nums">۱</span></div>
      </div>
      <button className="w-full rounded-2xl border border-line bg-surface p-4 text-right active:bg-surface-2">
        <div className="text-sm font-semibold">تست کامل فرآیند سرد</div>
        <div className="text-[11px] text-ink-3">اجرای کامل بدون گرمایش و پخت واقعی</div>
      </button>
      <button onClick={onModule} className="w-full rounded-2xl border border-line bg-surface p-4 text-right active:bg-surface-2">
        <div className="text-sm font-semibold">تست ماژول به ماژول</div>
        <div className="text-[11px] text-ink-3">بررسی جداگانه هر بخش دستگاه</div>
      </button>
    </div>);

}

function ModuleTest() {
  const steps = ['موتور مخزن', 'اندازه‌گیری لودسل', 'درب لودسل', 'فن پرده هوا', 'بازوی لیوان', 'لیوان‌دهنده', 'محفظه تحویل', 'LED و بازر'];
  const [state, setState] = useState<Record<number, 'idle' | 'run' | 'pass' | 'fail'>>({});
  const run = (i: number) => {
    setState((s) => ({ ...s, [i]: 'run' }));
    setTimeout(() => setState((s) => ({ ...s, [i]: i === 4 ? 'fail' : 'pass' })), 1400);
  };
  const ic = { idle: CircleDot, run: Loader2, pass: CheckCircle2, fail: XCircle };
  const col = { idle: 'text-ink-3', run: 'text-amber animate-spin', pass: 'text-success', fail: 'text-error' };
  return (
    <div className="space-y-2 p-4">
      {steps.map((s, i) => {
        const st = state[i] ?? 'idle';
        const Icon = ic[st];
        return (
          <div key={i} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3">
            <Icon size={20} className={col[st]} />
            <span className="flex-1 text-sm font-medium">{s}</span>
            <Button size="sm" variant="secondary" onClick={() => run(i)}>اجرا</Button>
          </div>);

      })}
    </div>);

}

function PosStatus() {
  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center gap-2 rounded-xl border border-warn/30 bg-warn-soft p-3 text-sm text-warn"><CreditCard size={18} /> شناسه ترمینال نسبت به قبل تغییر کرده است</div>
      <div className="rounded-2xl border border-line bg-surface divide-y divide-line text-sm">
        <Row label="شناسه فعلی" value="POS-۴۴۸۱۰۲" />
        <Row label="شناسه قبلی" value="POS-۴۴۸۰۹۹" />
        <Row label="آخرین ارتباط موفق" value="۳ دقیقه پیش" />
        <Row label="وضعیت" value="متصل" tone="text-success" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button size="md" variant="secondary">تست اتصال</Button>
        <Button size="md" variant="secondary">ارسال مبلغ آزمایشی</Button>
      </div>
    </div>);

}

function MediaStatus() {
  return (
    <div className="space-y-3 p-4">
      <div className="rounded-2xl border border-line bg-surface divide-y divide-line text-sm">
        <Row label="بسته رسانه فعال" value="کمپین تابستان ۱۴۰۳" />
        <Row label="وضعیت دانلود" value="کامل" tone="text-success" />
        <Row label="فضای در دسترس" value="۴٫۲ گیگابایت" />
        <Row label="آخرین همگام‌سازی" value="۱ ساعت پیش" />
        <Row label="دانلودهای ناموفق" value="۰" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button size="md" variant="secondary">پیش‌نمایش</Button>
        <Button size="md" variant="ghost">نسخه قبلی</Button>
      </div>
    </div>);

}

function ActivityLog() {
  const rows = [
  { a: 'افزودن موجودی لیوان (+۱۰۰)', u: 'اپراتور', t: '۱۳:۵۵', r: 'موفق' },
  { a: 'تست ماژول بازوی لیوان', u: 'تکنسین', t: '۱۳:۴۰', r: 'ناموفق' },
  { a: 'ذخیره تنظیمات اپراتور', u: 'اپراتور', t: '۱۲:۱۰', r: 'موفق' },
  { a: 'ورود به سیستم', u: 'اپراتور', t: '۱۲:۰۵', r: 'موفق' }];

  return (
    <div className="space-y-2 p-4">
      {rows.map((r, i) =>
      <div key={i} className="rounded-xl border border-line bg-surface p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">{r.a}</span>
            <span className={`text-xs ${r.r === 'موفق' ? 'text-success' : 'text-error'}`}>{r.r}</span>
          </div>
          <div className="mt-0.5 text-[11px] text-ink-3 ft-nums">{r.u} · {r.t} · محلی</div>
        </div>
      )}
    </div>);

}

function Row({ label, value, tone }: {label: string;value: string;tone?: string;}) {
  return <div className="flex items-center justify-between px-4 py-2.5"><span className="text-ink-3">{label}</span><span className={`font-medium ft-nums ${tone ?? 'text-ink'}`}>{value}</span></div>;
}