








import React from 'react';
import { Thermometer, Snowflake, Package, CupSoda, ShoppingBag, Clock, AlertTriangle, CreditCard } from 'lucide-react';
import { MetricCard } from '../../ui/MetricCard';
import { ProcessSchematic } from '../ProcessSchematic';
import { toman, faNum, toFa } from '../../../lib/format';

export function StatusDashboard() {
  return (
    <div className="space-y-3 p-4">
      {/* active warning banner */}
      <div className="flex items-center gap-2 rounded-xl border border-warn/30 bg-warn-soft px-3 py-2.5 text-sm text-warn">
        <AlertTriangle size={18} />
        <span className="flex-1 font-medium">دمای روغن پایین‌تر از حد پخت است</span>
        <span className="text-xs">۱ هشدار فعال</span>
      </div>

      {/* headline metrics */}
      <div className="grid grid-cols-2 gap-2.5">
        <MetricCard icon={ShoppingBag} label="فروش امروز" value={toman(1_240_000).replace(' تومان', '')} unit="تومان" tone="active" />
        <MetricCard icon={CupSoda} label="لیوان امروز" value={toFa(19)} unit="عدد" />
        <MetricCard icon={Thermometer} label="دمای روغن" value={toFa(148)} unit="°C" tone="warn" sub="حد پخت: ۱۷۵°" />
        <MetricCard icon={Snowflake} label="دمای یخچال" value={toFa(4)} unit="°C" tone="success" />
      </div>

      <ProcessSchematic />

      {/* availability */}
      <div className="grid grid-cols-2 gap-2.5">
        <MetricCard icon={Package} label="سیب‌زمینی" value={toFa(6.2)} unit="کیلوگرم" tone="success" />
        <MetricCard icon={CupSoda} label="لیوان" value={toFa(84)} unit="عدد" tone="success" />
      </div>

      {/* machine info list */}
      <div className="rounded-xl border border-line bg-surface divide-y divide-line text-sm">
        <Info label="وضعیت دستگاه" value="آماده سرویس" tone="text-success" />
        <Info label="آخرین اتصال" value={`${toFa('۲')} دقیقه پیش`} />
        <Info label="زمان از آخرین سفارش" value={`${toFa('۸')} دقیقه`} />
        <Info label="شناسه کارت‌خوان فعلی" value="POS-۴۴۸۱۰۲" />
        <Info label="مجموع لیوان عمر دستگاه" value={`${faNum(48210)} عدد`} />
      </div>
    </div>);

}

function Info({ label, value, tone }: {label: string;value: string;tone?: string;}) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5">
      <span className="text-ink-3">{label}</span>
      <span className={`font-medium ft-nums ${tone ?? 'text-ink'}`}>{value}</span>
    </div>);

}