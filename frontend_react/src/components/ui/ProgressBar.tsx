

import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  value: number; // 0..100
  tone?: 'amber' | 'success' | 'warn' | 'info';
  className?: string;
}

const toneClass = {
  amber: 'bg-amber',
  success: 'bg-success',
  warn: 'bg-warn',
  info: 'bg-info'
};

export function ProgressBar({ value, tone = 'amber', className = '' }: Props) {
  return (
    <div className={`h-3 w-full overflow-hidden rounded-full bg-surface-2 ${className}`}>
      <motion.div
        className={`h-full rounded-full ${toneClass[tone]}`}
        initial={false}
        animate={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        transition={{ type: 'spring', stiffness: 90, damping: 20 }} />
      
    </div>);

}