import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Bell, 
  Search, 
  User, 
  ChevronDown, 
  Watch, 
  Sparkles, 
  AlertTriangle,
  Cpu,
  Wallet,
  Globe
} from 'lucide-react';
import { UserRole } from '../../types/banking';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  openWatchModal: () => void;
  openIdentityWallet: () => void;
  openAiAssistant: () => void;
  activeFraudAlertsCount: number;
  onNavigateToFraud: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  openWatchModal,
  openIdentityWallet,
  openAiAssistant,
  activeFraudAlertsCount,
  onNavigateToFraud
}) => {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const rolesList: { id: UserRole; label: string; desc: string }[] = [
    { id: 'CUSTOMER', label: 'Retail Customer', desc: 'Personal Accounts, Cards & Wealth' },
    { id: 'RELATIONSHIP_MANAGER', label: 'Relationship Manager', desc: 'High Net-Worth Client Portfolio' },
    { id: 'BANK_EMPLOYEE', label: 'Bank Staff', desc: 'Account Ops & Support Tickets' },
    { id: 'BRANCH_MANAGER', label: 'Branch Manager', desc: 'Branch KPIs & Performance' },
    { id: 'ADMINISTRATOR', label: 'Bank Admin & Compliance', desc: 'AML, Fraud Engine & PCI DSS' },
  ];

  const currentRoleLabel = rolesList.find(r => r.id === currentRole)?.label || 'Customer';

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 px-4 lg:px-6 py-3 flex items-center justify-between">
      {/* Brand Logo & Tagline */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-cyan-500 to-purple-600 p-[1px] shadow-glow-emerald flex items-center justify-center">
          <div className="w-full h-full bg-[#0d121d] rounded-xl flex items-center justify-center">
            <Cpu className="w-5 h-5 text-emerald-400 animate-pulse-glow" />
          </div>
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-bold text-lg tracking-wider bg-gradient-to-r from-emerald-400 via-cyan-300 to-white bg-clip-text text-transparent">
              FINCORE<span className="text-emerald-400">.AI</span>
            </span>
            <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full">
              ENTERPRISE v4.2
            </span>
          </div>
          <p className="text-[11px] text-slate-400 hidden sm:block">Intelligent Banking & Financial Services</p>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search accounts, transactions, transfers, UPI or ask AI..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-xl glass-input text-slate-100 placeholder-slate-500"
          />
        </div>
      </div>

      {/* Right Controls: Role Switcher & Action Buttons */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Role Switcher Menu */}
        <div className="relative">
          <button
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">{currentRoleLabel}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showRoleDropdown && (
            <div className="absolute right-0 mt-2 w-64 glass-panel border border-white/15 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95">
              <div className="px-3 py-2 border-b border-white/10">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Select Operating Persona</p>
              </div>
              <div className="py-1 space-y-1">
                {rolesList.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      onRoleChange(r.id);
                      setShowRoleDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all ${
                      currentRole === r.id
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <div className="font-medium">{r.label}</div>
                    <div className="text-[10px] text-slate-400">{r.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Digital Identity Wallet Button */}
        <button
          onClick={openIdentityWallet}
          title="Digital Identity & Credentials Wallet"
          className="p-2 rounded-xl bg-white/5 hover:bg-cyan-500/20 border border-white/10 text-cyan-400 transition-all flex items-center space-x-1"
        >
          <Wallet className="w-4 h-4" />
          <span className="text-xs font-medium hidden lg:inline">ID Wallet</span>
        </button>

        {/* Wearable Watch Simulator Trigger */}
        <button
          onClick={openWatchModal}
          title="Smartwatch Banking UI Simulator"
          className="p-2 rounded-xl bg-white/5 hover:bg-purple-500/20 border border-white/10 text-purple-400 transition-all flex items-center space-x-1"
        >
          <Watch className="w-4 h-4" />
          <span className="text-xs font-medium hidden lg:inline">Watch OS</span>
        </button>

        {/* AI Voice & Multi-Agent Trigger */}
        <button
          onClick={openAiAssistant}
          className="p-2 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-xs shadow-glow-emerald flex items-center space-x-1.5 transition-all"
        >
          <Sparkles className="w-4 h-4 fill-slate-950" />
          <span className="hidden sm:inline">AI Assistant</span>
        </button>

        {/* Fraud Notifications Alert Counter */}
        <button
          onClick={onNavigateToFraud}
          className="relative p-2 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 text-red-400 transition-all"
        >
          <AlertTriangle className="w-4 h-4" />
          {activeFraudAlertsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-slate-950 font-bold text-[10px] flex items-center justify-center animate-bounce">
              {activeFraudAlertsCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
