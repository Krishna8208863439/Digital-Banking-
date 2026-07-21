import React from 'react';
import { TrendingUp, Leaf, Shield, Award, Plus, ArrowUpRight, DollarSign } from 'lucide-react';
import { InvestmentAsset } from '../../types/banking';

interface InvestmentsViewProps {
  investments: InvestmentAsset[];
}

export const InvestmentsView: React.FC<InvestmentsViewProps> = ({ investments }) => {
  const totalInvested = investments.reduce((acc, curr) => acc + curr.investedAmount, 0);
  const totalCurrentValue = investments.reduce((acc, curr) => acc + curr.currentValue, 0);
  const totalGain = totalCurrentValue - totalInvested;

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <span>Wealth Management & Mutual Funds</span>
          </h1>
          <p className="text-xs text-slate-400">AI Sustainable ETF allocation, SIP tracking, and ESG green score portfolio</p>
        </div>

        <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-xs shadow-glow-emerald flex items-center space-x-2 transition-all">
          <Plus className="w-4 h-4" />
          <span>Explore New ESG Funds</span>
        </button>
      </div>

      {/* Portfolio Summary Card */}
      <div className="glass-panel p-6 rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-950/20 to-cyan-950/20 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <span className="text-xs text-slate-400 block">Total Portfolio Valuation</span>
          <div className="text-3xl font-extrabold text-slate-100 mt-1">
            ${totalCurrentValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <span className="text-xs text-emerald-400 font-semibold flex items-center space-x-1 mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+${totalGain.toLocaleString()} Total Gain (+21.4%)</span>
          </span>
        </div>

        <div>
          <span className="text-xs text-slate-400 block">ESG Eco Score Rating</span>
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-3xl font-extrabold text-emerald-400">AAA</span>
            <Leaf className="w-6 h-6 text-emerald-400" />
          </div>
          <p className="text-[10px] text-slate-400 mt-1">100% of holdings comply with green sustainability criteria.</p>
        </div>

        <div>
          <span className="text-xs text-slate-400 block">Monthly SIP Automation</span>
          <div className="text-2xl font-bold text-cyan-300 mt-1">$2,500.00 / Mo</div>
          <span className="text-[10px] text-slate-400 mt-1 block">Next debit: Aug 01, 2026</span>
        </div>
      </div>

      {/* Holdings List */}
      <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-4">
        <h2 className="text-sm font-bold text-slate-100">Asset Holdings Breakdown</h2>

        <div className="divide-y divide-white/5">
          {investments.map((asset) => (
            <div key={asset.id} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 hover:bg-white/[0.02] px-2 rounded-xl transition-all">
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-200">{asset.name}</h3>
                  <div className="flex items-center space-x-2 text-[10px] text-slate-400 mt-0.5">
                    <span>{asset.category}</span>
                    <span>•</span>
                    <span className="text-emerald-400 font-semibold">ESG {asset.esgRating}</span>
                    <span>•</span>
                    <span>Risk: {asset.riskLevel}</span>
                  </div>
                </div>
              </div>

              <div className="text-right w-full sm:w-auto flex sm:flex-col justify-between items-center sm:items-end">
                <div className="text-xs font-bold text-slate-100">${asset.currentValue.toLocaleString()}</div>
                <div className="text-xs text-emerald-400 font-semibold">+{asset.returnsPercentage}% Return</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
