
import React from 'react';
import { StatusTone } from '../../lib/types';

const tones: Record<StatusTone, {bg: string;text: string;dot: string;}> = {
  neutral: { bg: 'bg-surface-2', text: 'text-ink-2', dot: 'bg-ink-3' },
  success: { bg: 'bg-success-soft', text: 'text-success', dot: 'bg-success' },
  error: { bg: 'bg-error-soft', text: 'text-error', dot: 'bg-error' },
  warn: { bg: 'bg-warn-soft', text: 'text-warn', dot: 'bg-warn' },
  info: { bg: 'bg-info-soft', text: 'text-info', dot: 'bg-info' },
  active: { bg: 'bg-amber-soft', text: 'text-amber', dot: 'bg-amber' }
};

interface Props {
  tone?: StatusTone;
  children: React.ReactNode;
  pulse?: boolean;
  className?: string;
}

export function StatusBadge({ tone = 'neutral', children, pulse, className = '' }: Props) {
  const t = tones[tone];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${t.bg} ${t.text} ${className}`}>
      
      <span className={`h-2 w-2 rounded-full ${t.dot} ${pulse ? 'animate-pulse' : ''}`} />
      {children}
    </span>);

}