import React from 'react';
import { 
  LayoutDashboard, 
  Landmark, 
  Send, 
  CreditCard, 
  Calculator, 
  TrendingUp, 
  Receipt, 
  ScanLine, 
  ShieldAlert,
  Leaf,
  Sparkles,
  Bot
} from 'lucide-react';
import { UserRole } from '../../types/banking';

export type NavView = 
  | 'dashboard'
  | 'accounts'
  | 'transfers'
  | 'cards'
  | 'loans'
  | 'investments'
  | 'bills'
  | 'kyc'
  | 'admin';

interface SidebarProps {
  currentView: NavView;
  onSelectView: (view: NavView) => void;
  currentRole: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onSelectView, currentRole }) => {
  const customerNavItems: { id: NavView; label: string; icon: React.FC<any>; badge?: string }[] = [
    { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard },
    { id: 'accounts', label: 'Bank Accounts & FD', icon: Landmark },
    { id: 'transfers', label: 'Payments & UPI QR', icon: Send, badge: 'Instant' },
    { id: 'cards', label: 'Cards & Controls', icon: CreditCard },
    { id: 'loans', label: 'AI Loan & EMI Assistant', icon: Calculator },
    { id: 'investments', label: 'Wealth & Mutual Funds', icon: TrendingUp },
    { id: 'bills', label: 'Bill Payments & Utilities', icon: Receipt },
    { id: 'kyc', label: 'OCR Digital KYC Scanner', icon: ScanLine, badge: 'AI' },
  ];

  const adminNavItem = { id: 'admin' as NavView, label: 'Admin & Fraud Sentinel', icon: ShieldAlert, badge: 'Secured' };

  return (
    <aside className="w-64 glass-panel border-r border-white/10 flex flex-col justify-between h-[calc(100vh-61px)] sticky top-[61px] hidden md:flex p-3">
      <div className="space-y-6">
        {/* Main Customer Services */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>FINANCIAL ECOSYSTEM</span>
            <Sparkles className="w-3 h-3 text-emerald-400" />
          </div>
          <nav className="space-y-1">
            {customerNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectView(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/10 text-emerald-400 border border-emerald-500/30 font-semibold shadow-glow-emerald'
                      : 'text-slate-300 hover:bg-white/5 hover:text-slate-100'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[9px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Administration & Compliance Section */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>GOVERNANCE & SAFETY</span>
            <ShieldAlert className="w-3 h-3 text-red-400" />
          </div>
          <button
            onClick={() => onSelectView('admin')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
              currentView === 'admin'
                ? 'bg-gradient-to-r from-red-500/20 to-amber-500/10 text-red-400 border border-red-500/30 font-semibold shadow-glow-crimson'
                : 'text-slate-300 hover:bg-white/5 hover:text-slate-100'
            }`}
          >
            <div className="flex items-center space-x-3">
              <ShieldAlert className={`w-4 h-4 ${currentView === 'admin' ? 'text-red-400' : 'text-slate-400'}`} />
              <span>{adminNavItem.label}</span>
            </div>
            <span className="px-1.5 py-0.5 text-[9px] font-bold bg-red-500/20 text-red-300 border border-red-500/30 rounded-full">
              {adminNavItem.badge}
            </span>
          </button>
        </div>
      </div>

      {/* Footer Carbon & AI Health Badge */}
      <div className="p-3 rounded-2xl glass-card border border-emerald-500/20 bg-emerald-950/20 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5">
            <Leaf className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold text-emerald-300">Eco-Score</span>
          </div>
          <span className="text-xs font-bold text-slate-100">340 Points</span>
        </div>
        <p className="text-[10px] text-slate-400">Your transactions saved 18.2 kg CO₂ this month.</p>
        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full w-[78%]" />
        </div>
      </div>
    </aside>
  );
};
