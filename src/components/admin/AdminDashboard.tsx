import { useState } from 'react';
import AdminLayout, { type AdminTab } from './AdminLayout';
import Dashboard from './Dashboard';
import AppsManager from './AppsManager';
import CustomersManager from './CustomersManager';
import SubscriptionsManager from './SubscriptionsManager';
import GalleryManager from './GalleryManager';

interface Props {
  onSignOut: () => void;
}

export default function AdminDashboard({ onSignOut }: Props) {
  const [tab, setTab] = useState<AdminTab>('dashboard');

  return (
    <AdminLayout current={tab} onTabChange={setTab} onSignOut={onSignOut}>
      {tab === 'dashboard' && <Dashboard />}
      {tab === 'apps' && <AppsManager />}
      {tab === 'customers' && <CustomersManager />}
      {tab === 'subscriptions' && <SubscriptionsManager />}
      {tab === 'gallery' && <GalleryManager />}
    </AdminLayout>
  );
}
