









import React, { useState } from 'react';
import { Package, CupSoda, Droplets, Filter, Plus, Check } from 'lucide-react';
import { ProgressBar } from '../../ui/ProgressBar';
import { Button } from '../../ui/Button';
import { toFa } from '../../../lib/format';

interface Item {
  id: string;label: string;icon: any;value: string;unit: string;pct: number;
  tone: 'success' | 'warn' | 'error';status: string;updated: string;
}

const ITEMS: Item[] = [
{ id: 'potato', label: 'موجودی سیب‌زمینی', icon: Package, value: '۶٫۲', unit: 'کیلوگرم', pct: 62, tone: 'success', status: 'کافی', updated: '۲ دقیقه پیش' },
{ id: 'cup', label: 'موجودی لیوان', icon: CupSoda, value: '۸۴', unit: 'عدد', pct: 42, tone: 'warn', status: 'رو به اتمام', updated: '۲ دقیقه پیش' },
{ id: 'oil', label: 'عمر روغن', icon: Droplets, value: '۱۸', unit: 'درصد باقی‌مانده', pct: 18, tone: 'error', status: 'نیاز به تعویض', updated: '۱ ساعت پیش' },
{ id: 'filter', label: 'عمر فیلتر چربی', icon: Filter, value: '۵۵', unit: 'درصد باقی‌مانده', pct: 55, tone: 'success', status: 'مناسب', updated: 'دیروز' }];


const toneMap = {
  success: { text: 'text-success', bar: 'success' as const },
  warn: { text: 'text-warn', bar: 'warn' as const },
  error: { text: 'text-error', bar: 'warn' as const }
};

export function InventoryScreen() {
  const [added, setAdded] = useState<string | null>(null);
  return (
    <div className="space-y-3 p-4">
      {ITEMS.map((it) => {
        const t = toneMap[it.tone];
        return (
          <div key={it.id} className="rounded-2xl border border-line bg-surface p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2"><it.icon size={20} className="text-ink-2" /></span>
                <div>
                  <div className="text-sm font-semibold">{it.label}</div>
                  <div className="text-[11px] text-ink-3">به‌روزرسانی: {it.updated}</div>
                </div>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${t.text} bg-surface-2`}>{it.status}</span>
            </div>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className={`text-2xl font-bold ft-nums ${t.text}`}>{it.value}</span>
              <span className="text-xs text-ink-3">{it.unit}</span>
            </div>
            <ProgressBar className="mt-2" value={it.pct} tone={t.bar} />
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="secondary" icon={added === it.id ? Check : Plus}
              onClick={() => {setAdded(it.id);setTimeout(() => setAdded(null), 1200);}}>
                {added === it.id ? 'ثبت شد' : it.id === 'oil' || it.id === 'filter' ? 'ثبت تعویض' : 'افزودن موجودی'}
              </Button>
              <Button size="sm" variant="ghost">تاریخچه</Button>
            </div>
          </div>);

      })}
    </div>);

}