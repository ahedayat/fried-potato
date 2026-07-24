

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Flame, WifiOff, Package, CupSoda, XCircle, LifeBuoy, CheckCircle2, Power, RefreshCw } from
'lucide-react';
import { KioskFrame } from './KioskFrame';
import { InfoState } from './InfoState';
import { IdleScreen } from './screens/IdleScreen';
import { ConfirmScreen } from './screens/ConfirmScreen';
import { DiscountScreen } from './screens/DiscountScreen';
import {
  SendPosScreen, PayInstructionScreen, PayProcessingScreen, PaySuccessScreen, PayFailedScreen, PayUnknownScreen } from
'./screens/PaymentScreens';
import { PreparationScreen } from './screens/PreparationScreen';
import { OrderReadyScreen, PickupReminderScreen, ThankYouScreen } from './screens/ReadyScreens';
import {
  MembershipChoiceScreen, MemberIdScreen, MemberRegisterScreen, OtpScreen, MembershipSuccessScreen } from
'./screens/MembershipScreens';
import { ReportProblemScreen } from './screens/ReportScreen';
import { Button } from '../ui/Button';
import { KioskScreen, PayFailReason, PREP_STAGES } from '../../lib/types';
import { toman } from '../../lib/format';

const BASE_PRICE = 65000;
const REFERENCE = 'GF-۱۰۴۷۲۳';

interface Props {
  onAdminAccess: () => void;
}

