'use client';

import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Building2, User } from 'lucide-react';

const beneficiariesData = [
  { id: 1, name: 'Acme Corporation', type: 'business', account: 'USD Account', accountNumber: '****4532', status: 'verified', lastUsed: '2024-01-15' },
  { id: 2, name: 'Tech Solutions Ltd', type: 'business', account: 'EUR Account', accountNumber: '****7821', status: 'verified', lastUsed: '2024-01-14' },
  { id: 3, name: 'Global Partners Inc', type: 'business', account: 'Multi-currency', accountNumber: '****9104', status: 'verified', lastUsed: '2024-01-13' },
  { id: 4, name: 'John Smith', type: 'individual', account: 'BTC Wallet', accountNumber: 'bc1q...x7k2', status: 'verified', lastUsed: '2024-01-12' },
  { id: 5, name: 'Sarah Johnson', type: 'individual', account: 'USD Account', accountNumber: '****2847', status: 'pending', lastUsed: '2024-01-10' },
];

export default function Beneficiaries() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredBeneficiaries = beneficiariesData.filter((beneficiary) =>
    beneficiary.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full">
      <header className="h-16 border-b border-border flex items-center px-8 justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">Beneficiaries</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-foreground text-background px-4 py-2 text-sm font-medium hover:bg-opacity-90 transition-colors flex items-center gap-2"
        >
          <Plus size={16} />
          Add Beneficiary
        </button>
      </header>

      <div className="p-8">
        <div className="mb-8">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search beneficiaries..."
              className="w-full border border-border pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
            />
          </div>
        </div>

        <div className="border border-border">
          <div className="border-b border-border p-6">
            <h3 className="text-lg font-semibold">
              All Beneficiaries ({filteredBeneficiaries.length})
            </h3>
          </div>

          <div className="divide-y divide-border">
            {filteredBeneficiaries.map((beneficiary) => (
              <div key={beneficiary.id} className="p-6 flex items-center justify-between hover:bg-muted transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 border border-border flex items-center justify-center bg-muted">
                    {beneficiary.type === 'business' ? (
                      <Building2 size={20} />
                    ) : (
                      <User size={20} />
                    )}
                  </div>

                  <div>
                    <div className="font-medium">{beneficiary.name}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {beneficiary.account} • {beneficiary.accountNumber}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className={`px-3 py-1 text-xs font-medium border inline-block ${
                      beneficiary.status === 'verified'
                        ? 'border-green-600 text-green-600 bg-green-50'
                        : 'border-yellow-600 text-yellow-600 bg-yellow-50'
                    }`}>
                      {beneficiary.status.charAt(0).toUpperCase() + beneficiary.status.slice(1)}
                    </div>
                    <div className="text-xs text-muted-foreground mt-2">
                      Last used: {new Date(beneficiary.lastUsed).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="border border-border p-2 hover:bg-muted transition-colors">
                      <Edit size={16} />
                    </button>
                    <button className="border border-red-600 text-red-600 p-2 hover:bg-red-50 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white border border-border w-full max-w-2xl">
              <div className="border-b border-border p-6">
                <h3 className="text-lg font-semibold">Add New Beneficiary</h3>
              </div>

              <div className="p-6">
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-3">Beneficiary Type</label>
                  <div className="grid grid-cols-2 gap-0">
                    <button className="border border-border px-4 py-3 text-sm font-medium bg-foreground text-background">
                      Business
                    </button>
                    <button className="border border-border px-4 py-3 text-sm font-medium -ml-px hover:bg-muted transition-colors">
                      Individual
                    </button>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium mb-3">Name</label>
                  <input
                    type="text"
                    placeholder="Enter beneficiary name"
                    className="w-full border border-border px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium mb-3">Account Type</label>
                  <select className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground">
                    <option>Bank Account (Fiat)</option>
                    <option>Crypto Wallet</option>
                    <option>Multi-currency Account</option>
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium mb-3">Account Number / Wallet Address</label>
                  <input
                    type="text"
                    placeholder="Enter account details"
                    className="w-full border border-border px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground font-mono"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium mb-3">Currency</label>
                  <select className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground">
                    <option>USD</option>
                    <option>EUR</option>
                    <option>GBP</option>
                    <option>BTC</option>
                    <option>ETH</option>
                  </select>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 border border-border px-6 py-3 text-sm font-medium hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button className="flex-1 bg-foreground text-background px-6 py-3 text-sm font-medium hover:bg-opacity-90 transition-colors">
                    Add Beneficiary
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
