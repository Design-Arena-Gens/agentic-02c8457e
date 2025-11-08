'use client';

import { Copy, ExternalLink, Eye, EyeOff, Plus } from 'lucide-react';
import { useState } from 'react';

const walletsData = [
  {
    id: 1,
    currency: 'USD',
    type: 'fiat',
    balance: 45280.18,
    available: 45280.18,
    pending: 0,
    address: 'N/A',
  },
  {
    id: 2,
    currency: 'EUR',
    type: 'fiat',
    balance: 12450.50,
    available: 12450.50,
    pending: 0,
    address: 'N/A',
  },
  {
    id: 3,
    currency: 'BTC',
    type: 'crypto',
    balance: 0.45821,
    available: 0.45821,
    pending: 0,
    address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    network: 'Bitcoin',
  },
  {
    id: 4,
    currency: 'ETH',
    type: 'crypto',
    balance: 3.2847,
    available: 3.2847,
    pending: 0,
    address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    network: 'Ethereum',
  },
  {
    id: 5,
    currency: 'USDT',
    type: 'crypto',
    balance: 10000.00,
    available: 9500.00,
    pending: 500.00,
    address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    network: 'Ethereum (ERC-20)',
  },
  {
    id: 6,
    currency: 'SOL',
    type: 'crypto',
    balance: 125.48,
    available: 125.48,
    pending: 0,
    address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    network: 'Solana',
  },
];

export default function Wallets() {
  const [showBalances, setShowBalances] = useState(true);

  const totalUsdValue = walletsData.reduce((sum, wallet) => {
    const mockRates: Record<string, number> = {
      USD: 1,
      EUR: 1.09,
      BTC: 43000,
      ETH: 2300,
      USDT: 1,
      SOL: 98,
    };
    return sum + wallet.balance * (mockRates[wallet.currency] || 0);
  }, 0);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="h-full">
      <header className="h-16 border-b border-border flex items-center px-8 justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">Wallets</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setShowBalances(!showBalances)}
            className="border border-border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors flex items-center gap-2"
          >
            {showBalances ? <EyeOff size={16} /> : <Eye size={16} />}
            {showBalances ? 'Hide' : 'Show'} Balances
          </button>
          <button className="bg-foreground text-background px-4 py-2 text-sm font-medium hover:bg-opacity-90 transition-colors flex items-center gap-2">
            <Plus size={16} />
            Add Wallet
          </button>
        </div>
      </header>

      <div className="p-8">
        <div className="border border-border p-6 mb-8">
          <div className="text-sm font-medium text-muted-foreground mb-2">Total Portfolio Value</div>
          <div className="text-4xl font-semibold font-mono">
            {showBalances ? `$${totalUsdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••'}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-0 mb-8">
          {walletsData.map((wallet, index) => (
            <div
              key={wallet.id}
              className={`border border-border p-6 hover:bg-muted transition-colors ${
                index % 2 === 1 ? '-ml-px' : ''
              } ${index >= 2 ? '-mt-px' : ''}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">{wallet.currency}</div>
                  <div className="text-2xl font-semibold font-mono">
                    {showBalances
                      ? wallet.type === 'crypto'
                        ? wallet.balance.toFixed(6)
                        : wallet.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                      : '••••••'}
                  </div>
                </div>
                <div className={`px-2 py-1 text-xs font-medium border ${
                  wallet.type === 'crypto'
                    ? 'border-blue-600 text-blue-600 bg-blue-50'
                    : 'border-border text-muted-foreground bg-muted'
                }`}>
                  {wallet.type === 'crypto' ? 'Crypto' : 'Fiat'}
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Available</span>
                  <span className="font-mono">
                    {showBalances
                      ? wallet.type === 'crypto'
                        ? wallet.available.toFixed(6)
                        : wallet.available.toLocaleString('en-US', { minimumFractionDigits: 2 })
                      : '••••••'}
                  </span>
                </div>
                {wallet.pending > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Pending</span>
                    <span className="font-mono text-yellow-600">
                      {showBalances
                        ? wallet.type === 'crypto'
                          ? wallet.pending.toFixed(6)
                          : wallet.pending.toLocaleString('en-US', { minimumFractionDigits: 2 })
                        : '••••••'}
                    </span>
                  </div>
                )}
              </div>

              {wallet.type === 'crypto' && (
                <div className="border-t border-border pt-4">
                  <div className="text-xs text-muted-foreground mb-2">{wallet.network}</div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 text-xs font-mono text-muted-foreground truncate">
                      {wallet.address}
                    </div>
                    <button
                      onClick={() => copyToClipboard(wallet.address)}
                      className="border border-border p-1.5 hover:bg-white transition-colors"
                    >
                      <Copy size={12} />
                    </button>
                    <button className="border border-border p-1.5 hover:bg-white transition-colors">
                      <ExternalLink size={12} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="border border-border">
          <div className="border-b border-border p-6">
            <h3 className="text-lg font-semibold">Supported Assets</h3>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-sm font-medium mb-3">Fiat Currencies</div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>USD - US Dollar</div>
                  <div>EUR - Euro</div>
                  <div>GBP - British Pound</div>
                  <div>JPY - Japanese Yen</div>
                  <div>CAD - Canadian Dollar</div>
                </div>
              </div>

              <div>
                <div className="text-sm font-medium mb-3">Cryptocurrencies</div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>BTC - Bitcoin</div>
                  <div>ETH - Ethereum</div>
                  <div>SOL - Solana</div>
                  <div>USDT - Tether</div>
                  <div>USDC - USD Coin</div>
                </div>
              </div>

              <div>
                <div className="text-sm font-medium mb-3">Networks</div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>Bitcoin Network</div>
                  <div>Ethereum (ERC-20)</div>
                  <div>Solana</div>
                  <div>Polygon</div>
                  <div>BSC (BEP-20)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
