



import React from 'react';
import { Activity, Boxes, Wrench, AlertTriangle, MoreHorizontal, ChevronRight, Circle } from 'lucide-react';
import { faTime } from '../../lib/format';

export type AdminTab = 'status' | 'inventory' | 'operations' | 'errors' | 'more';

const NAV: {id: AdminTab;label: string;icon: any;}[] = [
{ id: 'status', label: 'وضعیت', icon: Activity },
{ id: 'inventory', label: 'موجودی', icon: Boxes },
{ id: 'operations', label: 'عملیات', icon: Wrench },
{ id: 'errors', label: 'خطاها', icon: AlertTriangle },
{ id: 'more', label: 'بیشتر', icon: MoreHorizontal }];


interface Props {
  tab: AdminTab;
  onTab: (t: AdminTab) => void;
  title: string;
  online?: boolean;
  role?: string;
  onBack?: () => void;
  children: React.ReactNode;
}

export function AdminFrame({ tab, onTab, title, online = true, role = 'اپراتور', onBack, children }: Props) {
  return (
    <div className="flex h-full w-full flex-col bg-shell text-ink">
      {/* persistent header */}
      <header className="shrink-0 border-b border-line bg-shell-2 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {onBack && <button onClick={onBack} className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 text-ink-2"><ChevronRight size={20} /></button>}
            <div>
              <div className="text-[15px] font-bold leading-tight">{title}</div>
              <div className="flex items-center gap-2 text-[11px] text-ink-3">
                <span>دستگاه GF-۰۲ · پلاک ۱۲-۳۴۵</span>
              </div>
            </div>
          </div>
          <div className="text-left text-[11px]">
            <div className={`flex items-center justify-end gap-1 font-medium ${online ? 'text-success' : 'text-error'}`}>
              <Circle size={7} fill="currentColor" /> {online ? 'آنلاین' : 'آفلاین'}
            </div>
            <div className="text-ink-3 ft-nums">{faTime()} · {role}</div>
          </div>
        </div>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto ft-scroll">{children}</main>

      {/* bottom nav */}
      <nav className="shrink-0 border-t border-line bg-shell-2 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2">
        <div className="grid grid-cols-5">
          {NAV.map((n) => {
            const on = n.id === tab;
            return (
              <button key={n.id} onClick={() => onTab(n.id)} className="flex flex-col items-center gap-1 py-1">
                <n.icon size={22} className={on ? 'text-amber' : 'text-ink-3'} strokeWidth={on ? 2.4 : 2} />
                <span className={`text-[11px] ${on ? 'font-semibold text-amber' : 'text-ink-3'}`}>{n.label}</span>
              </button>);

          })}
        </div>
      </nav>
    </div>);

}