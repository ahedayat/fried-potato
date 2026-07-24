import React from "react";
import { StatusTone } from "../../lib/types";
import { BoxIcon } from "lucide-react";
interface Props {
  icon?: BoxIcon;
  label: string;
  value: string;
  unit?: string;
  tone?: StatusTone;
  sub?: string;
}
const toneText: Record<string, string> = {
  neutral: 'text-ink',
  success: 'text-success',
  error: 'text-error',
  warn: 'text-warn',
  info: 'text-info',
  active: 'text-amber'
};
export function MetricCard({
  icon: Icon,
  label,
  value,
  unit,
  tone = 'neutral',
  sub
}: Props) {
  return <div className="rounded-xl border border-line bg-surface p-3.5">
      <div className="flex items-center gap-2 text-ink-3">
        {Icon && <Icon size={15} />}
        <span className="text-xs">{label}</span>
      </div>
      <div className="mt-1.5 flex items-baseline gap-1">
        <span className={`text-2xl font-bold ft-nums ${toneText[tone]}`}>{value}</span>
        {unit && <span className="text-xs text-ink-3">{unit}</span>}
      </div>
      {sub && <div className="mt-0.5 text-[11px] text-ink-3">{sub}</div>}
    </div>;
}