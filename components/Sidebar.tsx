import { LayoutDashboard, Send, Activity, Users, Wallet, ShieldCheck, Settings } from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transfers', label: 'Transfers', icon: Send },
  { id: 'activity', label: 'Activity', icon: Activity },
  { id: 'beneficiaries', label: 'Beneficiaries', icon: Users },
  { id: 'wallets', label: 'Wallets', icon: Wallet },
  { id: 'kyc', label: 'KYC & Compliance', icon: ShieldCheck },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ currentPage, setCurrentPage }: SidebarProps) {
  return (
    <aside className="w-64 border-r border-border bg-white">
      <div className="h-16 border-b border-border flex items-center px-6">
        <h1 className="text-xl font-semibold tracking-tight">PSP Platform</h1>
      </div>

      <nav className="p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors border border-transparent -ml-px -mt-px
                ${isActive
                  ? 'bg-foreground text-background border-foreground'
                  : 'text-foreground hover:bg-muted hover:border-border'
                }
              `}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
