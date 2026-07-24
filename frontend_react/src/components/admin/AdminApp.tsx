



import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AdminFrame, AdminTab } from './AdminFrame';
import { StatusDashboard } from './screens/StatusDashboard';
import { InventoryScreen } from './screens/InventoryScreen';
import { OperationsScreen } from './screens/OperationsScreen';
import { ErrorsScreen } from './screens/ErrorsScreen';
import { MoreScreen } from './screens/MoreScreen';

interface Props {onExit: () => void;}

const titles: Record<AdminTab, string> = {
  status: 'داشبورد وضعیت',
  inventory: 'مدیریت موجودی',
  operations: 'مرکز عملیات',
  errors: 'خطاها و هشدارها',
  more: 'بیشتر'
};

export function AdminApp({ onExit }: Props) {
  const [tab, setTab] = useState<AdminTab>('status');

  return (
    <AdminFrame tab={tab} onTab={setTab} title={titles[tab]} onBack={tab === 'status' ? onExit : undefined}>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          {tab === 'status' && <StatusDashboard />}
          {tab === 'inventory' && <InventoryScreen />}
          {tab === 'operations' && <OperationsScreen />}
          {tab === 'errors' && <ErrorsScreen />}
          {tab === 'more' && <MoreScreen onLogout={onExit} />}
        </motion.div>
      </AnimatePresence>
    </AdminFrame>);

}