import React from "react";
import { motion } from "framer-motion";
import { BoxIcon } from "lucide-react";
type Variant = 'primary' | 'secondary' | 'destructive' | 'ghost';
type Size = 'lg' | 'md' | 'sm';
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: BoxIcon;
  iconRight?: BoxIcon;
  fullWidth?: boolean;
  glow?: boolean;
}
const variants: Record<Variant, string> = {
  primary: 'bg-amber text-[#241a02] font-bold shadow-[0_10px_30px_-8px_rgba(255,149,0,0.6)] active:bg-amber-2',
  secondary: 'bg-surface-2 text-ink border border-line-strong active:bg-surface-3',
  destructive: 'bg-error text-white font-bold active:brightness-90',
  ghost: 'bg-transparent text-ink-2 active:bg-surface-2'
};
const sizes: Record<Size, string> = {
  lg: 'h-[64px] text-lg rounded-2xl px-6 gap-3',
  md: 'h-[56px] text-base rounded-xl px-5 gap-2.5',
  sm: 'h-[48px] text-sm rounded-xl px-4 gap-2'
};
export function Button({
  variant = 'primary',
  size = 'lg',
  icon: Icon,
  iconRight: IconRight,
  fullWidth,
  glow,
  className = '',
  children,
  disabled,
  ...props
}: ButtonProps) {
  return <motion.button whileTap={disabled ? undefined : {
    scale: 0.97
  }} transition={{
    duration: 0.12
  }} disabled={disabled} className={`relative inline-flex items-center justify-center font-medium leading-none transition-colors
        ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''}
        ${glow && !disabled ? 'ft-glow-amber' : ''}
        disabled:opacity-40 disabled:pointer-events-none ${className}`} {...props as any}>
      {Icon && <Icon size={size === 'lg' ? 24 : 20} strokeWidth={2.4} />}
      {children}
      {IconRight && <IconRight size={size === 'lg' ? 24 : 20} strokeWidth={2.4} />}
    </motion.button>;
}