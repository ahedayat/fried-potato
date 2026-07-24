import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { BoxIcon } from "lucide-react";
interface Props {
  label: string;
  icon?: BoxIcon;
  onConfirm: () => void;
  duration?: number; // ms
  destructive?: boolean;
}

/** Level-3 safety confirmation: press and hold to trigger. */
export function HoldToConfirm({
  label,
  icon: Icon,
  onConfirm,
  duration = 1600,
  destructive = true
}: Props) {
  const [progress, setProgress] = useState(0);
  const raf = useRef<number | null>(null);
  const start = useRef(0);
  const begin = () => {
    start.current = performance.now();
    const loop = (t: number) => {
      const p = Math.min(1, (t - start.current) / duration);
      setProgress(p);
      if (p >= 1) {
        onConfirm();
        setProgress(0);
        return;
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
  };
  const end = () => {
    if (raf.current) cancelAnimationFrame(raf.current);
    setProgress(0);
  };
  return <button onPointerDown={begin} onPointerUp={end} onPointerLeave={end} className={`relative h-16 w-full overflow-hidden rounded-2xl border font-bold ${destructive ? 'border-error/40 text-error' : 'border-amber/40 text-amber'}`}>
      <motion.div className={`absolute inset-y-0 right-0 ${destructive ? 'bg-error-soft' : 'bg-amber-soft'}`} style={{
      width: `${progress * 100}%`
    }} />
      <span className="relative flex items-center justify-center gap-2">
        {Icon && <Icon size={20} />}
        {progress > 0 ? 'نگه دارید…' : label}
      </span>
    </button>;
}