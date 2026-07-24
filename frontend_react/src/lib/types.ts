
// Shared domain + UI types for the vending machine kiosk

export type StatusTone = 'neutral' | 'success' | 'error' | 'warn' | 'info' | 'active';

// Machine module status (used in process schematic + diagnostics)
export type ModuleStatus = 'normal' | 'active' | 'warning' | 'error' | 'unknown';

// Admin command lifecycle
export type CommandState =
'ready' |
'disabled' |
'awaiting' |
'submitting' |
'sent' |
'acknowledged' |
'inProgress' |
'completed' |
'failed' |
'timeout' |
'connectionLost' |
'unknown' |
'cancelRequested' |
'aborted';

// ===== Customer kiosk flow =====
export type KioskScreen =
'idle' |
'heating' |
'unavailable' |
'potatoEmpty' |
'cupEmpty' |
'confirm' |
'discount' |
'sendPos' |
'payInstruction' |
'payProcessing' |
'paySuccess' |
'payFailed' |
'payUnknown' |
'membershipChoice' |
'memberId' |
'memberRegister' |
'otp' |
'membershipSuccess' |
'preparation' |
'prepDelayed' |
'ready' |
'pickupReminder' |
'thankYou' |
'recovering' |
'orderFailed' |
'reportProblem' |
'reportSubmitted' |
'offline' |
'closed';

export type PayFailReason =
'wrongPin' |
'noCard' |
'pinTimeout' |
'cancelled' |
'rejected' |
'terminalError';

export interface PrepStage {
  id: string;
  label: string;
  icon: string; // lucide name
}

export const PREP_STAGES: PrepStage[] = [
{ id: 'measure', label: 'اندازه‌گیری سیب‌زمینی', icon: 'Scale' },
{ id: 'cup', label: 'آماده‌سازی لیوان', icon: 'CupSoda' },
{ id: 'heat', label: 'گرم کردن سرخ‌کن', icon: 'Flame' },
{ id: 'cook', label: 'در حال پخت', icon: 'Timer' },
{ id: 'drain', label: 'حذف روغن اضافی', icon: 'Droplets' },
{ id: 'fill', label: 'پر کردن لیوان', icon: 'CupSoda' },
{ id: 'deliver', label: 'انتقال به محفظه تحویل', icon: 'MoveDown' },
{ id: 'done', label: 'آماده تحویل', icon: 'CheckCheck' }];


export interface MachineModule {
  id: string;
  label: string;
  status: ModuleStatus;
}