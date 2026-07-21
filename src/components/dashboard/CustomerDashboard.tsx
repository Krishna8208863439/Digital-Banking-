import React from 'react';
import { 
  Landmark, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Send, 
  QrCode, 
  ShieldCheck, 
  Sparkles, 
  TrendingUp, 
  CreditCard,
  Leaf,
  AlertTriangle,
  ChevronRight,
  Plus
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { BankAccount, Transaction, AiHealthScore } from '../../types/banking';

interface CustomerDashboardProps {
  accounts: BankAccount[];
  transactions: Transaction[];
  healthScore: AiHealthScore;
  onNavigate: (view: any) => void;
  openAiAssistant: () => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  accounts,
  transactions,
  healthScore,
  onNavigate,
  openAiAssistant
}) => {
  const primaryAccount = accounts[0] || { balance: 0, currency: 'USD', accountNumber: 'N/A' };
  const totalBalance = accounts.reduce((acc, curr) => acc + curr.balance, 0);

  // Chart data for monthly trend
  const spendingTrendData = [
    { date: 'Jul 1', spend: 420, income: 0, carbon: 8.2 },
    { date: 'Jul 5', spend: 180, income: 0, carbon: 3.1 },
    { date: 'Jul 10', spend: 650, income: 0, carbon: 12.0 },
    { date: 'Jul 15', spend: 2500, income: 0, carbon: 0.5 },
    { date: 'Jul 18', spend: 215, income: 0, carbon: 18.5 },
    { date: 'Jul 20', spend: 142, income: 9850, carbon: 2.4 },
  ];

  // Pie chart data for category breakdown
  const categoryData = [
    { name: 'Shopping & Dining', value: 45, color: '#10b981' },
    { name: 'Investments', value: 30, color: '#00d2ff' },
    { name: 'Utilities & Bills', value: 15, color: '#9d50bb' },
    { name: 'Travel & Transport', value: 10, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner & Quick AI Insight Header */}
      <div className="glass-panel p-6 rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-950/40 via-cyan-950/20 to-slate-900 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-emerald-400 mb-1">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span className="text-xs font-bold uppercase tracking-wider">AI Financial Advisor Active</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-100">
            Welcome back, <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Alex Mercer</span>
          </h1>
          <p className="text-slate-400 text-xs mt-1">
            Your net savings rate reached <span className="text-emerald-400 font-semibold">34.2%</span> this month. All 4 accounts are secured by PCI DSS 4.0.
          </p>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button
            onClick={() => onNavigate('transfers')}
            className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-xs shadow-glow-emerald flex items-center justify-center space-x-2 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Pay & Transfer</span>
          </button>
          <button
            onClick={openAiAssistant}
            className="px-4 py-2.5 rounded-xl glass-panel hover:bg-white/10 text-emerald-300 font-semibold text-xs border border-emerald-500/30 flex items-center space-x-2 transition-all"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Ask AI Copilot</span>
          </button>
        </div>
      </div>

      {/* Main KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Liquidity */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-emerald-500/30 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Total Liquidity Balance</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Landmark className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-100">
            ${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <div className="flex items-center space-x-1 text-emerald-400 text-xs mt-2 font-medium">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+12.4% from last month</span>
          </div>
        </div>

        {/* AI Financial Health Score */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>AI Health Score</span>
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-slate-100">{healthScore.overallScore}</span>
            <span className="text-xs font-semibold text-cyan-400">/ 100 ({healthScore.savingsRating})</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-3 overflow-hidden">
            <div className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full rounded-full w-[88%]" />
          </div>
        </div>

        {/* Monthly Investment Value */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Investment Portfolio</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-100">$58,421.00</div>
          <div className="flex items-center space-x-1 text-emerald-400 text-xs mt-2 font-medium">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+25.8% ESG returns</span>
          </div>
        </div>

        {/* Eco Carbon Footprint */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-emerald-500/30 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Carbon Footprint</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Leaf className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-100">178.6 kg</div>
          <div className="text-xs text-slate-400 mt-2">
            Offset by <span className="text-emerald-400 font-semibold">340 Eco-Points</span>
          </div>
        </div>
      </div>

      {/* Recharts Trend Analytics & Spending Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Area Chart */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-100">Monthly Cash Flow & Carbon Impact</h2>
              <p className="text-xs text-slate-400">Real-time telemetry tracking income, spend, and footprint</p>
            </div>
            <span className="px-2.5 py-1 text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
              Live Feed
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spendingTrendData}>
                <defs>
                  <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d2ff" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#00d2ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', color: '#f8fafc', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="spend" stroke="#10b981" fillOpacity={1} fill="url(#spendGrad)" name="Spending ($)" />
                <Area type="monotone" dataKey="income" stroke="#00d2ff" fillOpacity={1} fill="url(#incomeGrad)" name="Income ($)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Pie */}
        <div className="glass-panel p-5 rounded-3xl border border-white/10 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-100 mb-1">Expense Allocation</h2>
            <p className="text-xs text-slate-400">Automated Smart Categorization</p>

            <div className="h-44 w-full my-4 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', color: '#f8fafc', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-2">
            {categoryData.map((c) => (
              <div key={c.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="text-slate-300">{c.name}</span>
                </div>
                <span className="font-semibold text-slate-100">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Action Dock */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => onNavigate('transfers')}
          className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-emerald-500/40 hover:bg-emerald-500/5 text-left transition-all group"
        >
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 w-fit mb-2 group-hover:scale-110 transition-transform">
            <Send className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-slate-100">Send Money</div>
          <div className="text-[10px] text-slate-400">UPI, IMPS, Wire</div>
        </button>

        <button
          onClick={() => onNavigate('cards')}
          className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-cyan-500/40 hover:bg-cyan-500/5 text-left transition-all group"
        >
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit mb-2 group-hover:scale-110 transition-transform">
            <CreditCard className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-slate-100">Card Controls</div>
          <div className="text-[10px] text-slate-400">Freeze, Limits, PIN</div>
        </button>

        <button
          onClick={() => onNavigate('loans')}
          className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-purple-500/40 hover:bg-purple-500/5 text-left transition-all group"
        >
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 w-fit mb-2 group-hover:scale-110 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-slate-100">Apply for Loan</div>
          <div className="text-[10px] text-slate-400">AI Instant Approval</div>
        </button>

        <button
          onClick={() => onNavigate('kyc')}
          className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-amber-500/40 hover:bg-amber-500/5 text-left transition-all group"
        >
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 w-fit mb-2 group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-slate-100">OCR KYC Scan</div>
          <div className="text-[10px] text-slate-400">Verify Passport & ID</div>
        </button>
      </div>

      {/* Recent Transactions Feed */}
      <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-100">Recent Ledger Activity</h2>
            <p className="text-xs text-slate-400">Real-time ledger entries with fraud & carbon telemetry</p>
          </div>
          <button
            onClick={() => onNavigate('transfers')}
            className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center space-x-1"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-white/5">
          {transactions.map((txn) => {
            const isCredit = txn.type === 'CREDIT';
            const isFlagged = txn.status === 'FLAGGED' || txn.fraudScore > 50;

            return (
              <div key={txn.id} className="py-3 flex items-center justify-between hover:bg-white/[0.02] px-2 rounded-xl transition-all">
                <div className="flex items-center space-x-3">
                  <div className={`p-2.5 rounded-xl ${
                    isFlagged 
                      ? 'bg-red-500/20 text-red-400 border border-red-500/40' 
                      : isCredit 
                        ? 'bg-emerald-500/10 text-emerald-400' 
                        : 'bg-slate-800 text-slate-300'
                  }`}>
                    {isFlagged ? (
                      <AlertTriangle className="w-4 h-4 animate-bounce" />
                    ) : isCredit ? (
                      <ArrowDownLeft className="w-4 h-4" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-slate-200">
                        {isCredit ? txn.senderName : txn.recipientName}
                      </span>
                      {isFlagged && (
                        <span className="px-1.5 py-0.5 text-[9px] font-bold bg-red-500/20 text-red-400 border border-red-500/40 rounded-full">
                          AI FLAGGED ({txn.fraudScore}/100)
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-400 flex items-center space-x-2 mt-0.5">
                      <span>{new Date(txn.date).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{txn.category}</span>
                      <span>•</span>
                      <span className="text-emerald-400 font-medium">🍃 {txn.carbonKg} kg CO₂</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className={`text-xs font-bold ${isCredit ? 'text-emerald-400' : 'text-slate-100'}`}>
                    {isCredit ? '+' : '-'}${txn.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </div>
                  <span className="text-[10px] text-slate-400">{txn.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
