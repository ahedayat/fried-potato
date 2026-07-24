





import React from 'react';
import { Package, Scale, Flame, CupSoda, MoveVertical, PackageOpen } from 'lucide-react';
import { ModuleStatus } from '../../lib/types';

const modules: {id: string;label: string;icon: any;status: ModuleStatus;}[] = [
{ id: 'storage', label: 'مخزن سیب‌زمینی', icon: Package, status: 'normal' },
{ id: 'loadcell', label: 'لودسل', icon: Scale, status: 'active' },
{ id: 'fryer', label: 'سرخ‌کن', icon: Flame, status: 'warning' },
{ id: 'dispenser', label: 'لیوان‌دهنده', icon: CupSoda, status: 'normal' },
{ id: 'arm', label: 'بازوی لیوان', icon: MoveVertical, status: 'normal' },
{ id: 'delivery', label: 'محفظه تحویل', icon: PackageOpen, status: 'unknown' }];


const styles: Record<ModuleStatus, {bg: string;ic: string;ring: string;label: string;}> = {
  normal: { bg: 'bg-surface-2', ic: 'text-ink-2', ring: 'border-line', label: 'عادی' },
  active: { bg: 'bg-amber-soft', ic: 'text-amber', ring: 'border-amber/40', label: 'فعال' },
  warning: { bg: 'bg-warn-soft', ic: 'text-warn', ring: 'border-warn/40', label: 'هشدار' },
  error: { bg: 'bg-error-soft', ic: 'text-error', ring: 'border-error/40', label: 'خطا' },
  unknown: { bg: 'bg-surface-2', ic: 'text-ink-3', ring: 'border-dashed border-line-strong', label: 'نامشخص' }
};

export function ProcessSchematic() {
  return (
    <div className="rounded-xl border border-line bg-surface p-3">
      <div className="mb-2.5 text-xs font-medium text-ink-3">نمای فرآیند دستگاه</div>
      <div className="grid grid-cols-3 gap-2">
        {modules.map((m) => {
          const s = styles[m.status];
          return (
            <div key={m.id} className={`flex flex-col items-center gap-1 rounded-lg border ${s.ring} ${s.bg} px-1 py-2.5 text-center`}>
              <m.icon size={20} className={s.ic} />
              <span className="text-[10px] leading-tight text-ink-2">{m.label}</span>
              <span className={`text-[9px] font-medium ${s.ic}`}>{s.label}</span>
            </div>);

        })}
      </div>
    </div>);

}