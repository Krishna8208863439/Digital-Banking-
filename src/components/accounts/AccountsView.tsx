import React, { useState } from 'react';
import { 
  Landmark, 
  Plus, 
  ArrowUpRight, 
  Copy, 
  Check, 
  Sparkles, 
  Lock, 
  DollarSign, 
  Wallet,
  Calendar,
  Percent
} from 'lucide-react';
import { BankAccount } from '../../types/banking';

interface AccountsViewProps {
  accounts: BankAccount[];
  onCreateFd: (amount: number, tenureMonths: number) => void;
}

export const AccountsView: React.FC<AccountsViewProps> = ({ accounts, onCreateFd }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showFdModal, setShowFdModal] = useState(false);
  const [fdAmount, setFdAmount] = useState<number>(10000);
  const [fdTenure, setFdTenure] = useState<number>(12);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Fixed Deposit Interest Calculation: A = P(1 + r/n)^(nt)
  const interestRate = 7.10;
  const projectedInterest = Math.round((fdAmount * (interestRate / 100) * (fdTenure / 12)) * 100) / 100;
  const totalMaturityAmount = fdAmount + projectedInterest;

  const handleCreateFdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateFd(fdAmount, fdTenure);
    setShowFdModal(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <Landmark className="w-5 h-5 text-emerald-400" />
            <span>Bank Accounts & Fixed Deposits</span>
          </h1>
          <p className="text-xs text-slate-400">Manage savings, current, wallet, and term deposit portfolios</p>
        </div>

        <button
          onClick={() => setShowFdModal(true)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-xs shadow-glow-emerald flex items-center space-x-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Open New Fixed Deposit</span>
        </button>
      </div>

      {/* Account Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {accounts.map((acc) => {
          const isFd = acc.accountType === 'FIXED_DEPOSIT';
          const isWallet = acc.accountType === 'DIGITAL_WALLET';

          return (
            <div
              key={acc.id}
              className={`glass-panel p-6 rounded-3xl border transition-all ${
                isFd 
                  ? 'border-purple-500/30 bg-purple-950/10' 
                  : isWallet 
                    ? 'border-cyan-500/30 bg-cyan-950/10' 
                    : 'border-emerald-500/30 bg-emerald-950/10'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-3 rounded-2xl ${
                    isFd ? 'bg-purple-500/20 text-purple-400' : isWallet ? 'bg-cyan-500/20 text-cyan-400' : 'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {isFd ? <Lock className="w-5 h-5" /> : isWallet ? <Wallet className="w-5 h-5" /> : <Landmark className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-100">{acc.holderName}</h3>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                      {acc.accountType.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <span className="px-2.5 py-1 text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
                  {acc.status}
                </span>
              </div>

              {/* Balance Display */}
              <div className="space-y-1 my-4">
                <span className="text-[11px] text-slate-400">Available Liquidity Balance</span>
                <div className="text-3xl font-extrabold text-slate-100">
                  ${acc.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
              </div>

              {/* Details & Copy Actions */}
              <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block">Account Number</span>
                  <div className="flex items-center space-x-1 font-mono text-slate-200 mt-0.5">
                    <span>{acc.accountNumber}</span>
                    <button
                      onClick={() => copyToClipboard(acc.accountNumber, acc.id + '-num')}
                      className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white"
                    >
                      {copiedId === acc.id + '-num' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block">IFSC / Routing Code</span>
                  <div className="flex items-center space-x-1 font-mono text-slate-200 mt-0.5">
                    <span>{acc.ifscCode}</span>
                    <button
                      onClick={() => copyToClipboard(acc.ifscCode, acc.id + '-ifsc')}
                      className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white"
                    >
                      {copiedId === acc.id + '-ifsc' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                {acc.interestRate && (
                  <div>
                    <span className="text-[10px] text-slate-400 block">APY Interest Rate</span>
                    <span className="font-semibold text-emerald-400">{acc.interestRate}% APR</span>
                  </div>
                )}

                {acc.maturityDate && (
                  <div>
                    <span className="text-[10px] text-slate-400 block">Maturity Target Date</span>
                    <span className="font-semibold text-purple-300">{acc.maturityDate}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Open Fixed Deposit */}
      {showFdModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg p-6 rounded-3xl border border-emerald-500/30 space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center space-x-2 text-emerald-400">
                <Sparkles className="w-5 h-5" />
                <h2 className="text-base font-bold text-slate-100">Create AI High-Yield Fixed Deposit</h2>
              </div>
              <button
                onClick={() => setShowFdModal(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateFdSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Deposit Amount (USD)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="number"
                    min="1000"
                    max="100000"
                    value={fdAmount}
                    onChange={(e) => setFdAmount(Number(e.target.value))}
                    className="w-full pl-9 pr-4 py-2 rounded-xl glass-input text-sm"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Tenure Duration (Months)
                </label>
                <select
                  value={fdTenure}
                  onChange={(e) => setFdTenure(Number(e.target.value))}
                  className="w-full px-4 py-2 rounded-xl glass-input text-sm"
                >
                  <option value={6}>6 Months (6.5% APR)</option>
                  <option value={12}>12 Months (7.1% APR)</option>
                  <option value={24}>24 Months (7.5% APR)</option>
                  <option value={36}>36 Months (8.0% APR)</option>
                </select>
              </div>

              {/* Interest Projection Card */}
              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Fixed Interest Rate:</span>
                  <span className="font-bold text-emerald-400">7.10% APR</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Guaranteed Interest Yield:</span>
                  <span className="font-bold text-emerald-300">+${projectedInterest.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-emerald-500/20 text-sm">
                  <span className="font-bold text-slate-200">Total Maturity Value:</span>
                  <span className="font-extrabold text-emerald-400">${totalMaturityAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowFdModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-white/10 text-xs font-semibold text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-xs shadow-glow-emerald"
                >
                  Confirm & Lock FD
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
