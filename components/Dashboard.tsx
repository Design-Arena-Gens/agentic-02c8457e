import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const balanceData = [
  { month: 'Jan', value: 45000 },
  { month: 'Feb', value: 52000 },
  { month: 'Mar', value: 48000 },
  { month: 'Apr', value: 61000 },
  { month: 'May', value: 58000 },
  { month: 'Jun', value: 67000 },
];

const recentTransactions = [
  { id: 1, type: 'Sent', recipient: 'Acme Corp', amount: '-$5,000.00', currency: 'USD', status: 'Completed' },
  { id: 2, type: 'Received', recipient: 'Tech Solutions', amount: '+$12,500.00', currency: 'USD', status: 'Completed' },
  { id: 3, type: 'Converted', recipient: 'BTC → USD', amount: '0.5 BTC', currency: 'BTC', status: 'Processing' },
  { id: 4, type: 'Sent', recipient: 'Global Partners', amount: '-€3,200.00', currency: 'EUR', status: 'Completed' },
];

export default function Dashboard() {
  return (
    <div className="h-full">
      <header className="h-16 border-b border-border flex items-center px-8">
        <div className="flex items-center justify-between w-full">
          <h2 className="text-2xl font-semibold tracking-tight">Dashboard</h2>
          <div className="text-sm text-muted-foreground font-mono">
            Last updated: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </header>

      <div className="p-8">
        <div className="grid grid-cols-3 gap-0 mb-8">
          <div className="border border-border p-6 -ml-px -mt-px">
            <div className="text-sm font-medium text-muted-foreground mb-2">Total Balance</div>
            <div className="text-3xl font-semibold mb-1">$67,432.18</div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp size={14} className="mr-1" />
              <span>+12.5% from last month</span>
            </div>
          </div>

          <div className="border border-border p-6 -ml-px -mt-px">
            <div className="text-sm font-medium text-muted-foreground mb-2">Total Sent</div>
            <div className="text-3xl font-semibold mb-1">$28,650.00</div>
            <div className="flex items-center text-sm text-muted-foreground">
              <ArrowUpRight size={14} className="mr-1" />
              <span>142 transactions</span>
            </div>
          </div>

          <div className="border border-border p-6 -ml-px -mt-px">
            <div className="text-sm font-medium text-muted-foreground mb-2">Total Received</div>
            <div className="text-3xl font-semibold mb-1">$45,280.00</div>
            <div className="flex items-center text-sm text-muted-foreground">
              <ArrowDownRight size={14} className="mr-1" />
              <span>89 transactions</span>
            </div>
          </div>
        </div>

        <div className="border border-border p-6 mb-8">
          <h3 className="text-lg font-semibold mb-6">Balance Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={balanceData}>
              <CartesianGrid strokeDasharray="0" stroke="#e5e5e5" vertical={false} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#737373', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#737373', fontSize: 12 }}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#0a0a0a"
                fill="#f5f5f5"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="border border-border">
          <div className="border-b border-border p-6">
            <h3 className="text-lg font-semibold">Recent Transactions</h3>
          </div>

          <div className="divide-y divide-border">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="p-6 flex items-center justify-between hover:bg-muted transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 border border-border flex items-center justify-center ${
                    transaction.type === 'Received' ? 'bg-green-50' : 'bg-muted'
                  }`}>
                    {transaction.type === 'Received' ? (
                      <ArrowDownRight size={18} className="text-green-600" />
                    ) : (
                      <ArrowUpRight size={18} className="text-foreground" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium">{transaction.recipient}</div>
                    <div className="text-sm text-muted-foreground">{transaction.type}</div>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <div className="font-semibold font-mono">{transaction.amount}</div>
                    <div className="text-sm text-muted-foreground">{transaction.currency}</div>
                  </div>
                  <div className={`px-3 py-1 text-xs font-medium border ${
                    transaction.status === 'Completed'
                      ? 'border-green-600 text-green-600 bg-green-50'
                      : 'border-border text-muted-foreground bg-muted'
                  }`}>
                    {transaction.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
