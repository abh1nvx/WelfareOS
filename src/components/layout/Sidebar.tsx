import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, ReceiptText, Wallet, BarChart3, Settings, Building2 } from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Members', href: '/members', icon: Users },
  { name: 'Payments', href: '/payments', icon: ReceiptText },
  { name: 'Expenses', href: '/expenses', icon: Wallet },
  { name: 'Reports', href: '/reports', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
];

type SidebarProps = {
  open: boolean;
  onNavigate: () => void;
};

export default function Sidebar({ open, onNavigate }: SidebarProps) {
  return (
    <aside className={`fixed inset-y-0 left-0 z-30 w-72 border-r border-slate-200 bg-white/90 p-6 backdrop-blur-xl transition-transform duration-300 lg:static lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-slate-900 p-2 text-white">
          <Building2 className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold">RWA Finance</p>
          <p className="text-xs text-slate-500">Sector 22D</p>
        </div>
      </div>

      <nav className="mt-8 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-200'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
