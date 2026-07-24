




import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { toFa } from '../../lib/format';

interface Props {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}

export function Stepper({ label, value, unit, min, max, step = 1, onChange }: Props) {
  const dec = () => onChange(Math.max(min, +(value - step).toFixed(2)));
  const inc = () => onChange(Math.min(max, +(value + step).toFixed(2)));
  return (
    <div className="rounded-2xl border border-line bg-surface p-3.5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-[11px] text-ink-3 ft-nums">محدوده مجاز: {toFa(min)}–{toFa(max)} {unit}</span>
      </div>
      <div className="mt-3 flex items-center gap-3" dir="ltr">
        <button onClick={dec} disabled={value <= min} className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-2 text-ink disabled:opacity-30 active:bg-surface-3"><Minus size={20} /></button>
        <div className="flex-1 rounded-xl bg-surface-2 py-2.5 text-center">
          <span className="text-2xl font-bold ft-nums">{toFa(value)}</span>
          <span className="mr-1 text-xs text-ink-3">{unit}</span>
        </div>
        <button onClick={inc} disabled={value >= max} className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-2 text-ink disabled:opacity-30 active:bg-surface-3"><Plus size={20} /></button>
      </div>
    </div>);

}