export function KioskApp({ onAdminAccess }: Props) {
  const [screen, setScreen] = useState<KioskScreen>('idle');
  const [discount, setDiscount] = useState(0);
  const [failReason, setFailReason] = useState<PayFailReason>('wrongPin');
  const [prepIndex, setPrepIndex] = useState(0);
  const [prepProgress, setPrepProgress] = useState(0);
  const [remaining, setRemaining] = useState(170);
  const [muted, setMuted] = useState(true);
  const [survey, setSurvey] = useState(false);
  const [delayed, setDelayed] = useState(false);
  const [posSeconds, setPosSeconds] = useState(60);
  const [pickupSeconds, setPickupSeconds] = useState(45);
  const [thankSeconds, setThankSeconds] = useState(8);
  const timers = useRef<number[]>([]);

  const go = (s: KioskScreen) => setScreen(s);
  const later = (fn: () => void, ms: number) => {timers.current.push(window.setTimeout(fn, ms));};
  const clearTimers = () => {timers.current.forEach(clearTimeout);timers.current = [];};
  useEffect(() => () => clearTimers(), []);

  const final = BASE_PRICE - discount;

  const reset = () => {
    clearTimers();
    setDiscount(0);setPrepIndex(0);setPrepProgress(0);setRemaining(170);
    setDelayed(false);setSurvey(false);setPosSeconds(60);
    go('idle');
  };

  // ===== payment success -> membership -> preparation =====
  const startPreparation = () => {
    setScreen('preparation');
  };

  // preparation engine
  useEffect(() => {
    if (screen !== 'preparation') return;
    const totalStages = PREP_STAGES.length;
    const perStage = 3200;
    let stage = 0;
    setSurvey(false);
    later(() => setSurvey(true), 2500);
    const tick = window.setInterval(() => {
      stage += 1;
      if (stage >= totalStages - 1) {
        setPrepIndex(totalStages - 1);
        setPrepProgress(100);
        window.clearInterval(tick);
        later(() => go('ready'), 1500);
      } else {
        setPrepIndex(stage);
        setPrepProgress(Math.round(stage / (totalStages - 1) * 100));
      }
    }, perStage);
    const rem = window.setInterval(() => setRemaining((r) => r > 0 ? r - 2 : 0), 1000);
    timers.current.push(tick, rem);
    return () => {window.clearInterval(tick);window.clearInterval(rem);};
    // eslint-disable-next-line
  }, [screen]);

  // ready -> pickup reminder countdown
  useEffect(() => {
    if (screen !== 'ready') return;
    const t = window.setInterval(() => setPickupSeconds((s) => s > 0 ? s - 1 : 0), 1000);
    later(() => go('pickupReminder'), 6000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line
  }, [screen]);

  useEffect(() => {
    if (screen !== 'pickupReminder') return;
    later(() => go('thankYou'), 4000);
    // eslint-disable-next-line
  }, [screen]);

  useEffect(() => {
    if (screen !== 'thankYou') return;
    const t = window.setInterval(() => setThankSeconds((s) => s > 0 ? s - 1 : 0), 1000);
    later(() => reset(), 8000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line
  }, [screen]);

  // pos send -> instruction
  useEffect(() => {
    if (screen !== 'sendPos') return;
    later(() => go('payInstruction'), 2200);
    // eslint-disable-next-line
  }, [screen]);

  // instruction -> simulate physical card tap -> processing -> success -> membership (happy path)
  useEffect(() => {
    if (screen !== 'payInstruction') return;
    const t = window.setInterval(() => setPosSeconds((s) => s > 0 ? s - 1 : 0), 1000);
    later(() => go('payProcessing'), 4500);
    later(() => go('paySuccess'), 6700);
    later(() => go('membershipChoice'), 8700);
    return () => window.clearInterval(t);
    // eslint-disable-next-line
  }, [screen]);

  const availability = (): {tone: any;label: string;} | null => {
    switch (screen) {
      case 'idle':return { tone: 'success', label: 'آماده سرویس' };
      case 'heating':return { tone: 'warn', label: 'در حال گرم شدن' };
      case 'preparation':case 'prepDelayed':return { tone: 'active', label: 'در حال آماده‌سازی' };
      case 'unavailable':case 'potatoEmpty':case 'cupEmpty':case 'closed':return { tone: 'error', label: 'خارج از سرویس' };
      default:return null;
    }
  };

  const content = () => {
    switch (screen) {
      case 'idle':
        return <IdleScreen price={BASE_PRICE} onStart={() => go('confirm')} onDiscount={() => go('discount')} />;

      case 'heating':
        return <InfoState icon={Flame} tone="warn" animatedIcon title="در حال گرم شدن دستگاه"
        message="دستگاه در حال آماده‌سازی برای پخت تازه است. سرویس‌دهی تا لحظاتی دیگر آغاز می‌شود. دستگاه سالم است." />;

      case 'unavailable':
        return <InfoState icon={WifiOff} tone="warn" title="سرویس موقتاً در دسترس نیست"
        message="دستگاه به‌طور موقت خارج از سرویس است. لطفاً بعداً مراجعه کنید یا با اپراتور تماس بگیرید.">
          <Button variant="secondary" size="md" fullWidth icon={LifeBuoy} onClick={() => go('reportProblem')}>گزارش مشکل</Button>
        </InfoState>;

      case 'potatoEmpty':
        return <InfoState icon={Package} tone="warn" title="مخزن سیب‌زمینی خالی است"
        message="با عرض پوزش، در حال حاضر امکان سرویس‌دهی وجود ندارد. لطفاً بعداً مراجعه کنید.">
          <Button variant="secondary" size="md" fullWidth icon={LifeBuoy} onClick={() => go('reportProblem')}>گزارش مشکل</Button>
        </InfoState>;

      case 'cupEmpty':
        return <InfoState icon={CupSoda} tone="warn" title="مخزن لیوان خالی است"
        message="با عرض پوزش، در حال حاضر امکان سرویس‌دهی وجود ندارد. لطفاً بعداً مراجعه کنید.">
          <Button variant="secondary" size="md" fullWidth icon={LifeBuoy} onClick={() => go('reportProblem')}>گزارش مشکل</Button>
        </InfoState>;

      case 'confirm':
        return <ConfirmScreen basePrice={BASE_PRICE} discount={discount}
        onConfirm={() => go('sendPos')} onCancel={reset} onEditDiscount={() => go('discount')} />;

      case 'discount':
        return <DiscountScreen basePrice={BASE_PRICE} onApply={(d) => {setDiscount(d);go('confirm');}} onCancel={() => go('confirm')} />;

      case 'sendPos':
        return <SendPosScreen amount={final} />;

      case 'payInstruction':
        return <PayInstructionScreen amount={final} seconds={posSeconds} onCancel={reset} />;

      case 'payProcessing':
        return <PayProcessingScreen />;

      case 'paySuccess':
        return <PaySuccessScreen amount={final} />;

      case 'payFailed':
        return <PayFailedScreen reason={failReason} onRetry={() => go('payInstruction')} onCancel={reset} />;

      case 'payUnknown':
        return <PayUnknownScreen reference={REFERENCE} onReport={() => go('reportProblem')} />;

      case 'membershipChoice':
        return <MembershipChoiceScreen onMember={() => go('memberId')} onJoin={() => go('memberRegister')} onSkip={startPreparation} />;
      case 'memberId':
        return <MemberIdScreen onVerify={() => go('membershipSuccess')} onSkip={startPreparation} />;
      case 'memberRegister':
        return <MemberRegisterScreen onContinue={() => go('otp')} onSkip={startPreparation} />;
      case 'otp':
        return <OtpScreen onVerify={() => go('membershipSuccess')} onSkip={startPreparation} />;
      case 'membershipSuccess':
        return <MembershipSuccessScreen onContinue={startPreparation} />;

      case 'preparation':
        return <PreparationScreen stageIndex={prepIndex} progress={prepProgress} remaining={remaining}
        reference={REFERENCE} delayed={delayed} muted={muted} onToggleMute={() => setMuted(!muted)}
        showSurvey={survey} onDismissSurvey={() => setSurvey(false)} />;

      case 'ready':
        return <OrderReadyScreen seconds={pickupSeconds} />;
      case 'pickupReminder':
        return <PickupReminderScreen seconds={pickupSeconds} />;
      case 'thankYou':
        return <ThankYouScreen seconds={thankSeconds} />;

      case 'recovering':
        return <InfoState icon={RefreshCw} tone="warn" animatedIcon title="در حال ایمن‌سازی دستگاه"
        message="سیستم در حال بازگرداندن دستگاه به وضعیت ایمن است. لطفاً منتظر بمانید." reference={REFERENCE}>
          <Button variant="secondary" size="md" fullWidth onClick={() => go('orderFailed')}>مشاهده وضعیت سفارش</Button>
        </InfoState>;

      case 'orderFailed':
        return <InfoState icon={XCircle} tone="error" title="متأسفیم، سفارش تکمیل نشد"
        message="سفارش شما به دلیل یک وضعیت غیرمنتظره تکمیل نشد. وضعیت بازپرداخت در حال بررسی است و از طریق پشتیبانی پیگیری می‌شود." reference={REFERENCE}>
          <Button size="lg" fullWidth icon={LifeBuoy} onClick={() => go('reportProblem')}>گزارش مشکل</Button>
          <Button size="md" variant="secondary" fullWidth onClick={reset}>بازگشت به صفحه اصلی</Button>
        </InfoState>;

      case 'reportProblem':
        return <ReportProblemScreen reference={REFERENCE} onSubmit={() => go('reportSubmitted')} onCancel={() => go('idle')} />;

      case 'reportSubmitted':
        return <InfoState icon={CheckCircle2} tone="success" title="گزارش شما ثبت شد"
        message="پشتیبانی از طریق تماس تلفنی با شما در ارتباط خواهد بود." reference="TK-۸۸۱۲۰۴">
          <Button size="lg" fullWidth onClick={reset}>پایان</Button>
        </InfoState>;

      case 'offline':
        return <InfoState icon={WifiOff} tone="info" title="اتصال ابری در دسترس نیست"
        message="امکان ثبت سفارش همچنان وجود دارد. برخی امکانات مانند باشگاه مشتریان موقتاً غیرفعال است." />;

      case 'closed':
        return <InfoState icon={Power} tone="info" title="دستگاه در حال حاضر بسته است"
        message="ساعت کاری: ۱۰:۰۰ تا ۲۳:۰۰. لطفاً در ساعات کاری مراجعه کنید." />;

      default:
        return null;
    }
  };

  return (
    <div className="relative h-full w-full">
      <KioskFrame availability={availability()} onAdminAccess={onAdminAccess} showContact={screen !== 'idle'}>
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="flex min-h-0 flex-1 flex-col">
            
            {content()}
          </motion.div>
        </AnimatePresence>
      </KioskFrame>

      <FlowDebugBar screen={screen} setScreen={setScreen} setFailReason={setFailReason}
      onStartPrep={startPreparation} onProcessSuccess={() => {go('payProcessing');later(() => go('paySuccess'), 2200);later(() => go('membershipChoice'), 4200);}}
      onToggleDelay={() => setDelayed((d) => !d)} />
    </div>);

}

/* ---- Prototype flow controller (demonstrates all required flows) ---- */
function FlowDebugBar({ screen, setScreen, setFailReason, onStartPrep, onProcessSuccess, onToggleDelay }: any) {
  const [open, setOpen] = useState(false);
  const jump = (s: KioskScreen) => setScreen(s);
  const B = ({ children, onClick }: any) =>
  <button onClick={onClick} className="whitespace-nowrap rounded-lg bg-surface-2 px-2.5 py-1.5 text-[11px] text-ink-2 active:bg-surface-3">{children}</button>;

  return (
    <div className="absolute inset-x-0 bottom-0 z-50">
      <button onClick={() => setOpen(!open)} className="absolute -top-8 left-3 rounded-t-lg bg-surface-2/90 px-3 py-1 text-[10px] text-ink-3 backdrop-blur">
        {open ? 'بستن پیش‌نمایش جریان ▾' : 'کنترل جریان نمونه ▴'}
      </button>
      {open &&
      <div className="flex gap-1.5 overflow-x-auto border-t border-line bg-shell-2/95 p-2 ft-noscroll backdrop-blur">
          <B onClick={onProcessSuccess}>پرداخت موفق</B>
          <B onClick={() => {setFailReason('wrongPin');jump('payFailed');}}>رمز اشتباه</B>
          <B onClick={() => jump('payUnknown')}>پرداخت نامشخص</B>
          <B onClick={() => jump('membershipChoice')}>عضویت</B>
          <B onClick={onStartPrep}>آماده‌سازی</B>
          <B onClick={onToggleDelay}>تأخیر</B>
          <B onClick={() => jump('recovering')}>بازیابی خطا</B>
          <B onClick={() => jump('heating')}>گرم شدن</B>
          <B onClick={() => jump('potatoEmpty')}>سیب‌زمینی تمام</B>
          <B onClick={() => jump('cupEmpty')}>لیوان تمام</B>
          <B onClick={() => jump('offline')}>آفلاین</B>
          <B onClick={() => jump('closed')}>بسته</B>
        </div>
      }
    </div>);

}