'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Dashboard from '@/components/Dashboard';
import Transfers from '@/components/Transfers';
import Activity from '@/components/Activity';
import Beneficiaries from '@/components/Beneficiaries';
import Wallets from '@/components/Wallets';
import KYC from '@/components/KYC';
import Settings from '@/components/Settings';

export default function Home() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'transfers':
        return <Transfers />;
      case 'activity':
        return <Activity />;
      case 'beneficiaries':
        return <Beneficiaries />;
      case 'wallets':
        return <Wallets />;
      case 'kyc':
        return <KYC />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 overflow-y-auto">
        {renderPage()}
      </main>
    </div>
  );
}
