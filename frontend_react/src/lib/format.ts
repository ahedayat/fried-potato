// Persian numeral + currency formatting utilities

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toFa(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);
}

/** Format a number with thousands separators, Persian digits. */
export function faNum(n: number): string {
  return toFa(Math.round(n).toLocaleString('en-US'));
}

/** Toman currency, e.g. ۴۵٬۰۰۰ تومان */
export function toman(n: number): string {
  return `${faNum(n)} تومان`;
}

/** Clock HH:MM in Persian digits */
export function faTime(d: Date = new Date()): string {
  const h = String(d.getHours()).padStart(2, '0');
  const m = String(d.getMinutes()).padStart(2, '0');
  return toFa(`${h}:${m}`);
}

/** mm:ss countdown from seconds */
export function faCountdown(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return toFa(`${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`);
}

export function faDateTime(d: Date): string {
  // Simplified Persian-style date label
  const date = new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(d);
  return `${date} — ${faTime(d)}`;
}