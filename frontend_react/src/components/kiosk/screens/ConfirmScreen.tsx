





import React from 'react';
import { Check, X, Ticket } from 'lucide-react';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';
import { toman } from '../../../lib/format';

const READY = "/336c4b1d-b83a-437f-8e0d-89a8a08bb31f.jpg";

interface Props {
  basePrice: number;
  discount: number;
  onConfirm: () => void;
  onCancel: () => void;
  onEditDiscount: () => void;
}

export function ConfirmScreen({ basePrice, discount, onConfirm, onCancel, onEditDiscount }: Props) {
  const final = basePrice - discount;
  return (
    <div className="flex h-full flex-col px-6 pb-6">
      <div className="pb-1 pt-1 text-center">
        <h1 className="text-2xl font-extrabold">تأیید سفارش</h1>
        <p className="mt-1 text-sm text-ink-2">جزئیات سفارش خود را بررسی کنید</p>
      </div>

      <Card className="mt-4 flex items-center gap-4 p-4">
        <img src={READY} alt="" className="h-20 w-20 rounded-xl object-cover" />
        <div className="flex-1">
          <div className="text-lg font-bold">سیب‌زمینی سرخ‌کرده</div>
          <div className="text-sm text-ink-3">اندازه استاندارد · ۱۵۰ گرم</div>
        </div>
      </Card>

      <Card className="mt-3 divide-y divide-line p-1">
        <Row label="قیمت پایه" value={toman(basePrice)} />
        {discount > 0 &&
        <Row label="تخفیف اعمال‌شده" value={`- ${toman(discount)}`} tone="success" />
        }
      </Card>

      {/* Dominant final price */}
      <div className="mt-4 rounded-2xl border border-amber/30 bg-amber-soft p-5 text-center">
        <div className="text-sm font-medium text-amber">مبلغ قابل پرداخت</div>
        <div className="mt-1 text-[40px] font-black leading-none text-gold ft-nums">{toman(final)}</div>
      </div>

      <div className="mt-auto space-y-3 pt-5">
        <Button size="lg" fullWidth glow icon={Check} onClick={onConfirm}>
          تأیید و پرداخت
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <Button size="md" variant="ghost" icon={Ticket} onClick={onEditDiscount}>
            کد تخفیف
          </Button>
          <Button size="md" variant="secondary" icon={X} onClick={onCancel}>
            انصراف
          </Button>
        </div>
      </div>
    </div>);

}

function Row({ label, value, tone }: {label: string;value: string;tone?: 'success';}) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <span className="text-sm text-ink-2">{label}</span>
      <span className={`text-base font-semibold ft-nums ${tone === 'success' ? 'text-success' : 'text-ink'}`}>{value}</span>
    </div>);

}