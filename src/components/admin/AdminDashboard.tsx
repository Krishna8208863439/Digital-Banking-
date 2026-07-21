import React, { useState } from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  Users, 
  Activity, 
  FileCheck, 
  Lock, 
  ShieldCheck,
  Search,
  Check,
  X
} from 'lucide-react';
import { FraudAlert, UserRole } from '../../types/banking';

interface AdminDashboardProps {
  fraudAlerts: FraudAlert[];
  onResolveAlert: (alertId: string) => void;
  currentRole: UserRole;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  fraudAlerts,
  onResolveAlert,
  currentRole
}) => {
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');

  const filteredAlerts = fraudAlerts.filter(a => {
    if (filterSeverity === 'ALL') return true;
    return a.severity === filterSeverity;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-red-400 mb-1">
            <ShieldAlert className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Bank Operations & Governance Console</span>
          </div>
          <h1 className="text-xl font-bold text-slate-100">
            Fraud Sentinel & Compliance Operations
          </h1>
          <p className="text-xs text-slate-400">Monitoring level: <span className="text-cyan-400 font-semibold">{currentRole}</span></p>
        </div>

        {/* Severity Filter Pills */}
        <div className="flex items-center p-1 rounded-2xl glass-panel border border-white/10 space-x-1">
          {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM'].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                filterSeverity === sev ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'text-slate-400 hover:text-white'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Operational Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-red-500/30 bg-red-950/10">
          <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
            <span>Active Fraud Incidents</span>
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-bold text-red-400">{fraudAlerts.length} Critical</div>
          <span className="text-[10px] text-slate-400">XGBoost & Isolation Forest Engine</span>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-emerald-500/30">
          <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
            <span>PCI DSS 4.0 Compliance</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400">100% Passed</div>
          <span className="text-[10px] text-slate-400">AES-256 Encryption Active</span>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-cyan-500/30">
          <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
            <span>Daily Ledger Volume</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-slate-100">$4.82 Million</div>
          <span className="text-[10px] text-slate-400">14,290 Transactions / Day</span>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-purple-500/30">
          <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
            <span>KYC Verification Queue</span>
            <FileCheck className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-purple-300">0 Pending</div>
          <span className="text-[10px] text-slate-400">100% Automated OCR Clearance</span>
        </div>
      </div>

      {/* Fraud Alert Incident Board */}
      <div className="glass-panel p-6 rounded-3xl border border-red-500/30 space-y-4">
        <h2 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
          <ShieldAlert className="w-4 h-4 text-red-400" />
          <span>Real-Time Anomaly & AML Incident Board</span>
        </h2>

        <div className="space-y-3">
          {filteredAlerts.map((alert) => (
            <div key={alert.id} className="p-4 rounded-2xl bg-slate-900 border border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full ${
                    alert.severity === 'CRITICAL' ? 'bg-red-500/30 text-red-300 border border-red-500/50' : 'bg-amber-500/30 text-amber-300'
                  }`}>
                    {alert.severity} ({alert.riskScore}/100)
                  </span>
                  <span className="text-xs font-bold text-slate-200">{alert.customerName}</span>
                  <span className="text-xs text-slate-400">• TXN ID: {alert.transactionId}</span>
                </div>

                <p className="text-xs text-slate-300 font-mono">{alert.flaggedReason}</p>
                <div className="text-[10px] text-slate-400 flex items-center space-x-3">
                  <span>IP: {alert.ipAddress}</span>
                  <span>Amount: ${alert.amount.toLocaleString()}</span>
                  <span>Trigger: {alert.ruleTriggered}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onResolveAlert(alert.id)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/30 flex items-center space-x-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Dismiss Alert</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
