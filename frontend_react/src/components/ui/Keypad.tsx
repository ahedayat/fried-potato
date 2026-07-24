


import React from 'react';
import { motion } from 'framer-motion';
import { Delete } from 'lucide-react';
import { toFa } from '../../lib/format';

interface Props {
  onKey: (digit: string) => void;
  onBackspace: () => void;
  variant?: 'numeric' | 'pin';
  extraKey?: {label: string;value: string;};
}

export function Keypad({ onKey, onBackspace, extraKey }: Props) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
  return (
    <div className="grid grid-cols-3 gap-3" dir="ltr">
      {keys.map((k) =>
      <Key key={k} onClick={() => onKey(k)}>{toFa(k)}</Key>
      )}
      {extraKey ?
      <Key onClick={() => onKey(extraKey.value)}>{extraKey.label}</Key> :

      <div />
      }
      <Key onClick={() => onKey('0')}>{toFa('0')}</Key>
      <Key onClick={onBackspace} aria-label="حذف">
        <Delete size={26} />
      </Key>
    </div>);

}

function Key({ children, onClick, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <motion.button
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      className="flex h-16 items-center justify-center rounded-xl bg-surface-2 text-2xl font-semibold text-ink border border-line active:bg-surface-3 ft-nums"
      {...props as any}>
      
      {children}
    </motion.button>);

}