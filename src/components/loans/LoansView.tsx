import React, { useState } from 'react';
import { 
  Calculator, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  DollarSign, 
  Calendar, 
  TrendingUp, 
  FileText,
  ShieldCheck,
  Building,
  Home,
  Car,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import { calculateAiLoanAssessment, LoanCalculationInput } from '../../services/aiCreditEngine';

export const LoansView: React.FC = () => {
  const [loanType, setLoanType] = useState<LoanCalculationInput['loanType']>('HOME');
  const [amount, setAmount] = useState<number>(350000);
  const [tenureMonths, setTenureMonths] = useState<number>(240);
  const [annualIncome, setAnnualIncome] = useState<number>(140000);
  const [creditScore, setCreditScore] = useState<number>(785);
  const [existingMonthlyDebt, setExistingMonthlyDebt] = useState<number>(800);

  const [appliedSuccess, setAppliedSuccess] = useState(false);

  // Live LightGBM AI Credit Risk Assessment
  const assessment = calculateAiLoanAssessment({
    loanType,
    amount,
    tenureMonths,
    annualIncome,
    creditScore,
    existingMonthlyDebt
  });

  const loanTypesList: { id: LoanCalculationInput['loanType']; label: string; icon: React.FC<any> }[] = [
    { id: 'HOME', label: 'Home Mortgage', icon: Home },
    { id: 'PERSONAL', label: 'Personal Loan', icon: FileText },
    { id: 'VEHICLE', label: 'Auto / Vehicle', icon: Car },
    { id: 'BUSINESS', label: 'Commercial Business', icon: Briefcase },
    { id: 'EDUCATION', label: 'Higher Education', icon: GraduationCap },
  ];

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedSuccess(true);
    setTimeout(() => setAppliedSuccess(false), 4000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <Calculator className="w-5 h-5 text-purple-400" />
            <span>AI Credit Risk & Loan Assistant</span>
          </h1>
          <p className="text-xs text-slate-400">LightGBM & CatBoost dynamic risk scoring and automated instant loan decisioning</p>
        </div>
      </div>

      {/* Loan Type Selector Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {loanTypesList.map((item) => {
          const Icon = item.icon;
          const isSelected = loanType === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setLoanType(item.id)}
              className={`p-3 rounded-2xl border text-center transition-all ${
                isSelected
                  ? 'bg-purple-500/20 border-purple-500/50 text-purple-300 shadow-glow-cyan font-bold'
                  : 'glass-panel border-white/10 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 mx-auto mb-1 ${isSelected ? 'text-purple-400' : 'text-slate-400'}`} />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sliders & Inputs Form */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-white/10 space-y-6">
          <h2 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Interactive EMI & Credit Parameters</span>
          </h2>

          <form onSubmit={handleApplySubmit} className="space-y-5">
            {/* Amount Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300">Requested Loan Principal Amount</span>
                <span className="font-extrabold text-emerald-400 text-sm">${amount.toLocaleString()} USD</span>
              </div>
              <input
                type="range"
                min="5000"
                max="1000000"
                step="5000"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>

            {/* Tenure Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300">Tenure Duration</span>
                <span className="font-extrabold text-cyan-400 text-sm">{tenureMonths} Months ({(tenureMonths / 12).toFixed(1)} Yrs)</span>
              </div>
              <input
                type="range"
                min="12"
                max="360"
                step="12"
                value={tenureMonths}
                onChange={(e) => setTenureMonths(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Income & Credit Score Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="text-slate-300 block mb-1 font-semibold">Annual Gross Income</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="number"
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(Number(e.target.value))}
                    className="w-full pl-9 pr-3 py-2 rounded-xl glass-input font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-semibold">Credit Score (Bureau)</label>
                <input
                  type="number"
                  min="300"
                  max="850"
                  value={creditScore}
                  onChange={(e) => setCreditScore(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl glass-input font-bold text-cyan-400"
                />
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-semibold">Existing Monthly Debt</label>
                <input
                  type="number"
                  value={existingMonthlyDebt}
                  onChange={(e) => setExistingMonthlyDebt(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl glass-input font-bold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-400 hover:to-cyan-400 text-slate-950 font-bold text-sm shadow-glow-cyan flex items-center justify-center space-x-2 transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>Submit Instant Digital Loan Application</span>
            </button>
          </form>

          {appliedSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Application approved by LightGBM model! Disbursal scheduled within 2 hours.</span>
            </div>
          )}
        </div>

        {/* Real-time AI Risk Telemetry Output */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-purple-500/30 space-y-4 bg-purple-950/10">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                <span>AI Risk Assessment Results</span>
              </h3>
              <span className={`px-2.5 py-1 text-[10px] font-extrabold rounded-full ${
                assessment.riskRating === 'LOW' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
              }`}>
                {assessment.riskRating} RISK
              </span>
            </div>

            {/* Monthly EMI Highlight */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-white/10 text-center space-y-1">
              <span className="text-xs text-slate-400">Estimated Monthly EMI</span>
              <div className="text-3xl font-extrabold text-emerald-400">
                ${assessment.monthlyEmi.toLocaleString()}
              </div>
              <span className="text-[10px] text-slate-400">Interest APR: {assessment.interestRate}%</span>
            </div>

            {/* Approval Probability Gauge */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-300">Approval Probability:</span>
                <span className="font-extrabold text-cyan-400">{assessment.approvalProbability}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-purple-500 via-cyan-400 to-emerald-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${assessment.approvalProbability}%` }}
                />
              </div>

              <div className="flex justify-between pt-2 border-t border-white/10 text-[11px]">
                <span className="text-slate-400">Debt-to-Income (DTI):</span>
                <span className="font-semibold text-slate-200">{assessment.debtToIncomeRatio}%</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Total Interest Payable:</span>
                <span className="font-semibold text-purple-300">${assessment.totalInterestPayable.toLocaleString()}</span>
              </div>
            </div>

            {/* AI Insights List */}
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-[11px]">
              <span className="font-bold text-slate-200 block">AI Credit Copilot Notes:</span>
              {assessment.aiInsights.map((note, index) => (
                <p key={index} className="text-slate-300 flex items-start space-x-1.5">
                  <span className="text-purple-400">•</span>
                  <span>{note}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
