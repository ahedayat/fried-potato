







import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '../../ui/Button';
import { Keypad } from '../../ui/Keypad';
import { toman, toFa } from '../../../lib/format';

interface Props {
  basePrice: number;
  onApply: (discount: number) => void;
  onCancel: () => void;
}

type Field = 'customer' | 'code';
type Validation = null | 'valid' | 'invalid' | 'expired' | 'used';

// demo valid codes
const CODES: Record<string, number> = { '12345': 15000, '55555': 25000 };

export function DiscountScreen({ basePrice, onApply, onCancel }: Props) {
  const [active, setActive] = useState<Field>('code');
  const [customer, setCustomer] = useState('');
  const [code, setCode] = useState('');
  const [state, setState] = useState<Validation>(null);
  const [discount, setDiscount] = useState(0);

  const setVal = (v: string) => active === 'customer' ? setCustomer(v) : setCode(v);
  const cur = active === 'customer' ? customer : code;

  const onKey = (d: string) => {if (cur.length < 10) {setVal(cur + d);setState(null);}};
  const onBack = () => {setVal(cur.slice(0, -1));setState(null);};

  const validate = () => {
    if (code === '99999') return setState('expired');
    if (code === '11111') return setState('used');
    if (CODES[code]) {setState('valid');setDiscount(CODES[code]);} else
    setState('invalid');
  };

  const msgMap: Record<string, {tone: 'error' | 'warn' | 'success';text: string;icon: any;}> = {
    invalid: { tone: 'error', text: 'کد تخفیف نامعتبر است', icon: AlertCircle },
    expired: { tone: 'warn', text: 'این کد منقضی شده است', icon: AlertCircle },
    used: { tone: 'warn', text: 'این کد قبلاً استفاده شده است', icon: AlertCircle },
    valid: { tone: 'success', text: `تخفیف ${toman(discount)} اعمال شد`, icon: CheckCircle2 }
  };

  return (
    <div className="flex h-full flex-col px-6 pb-6">
      <div className="pt-1 text-center">
        <h1 className="text-2xl font-extrabold">وارد کردن کد تخفیف</h1>
        <p className="mt-1 text-sm text-ink-2">در صورت نداشتن کد، این مرحله اختیاری است</p>
      </div>

      <div className="mt-4 space-y-2.5">
        <FieldBox label="کد مشتری (اختیاری)" value={customer} active={active === 'customer'} onFocus={() => setActive('customer')} />
        <FieldBox label="کد تخفیف" value={code} active={active === 'code'} onFocus={() => setActive('code')} />
      </div>

      <div className="min-h-[2.75rem] pt-3">
        <AnimatePresence mode="wait">
          {state &&
          <motion.div
            key={state}
            initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium ${
            msgMap[state].tone === 'success' ? 'bg-success-soft text-success' :
            msgMap[state].tone === 'warn' ? 'bg-warn-soft text-warn' : 'bg-error-soft text-error'}`}>
            
              {React.createElement(msgMap[state].icon, { size: 18 })}
              {msgMap[state].text}
            </motion.div>
          }
        </AnimatePresence>
      </div>

      {state === 'valid' &&
      <div className="mb-2 rounded-xl border border-line bg-surface p-3 text-sm">
          <div className="flex justify-between py-0.5"><span className="text-ink-3">مبلغ اصلی</span><span className="ft-nums">{toman(basePrice)}</span></div>
          <div className="flex justify-between py-0.5"><span className="text-ink-3">تخفیف</span><span className="text-success ft-nums">- {toman(discount)}</span></div>
          <div className="flex justify-between border-t border-line pt-1.5 font-bold"><span>مبلغ نهایی</span><span className="text-gold ft-nums">{toman(basePrice - discount)}</span></div>
        </div>
      }

      <div className="mt-auto">
        <Keypad onKey={onKey} onBackspace={onBack} />
        <div className="mt-3 grid grid-cols-2 gap-3">
          {state === 'valid' ?
          <Button size="md" fullWidth glow icon={Check} className="col-span-2" onClick={() => onApply(discount)}>ادامه با تخفیف</Button> :

          <>
              <Button size="md" fullWidth icon={Check} onClick={validate} disabled={code.length < 3}>اعمال کد</Button>
              <Button size="md" variant="secondary" icon={X} onClick={onCancel}>انصراف</Button>
            </>
          }
        </div>
      </div>
    </div>);

}

function FieldBox({ label, value, active, onFocus }: {label: string;value: string;active: boolean;onFocus: () => void;}) {
  return (
    <button onClick={onFocus} className={`w-full rounded-xl border px-4 py-3 text-right transition-colors ${active ? 'border-amber bg-surface-2' : 'border-line bg-surface'}`}>
      <div className="text-xs text-ink-3">{label}</div>
      <div className="mt-0.5 h-6 font-mono text-lg tracking-widest text-ink ft-nums">{value ? toFa(value) : <span className="text-ink-3">—</span>}</div>
    </button>);

}