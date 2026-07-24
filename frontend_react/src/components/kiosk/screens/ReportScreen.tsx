














import React, { useState } from 'react';
import { Send, ShieldCheck } from 'lucide-react';
import { Button } from '../../ui/Button';
import { toFa } from '../../../lib/format';

const CATEGORIES = [
'مشکل پرداخت', 'تحویل نشدن محصول', 'عدم دسترسی به لیوان', 'کیفیت محصول', 'مشکل تخفیف', 'موارد دیگر'];


/* C27 — Report problem */
export function ReportProblemScreen({ reference, onSubmit, onCancel }: {reference: string;onSubmit: () => void;onCancel: () => void;}) {
  const [cat, setCat] = useState<string | null>(null);
  const [phone, setPhone] = useState('');
  const [desc, setDesc] = useState('');
  return (
    <div className="flex h-full flex-col px-6 pb-6">
      <div className="pt-1 text-center"><h1 className="text-2xl font-extrabold">گزارش مشکل</h1><p className="mt-1 text-sm text-ink-2">تیم پشتیبانی در اسرع وقت پیگیری می‌کند</p></div>

      <div className="mt-4 flex-1 space-y-4 overflow-y-auto ft-noscroll">
        <div className="rounded-xl border border-line bg-surface p-3 text-sm">
          <div className="flex justify-between"><span className="text-ink-3">کد سفارش</span><span className="font-mono text-ink ft-nums">{reference}</span></div>
          <div className="mt-1 flex justify-between"><span className="text-ink-3">کارت</span><span className="font-mono text-ink ft-nums">•••• ۶۷۸۹</span></div>
        </div>

        <div>
          <div className="mb-2 text-xs text-ink-3">دسته‌بندی مشکل</div>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map((c) =>
            <button key={c} onClick={() => setCat(c)}
            className={`h-12 rounded-xl border px-3 text-sm font-medium transition-colors ${cat === c ? 'border-amber bg-amber-soft text-amber' : 'border-line bg-surface text-ink-2'}`}>{c}</button>
            )}
          </div>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-xs text-ink-3">شماره تماس</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} dir="ltr" placeholder="۰۹۱۲۳۴۵۶۷۸۹"
          className="h-14 w-full rounded-xl border border-line bg-surface px-4 py-3 text-left text-base text-ink outline-none focus:border-amber ft-nums" />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs text-ink-3">توضیح کوتاه (اختیاری)</span>
          <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={2}
          className="w-full resize-none rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-amber" />
        </label>

        <div className="flex items-center gap-2 rounded-xl bg-info-soft px-3 py-2.5 text-xs text-info">
          <ShieldCheck size={16} /> اطلاعات کارت شما هرگز به‌صورت کامل ذخیره نمی‌شود.
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <Button size="md" icon={Send} onClick={onSubmit} disabled={!cat || phone.length < 6}>ثبت گزارش</Button>
        <Button size="md" variant="secondary" onClick={onCancel}>انصراف</Button>
      </div>
    </div>);

}