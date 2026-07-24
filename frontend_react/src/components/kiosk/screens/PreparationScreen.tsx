








import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Check, Loader2, QrCode, X, Volume2, VolumeX } from 'lucide-react';
import { ProgressBar } from '../../ui/ProgressBar';
import { PREP_STAGES, PrepStage } from '../../../lib/types';
import { toman, faCountdown, toFa } from '../../../lib/format';

const COOKING = "/91c1a407-830f-4746-b6be-13112fdae5ad.jpg";

interface Props {
  stageIndex: number; // current active stage
  progress: number; // 0..100
  remaining: number; // seconds
  reference: string;
  delayed?: boolean;
  muted: boolean;
  onToggleMute: () => void;
  showSurvey: boolean;
  onDismissSurvey: () => void;
}

export function PreparationScreen({
  stageIndex, progress, remaining, reference, delayed, muted, onToggleMute, showSurvey, onDismissSurvey
}: Props) {
  const active = PREP_STAGES[stageIndex];
  return (
    <div className="flex h-full flex-col px-6 pb-6">
      {/* Media */}
      <div className="relative mt-1 h-40 shrink-0 overflow-hidden rounded-2xl border border-line">
        <img src={COOKING} alt="در حال پخت سیب‌زمینی" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-shell/90 to-transparent" />
        <button onClick={onToggleMute} className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-shell/70 text-ink backdrop-blur">
          {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
        <div className="absolute bottom-3 right-4">
          <div className="text-xs text-ink-2">در حال آماده‌سازی سفارش شما</div>
          <div className="text-lg font-extrabold text-gold">{active?.label}</div>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-4">
        <div className="mb-2 flex items-end justify-between">
          <span className="text-sm text-ink-2">پیشرفت کلی</span>
          <span className="text-sm text-ink-2">
            زمان باقی‌مانده: <span className={`font-mono ft-nums ${delayed ? 'text-warn' : 'text-ink'}`}>{faCountdown(remaining)}</span>
          </span>
        </div>
        <ProgressBar value={progress} tone={delayed ? 'warn' : 'amber'} />
        {delayed && <div className="mt-2 text-center text-xs font-medium text-warn">زمان تخمینی به‌روزرسانی شد — سفارش شما همچنان در حال انجام است</div>}
      </div>

      {/* Milestone list */}
      <div className="mt-4 flex-1 space-y-1.5 overflow-y-auto ft-noscroll">
        {PREP_STAGES.map((s, i) =>
        <StageRow key={s.id} stage={s} state={i < stageIndex ? 'done' : i === stageIndex ? 'active' : 'upcoming'} delayed={!!delayed && i === stageIndex} />
        )}
      </div>

      {/* footer: reference + survey */}
      {showSurvey ?
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      className="mt-3 flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white"><QrCode size={40} className="text-shell" /></div>
          <div className="flex-1">
            <div className="text-sm font-bold">نظرتان برای ما مهم است</div>
            <div className="text-xs text-ink-3">اسکن کنید و در نظرسنجی شرکت کنید</div>
          </div>
          <button onClick={onDismissSurvey} className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-2 text-ink-3"><X size={16} /></button>
        </motion.div> :

      <div className="mt-3 flex items-center justify-between rounded-xl bg-surface px-4 py-2.5 text-xs text-ink-3">
          <span>کد سفارش: <span className="font-mono text-ink-2 ft-nums">{reference}</span></span>
          <span className="ft-nums">پشتیبانی ۰۹۱۲۳۴۵۶۷۸۹</span>
        </div>
      }
    </div>);

}

function StageRow({ stage, state, delayed }: {stage: PrepStage;state: 'done' | 'active' | 'upcoming';delayed: boolean;}) {
  const Icon = (Icons as any)[stage.icon] ?? Icons.Circle;
  return (
    <div className={`flex items-center gap-3 rounded-xl px-3 py-2 transition-colors ${state === 'active' ? 'bg-amber-soft' : ''}`}>
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full
        ${state === 'done' ? 'bg-success text-white' : state === 'active' ? 'bg-amber text-[#241a02]' : 'bg-surface-2 text-ink-3'}`}>
        {state === 'done' ? <Check size={17} strokeWidth={3} /> : state === 'active' ? delayed ? <Loader2 size={16} className="animate-spin" /> : <Icon size={16} /> : <Icon size={16} />}
      </span>
      <span className={`text-sm font-medium ${state === 'upcoming' ? 'text-ink-3' : 'text-ink'}`}>{stage.label}</span>
      {state === 'active' && <span className="mr-auto text-xs font-semibold text-amber">در حال انجام</span>}
      {state === 'done' && <span className="mr-auto text-xs text-success">انجام شد</span>}
    </div>);

}