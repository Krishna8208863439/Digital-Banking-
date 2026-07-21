import React, { useState } from 'react';
import { 
  Send, 
  QrCode, 
  Globe, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowRight, 
  DollarSign, 
  User, 
  Clock, 
  Sparkles,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import { BankAccount, Transaction } from '../../types/banking';
import { evaluateTransactionRisk, FraudAnalysisResult } from '../../services/aiFraudEngine';



interface TransfersViewProps {
  accounts: BankAccount[];
  onExecuteTransfer: (txn: Omit<Transaction, 'id' | 'date'>) => void;
}

export const TransfersView: React.FC<TransfersViewProps> = ({ accounts, onExecuteTransfer }) => {
  const [tab, setTab] = useState<'UPI_QR' | 'DOMESTIC' | 'INTERNATIONAL' | 'BENEFICIARIES'>('UPI_QR');
  
  // Form State
  const [recipientName, setRecipientName] = useState('Sarah Jenkins');
  const [recipientAccount, setRecipientAccount] = useState('9910-2211-4433');
  const [upiId, setUpiId] = useState('sarah.jenkins@fincore');
  const [amount, setAmount] = useState<number>(500);
  const [category, setCategory] = useState<any>('TRANSFERS');
  const [selectedAccountId, setSelectedAccountId] = useState(accounts[0]?.id || 'ACC-1001');
  const [location, setLocation] = useState('New York, US');
  const [deviceIp, setDeviceIp] = useState('Standard Verified Device');

  // Result Banner
  const [fraudResult, setFraudResult] = useState<FraudAnalysisResult | null>(null);
  const [txSuccess, setTxSuccess] = useState(false);

  // FX Converter state
  const [fxSourceAmount, setFxSourceAmount] = useState<number>(1000);
  const [fxTargetCurrency, setFxTargetCurrency] = useState<'EUR' | 'GBP' | 'INR' | 'JPY'>('EUR');
  const fxRates: Record<string, number> = { EUR: 0.92, GBP: 0.78, INR: 83.4, JPY: 155.2 };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFraudResult(null);
    setTxSuccess(false);

    const sourceAcc = accounts.find(a => a.id === selectedAccountId);
    const balance = sourceAcc ? sourceAcc.balance : 50000;

    // Run AI Fraud Engine
    const analysis = evaluateTransactionRisk(amount, recipientAccount, location, deviceIp, balance);
    setFraudResult(analysis);

    if (!analysis.isFlagged) {
      onExecuteTransfer({
        accountId: selectedAccountId,
        senderName: 'Alex Mercer',
        recipientName,
        recipientAccount: tab === 'UPI_QR' ? upiId : recipientAccount,
        amount,
        currency: 'USD',
        category,
        type: 'DEBIT',
        status: 'COMPLETED',
        fraudScore: analysis.riskScore,
        carbonKg: Math.round((amount * 0.005) * 10) / 10,
        upiId: tab === 'UPI_QR' ? upiId : undefined,
        location,
      });
      setTxSuccess(true);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <Send className="w-5 h-5 text-emerald-400" />
            <span>Digital Payments & Money Transfer</span>
          </h1>
          <p className="text-xs text-slate-400">UPI 2.0, Instant QR Code Scan, Domestic Wires & AI Fraud Protection</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center p-1 rounded-2xl glass-panel border border-white/10 space-x-1">
          <button
            onClick={() => { setTab('UPI_QR'); setFraudResult(null); setTxSuccess(false); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              tab === 'UPI_QR' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            UPI & QR Scan
          </button>
          <button
            onClick={() => { setTab('DOMESTIC'); setFraudResult(null); setTxSuccess(false); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              tab === 'DOMESTIC' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            IMPS / Wire
          </button>
          <button
            onClick={() => { setTab('INTERNATIONAL'); setFraudResult(null); setTxSuccess(false); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              tab === 'INTERNATIONAL' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            FX Wire
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transfer Form Panel */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-white/10 space-y-6">
          {tab === 'UPI_QR' && (
            <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-xl bg-cyan-500/20 text-cyan-400">
                  <QrCode className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-100">Scan & Pay QR Code Simulator</h3>
                  <p className="text-[10px] text-slate-400">Scan merchant or contact QR code instantly</p>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => {
                  setUpiId('merchant.techstore@upi');
                  setRecipientName('TechStore Central');
                  setAmount(129.99);
                }}
                className="px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold hover:bg-cyan-500/30"
              >
                Simulate QR Camera Scan
              </button>
            </div>
          )}

          <form onSubmit={handleTransferSubmit} className="space-y-4">
            {/* Account Selection */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Debit From Account</label>
              <select
                value={selectedAccountId}
                onChange={(e) => setSelectedAccountId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
              >
                {accounts.map(acc => (
                  <option key={acc.id} value={acc.id} className="bg-slate-900 text-slate-100">
                    {acc.holderName} — {acc.accountType} (${acc.balance.toLocaleString()})
                  </option>
                ))}
              </select>
            </div>

            {/* Recipient Input */}
            {tab === 'UPI_QR' ? (
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">VPA / UPI Handle</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="e.g. user@fincore or merchant@upi"
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-sm font-mono"
                  required
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Beneficiary Name</label>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Account Number / IBAN</label>
                  <input
                    type="text"
                    value={recipientAccount}
                    onChange={(e) => setRecipientAccount(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl glass-input text-sm font-mono"
                    required
                  />
                </div>
              </div>
            )}

            {/* Amount & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Transfer Amount (USD)</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl glass-input text-sm font-bold text-emerald-400"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Payment Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
                >
                  <option value="TRANSFERS">Direct Transfer</option>
                  <option value="SHOPPING">Shopping / Retail</option>
                  <option value="DINING">Dining & Hospitality</option>
                  <option value="UTILITIES">Bills & Utilities</option>
                  <option value="TRAVEL">Travel & Logistics</option>
                  <option value="INVESTMENTS">Investment Allocation</option>
                </select>
              </div>
            </div>

            {/* Simulation Controls for Testing AI Fraud Engine */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>AI Fraud Engine Simulator Parameters</span>
                </span>
                <span className="text-[10px] text-purple-300">XGBoost Scoring</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Origin Geo Location</label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl glass-input text-xs"
                  >
                    <option value="New York, US">New York, US (Verified)</option>
                    <option value="London, UK">London, UK (Normal FX)</option>
                    <option value="Kyiv, UA (High Risk)">Kyiv, UA (Geo-Velocity Mismatch)</option>
                    <option value="Unknown VPN Proxy">Unknown VPN / Proxy IP</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Device Telemetry</label>
                  <select
                    value={deviceIp}
                    onChange={(e) => setDeviceIp(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl glass-input text-xs"
                  >
                    <option value="Standard Verified Device">Registered Mobile Hardware</option>
                    <option value="DEV-UNKNOWN-889X">DEV-UNKNOWN-889X (Unbound Device)</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-sm shadow-glow-emerald flex items-center justify-center space-x-2 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Execute Transfer with AI Pre-Screening</span>
            </button>
          </form>

          {/* Fraud Result Alert Box */}
          {fraudResult && (
            <div className={`p-4 rounded-2xl border ${
              fraudResult.isFlagged 
                ? 'bg-red-950/30 border-red-500/40 text-red-300' 
                : 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
            } space-y-2 animate-in fade-in`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {fraudResult.isFlagged ? <AlertTriangle className="w-5 h-5 text-red-400" /> : <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                  <span className="font-bold text-sm">
                    {fraudResult.isFlagged ? 'AI FRAUD WARNING: Transaction Intercepted' : 'AI Safety Clearance Approved'}
                  </span>
                </div>
                <span className={`px-2 py-0.5 text-xs font-extrabold rounded-full ${
                  fraudResult.isFlagged ? 'bg-red-500/30 text-red-200' : 'bg-emerald-500/30 text-emerald-200'
                }`}>
                  Risk Score: {fraudResult.riskScore}/100
                </span>
              </div>

              <div className="text-xs space-y-1">
                {fraudResult.reasons.map((r, i) => (
                  <p key={i} className="flex items-start space-x-1.5">
                    <span>•</span>
                    <span>{r}</span>
                  </p>
                ))}
              </div>
            </div>
          )}

          {txSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Payment processed successfully! Digital receipt generated in ledger.</span>
            </div>
          )}
        </div>

        {/* International FX Calculator & Quick Transfer Cards */}
        <div className="space-y-6">
          <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-4">
            <div className="flex items-center space-x-2 text-cyan-400">
              <Globe className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-100">International FX Calculator</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Source Amount (USD)</label>
                <input
                  type="number"
                  value={fxSourceAmount}
                  onChange={(e) => setFxSourceAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl glass-input font-bold text-slate-100"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Target Currency</label>
                <select
                  value={fxTargetCurrency}
                  onChange={(e) => setFxTargetCurrency(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-slate-100 font-semibold"
                >
                  <option value="EUR">Euro (EUR)</option>
                  <option value="GBP">British Pound (GBP)</option>
                  <option value="INR">Indian Rupee (INR)</option>
                  <option value="JPY">Japanese Yen (JPY)</option>
                </select>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-slate-400">Real-Time Mid-Market Conversion</span>
                <div className="text-xl font-extrabold text-cyan-400">
                  {(fxSourceAmount * (fxRates[fxTargetCurrency] || 1)).toLocaleString()} {fxTargetCurrency}
                </div>
                <span className="text-[10px] text-slate-500">1 USD = {fxRates[fxTargetCurrency]} {fxTargetCurrency}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
