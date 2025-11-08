'use client';

import { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, RefreshCw, Download, Filter } from 'lucide-react';

const allTransactions = [
  { id: 1, date: '2024-01-15', type: 'sent', description: 'Transfer to Acme Corp', amount: -5000, currency: 'USD', status: 'completed', category: 'business' },
  { id: 2, date: '2024-01-15', type: 'received', description: 'Payment from Tech Solutions', amount: 12500, currency: 'USD', status: 'completed', category: 'business' },
  { id: 3, date: '2024-01-14', type: 'conversion', description: 'BTC to USD', amount: 8420, currency: 'USD', status: 'completed', category: 'crypto' },
  { id: 4, date: '2024-01-14', type: 'sent', description: 'Transfer to Global Partners', amount: -3200, currency: 'EUR', status: 'completed', category: 'business' },
  { id: 5, date: '2024-01-13', type: 'received', description: 'Payment from Client XYZ', amount: 7800, currency: 'USD', status: 'completed', category: 'business' },
  { id: 6, date: '2024-01-13', type: 'sent', description: 'ETH Transfer', amount: -2.5, currency: 'ETH', status: 'processing', category: 'crypto' },
  { id: 7, date: '2024-01-12', type: 'conversion', description: 'USD to BTC', amount: -5000, currency: 'USD', status: 'completed', category: 'crypto' },
  { id: 8, date: '2024-01-12', type: 'received', description: 'Refund from Vendor', amount: 450, currency: 'USD', status: 'completed', category: 'business' },
  { id: 9, date: '2024-01-11', type: 'sent', description: 'Wire Transfer', amount: -15000, currency: 'USD', status: 'completed', category: 'business' },
  { id: 10, date: '2024-01-11', type: 'received', description: 'USDT Deposit', amount: 10000, currency: 'USDT', status: 'completed', category: 'crypto' },
];

export default function Activity() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredTransactions = allTransactions.filter((transaction) => {
    if (statusFilter !== 'all' && transaction.status !== statusFilter) return false;
    if (typeFilter !== 'all' && transaction.type !== typeFilter) return false;
    if (categoryFilter !== 'all' && transaction.category !== categoryFilter) return false;
    return true;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'received':
        return <ArrowDownRight size={18} className="text-green-600" />;
      case 'sent':
        return <ArrowUpRight size={18} className="text-foreground" />;
      case 'conversion':
        return <RefreshCw size={18} className="text-foreground" />;
      default:
        return null;
    }
  };

  return (
    <div className="h-full">
      <header className="h-16 border-b border-border flex items-center px-8 justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">Activity</h2>
        <button className="border border-border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors flex items-center gap-2">
          <Download size={16} />
          Export CSV
        </button>
      </header>

      <div className="p-8">
        <div className="border border-border mb-8">
          <div className="border-b border-border p-6 flex items-center gap-2">
            <Filter size={18} />
            <h3 className="text-lg font-semibold">Filters</h3>
          </div>

          <div className="p-6 grid grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium mb-3">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
              >
                <option value="all">All Statuses</option>
                <option value="completed">Completed</option>
                <option value="processing">Processing</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">Transaction Type</label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
              >
                <option value="all">All Types</option>
                <option value="sent">Sent</option>
                <option value="received">Received</option>
                <option value="conversion">Conversion</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
              >
                <option value="all">All Categories</option>
                <option value="business">Business</option>
                <option value="crypto">Crypto</option>
                <option value="personal">Personal</option>
              </select>
            </div>
          </div>
        </div>

        <div className="border border-border">
          <div className="border-b border-border p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                Transactions ({filteredTransactions.length})
              </h3>
              <div className="text-sm text-muted-foreground">
                Showing {filteredTransactions.length} of {allTransactions.length} transactions
              </div>
            </div>
          </div>

          <div className="divide-y divide-border">
            {filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="p-6 flex items-center justify-between hover:bg-muted transition-colors">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`w-10 h-10 border border-border flex items-center justify-center ${
                    transaction.type === 'received' ? 'bg-green-50' : 'bg-muted'
                  }`}>
                    {getTypeIcon(transaction.type)}
                  </div>

                  <div className="flex-1">
                    <div className="font-medium">{transaction.description}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {new Date(transaction.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })} • {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-right min-w-[120px]">
                    <div className={`font-semibold font-mono ${
                      transaction.amount > 0 ? 'text-green-600' : 'text-foreground'
                    }`}>
                      {transaction.amount > 0 ? '+' : ''}
                      {transaction.currency === 'ETH' || transaction.currency === 'BTC'
                        ? transaction.amount.toFixed(4)
                        : transaction.amount.toLocaleString('en-US', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                    </div>
                    <div className="text-sm text-muted-foreground">{transaction.currency}</div>
                  </div>

                  <div className={`px-3 py-1 text-xs font-medium border min-w-[100px] text-center ${
                    transaction.status === 'completed'
                      ? 'border-green-600 text-green-600 bg-green-50'
                      : transaction.status === 'processing'
                      ? 'border-blue-600 text-blue-600 bg-blue-50'
                      : 'border-border text-muted-foreground bg-muted'
                  }`}>
                    {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border p-6 flex items-center justify-between bg-muted">
            <div className="text-sm text-muted-foreground">
              Page 1 of 1
            </div>
            <div className="flex gap-2">
              <button className="border border-border px-4 py-2 text-sm font-medium bg-white hover:bg-muted transition-colors" disabled>
                Previous
              </button>
              <button className="border border-border px-4 py-2 text-sm font-medium bg-white hover:bg-muted transition-colors" disabled>
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
