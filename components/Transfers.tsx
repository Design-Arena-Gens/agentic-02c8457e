'use client';

import { useState } from 'react';
import { ArrowRight, Send } from 'lucide-react';

type TransferType = 'fiat-fiat' | 'crypto-crypto' | 'fiat-crypto' | 'crypto-fiat';

export default function Transfers() {
  const [transferType, setTransferType] = useState<TransferType>('fiat-fiat');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');

  const transferTypes = [
    { id: 'fiat-fiat', label: 'Fiat → Fiat' },
    { id: 'crypto-crypto', label: 'Crypto → Crypto' },
    { id: 'fiat-crypto', label: 'Fiat → Crypto' },
    { id: 'crypto-fiat', label: 'Crypto → Fiat' },
  ];

  const fiatCurrencies = ['USD', 'EUR', 'GBP', 'JPY', 'CAD'];
  const cryptoCurrencies = ['BTC', 'ETH', 'USDT', 'USDC', 'SOL'];

  const getSourceCurrencies = () => {
    if (transferType === 'fiat-fiat' || transferType === 'fiat-crypto') return fiatCurrencies;
    return cryptoCurrencies;
  };

  const getDestinationCurrencies = () => {
    if (transferType === 'fiat-fiat' || transferType === 'crypto-fiat') return fiatCurrencies;
    return cryptoCurrencies;
  };

  return (
    <div className="h-full">
      <header className="h-16 border-b border-border flex items-center px-8">
        <h2 className="text-2xl font-semibold tracking-tight">Transfers</h2>
      </header>

      <div className="p-8">
        <div className="max-w-3xl">
          <div className="border border-border mb-8">
            <div className="border-b border-border p-6">
              <h3 className="text-lg font-semibold">Transfer Type</h3>
            </div>

            <div className="p-6 grid grid-cols-4 gap-0">
              {transferTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setTransferType(type.id as TransferType)}
                  className={`px-4 py-3 text-sm font-medium border transition-colors -ml-px -mt-px ${
                    transferType === type.id
                      ? 'bg-foreground text-background border-foreground z-10'
                      : 'bg-white text-foreground border-border hover:bg-muted'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-border">
            <div className="border-b border-border p-6">
              <h3 className="text-lg font-semibold">Transfer Details</h3>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-0 mb-6">
                <div className="border border-border p-4 -ml-px -mt-px">
                  <label className="block text-sm font-medium mb-3">From</label>
                  <select
                    value={fromCurrency}
                    onChange={(e) => setFromCurrency(e.target.value)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
                  >
                    {getSourceCurrencies().map((currency) => (
                      <option key={currency} value={currency}>
                        {currency}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="border border-border p-4 -ml-px -mt-px">
                  <label className="block text-sm font-medium mb-3">To</label>
                  <select
                    value={toCurrency}
                    onChange={(e) => setToCurrency(e.target.value)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
                  >
                    {getDestinationCurrencies().map((currency) => (
                      <option key={currency} value={currency}>
                        {currency}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Amount</label>
                <div className="flex items-center border border-border">
                  <span className="px-4 py-2 bg-muted text-muted-foreground text-sm font-mono border-r border-border">
                    {fromCurrency}
                  </span>
                  <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="flex-1 px-4 py-2 text-sm focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Recipient</label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Select beneficiary or enter address"
                  className="w-full border border-border px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
                />
              </div>

              <div className="border border-border p-4 mb-6 bg-muted">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Exchange Rate</span>
                  <span className="text-sm font-mono">1 {fromCurrency} = 0.92 {toCurrency}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Network Fee</span>
                  <span className="text-sm font-mono">$2.50</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <span className="text-sm font-medium">You will receive</span>
                  <span className="text-lg font-semibold font-mono">
                    {amount ? (parseFloat(amount) * 0.92 - 2.5).toFixed(2) : '0.00'} {toCurrency}
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 border border-border px-6 py-3 text-sm font-medium hover:bg-muted transition-colors">
                  Save as Draft
                </button>
                <button className="flex-1 bg-foreground text-background px-6 py-3 text-sm font-medium hover:bg-opacity-90 transition-colors flex items-center justify-center gap-2">
                  <Send size={16} />
                  Send Transfer
                </button>
              </div>
            </div>
          </div>

          <div className="border border-border mt-8">
            <div className="border-b border-border p-6">
              <h3 className="text-lg font-semibold">Recent Beneficiaries</h3>
            </div>

            <div className="divide-y divide-border">
              {['Acme Corporation', 'Tech Solutions Ltd', 'Global Partners Inc'].map((name, idx) => (
                <button
                  key={idx}
                  onClick={() => setRecipient(name)}
                  className="w-full p-4 text-left hover:bg-muted transition-colors flex items-center justify-between"
                >
                  <div>
                    <div className="font-medium text-sm">{name}</div>
                    <div className="text-xs text-muted-foreground">Last transfer: 2 days ago</div>
                  </div>
                  <ArrowRight size={16} className="text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
