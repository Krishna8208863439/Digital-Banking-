import React, { useState } from 'react';
import { Watch, X, ShieldAlert, Wifi, QrCode, CheckCircle2 } from 'lucide-react';
import { BankAccount } from '../../types/banking';

interface WearableWatchSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
  accounts: BankAccount[];
}

export const WearableWatchSimulator: React.FC<WearableWatchSimulatorProps> = ({
  isOpen,
  onClose,
  accounts
}) => {
  const [activeTab, setActiveTab] = useState<'BAL' | 'PAY' | 'ALERT'>('BAL');
  const [payDone, setPayDone] = useState(false);

  if (!isOpen) return null;

  const primaryAcc = accounts[0] || { balance: 84950.50 };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative flex flex-col items-center animate-in zoom-in-95">
        {/* Watch Body Outer Frame */}
        <div className="relative w-72 h-88 rounded-[50px] bg-slate-900 border-4 border-slate-700 p-4 shadow-2xl flex flex-col items-center justify-between border-cyan-500/40">
          {/* Top Crown Strap Connector */}
          <div className="absolute -top-6 w-32 h-6 bg-slate-800 rounded-t-xl border-t border-slate-600" />
          
          {/* Watch Screen Display */}
          <div className="w-full h-full rounded-[38px] bg-black p-4 flex flex-col justify-between text-slate-100 relative overflow-hidden border border-white/10">
            {/* Top Watch Status Bar */}
            <div className="flex justify-between items-center text-[10px] text-cyan-400 font-mono">
              <span>09:41 AM</span>
              <div className="flex items-center space-x-1">
                <Wifi className="w-3 h-3 text-emerald-400" />
                <span>NFC</span>
              </div>
            </div>

            {/* Main Watch UI Views */}
            {activeTab === 'BAL' && (
              <div className="text-center space-y-2 my-auto">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest block">FinCore Smart Pay</span>
                <div className="text-2xl font-extrabold text-emerald-400">
                  ${primaryAcc.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
                <span className="text-[9px] text-slate-400 block">Tap-to-Pay Ready</span>
              </div>
            )}

            {activeTab === 'PAY' && (
              <div className="text-center space-y-2 my-auto">
                {payDone ? (
                  <div className="space-y-1">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
                    <div className="text-xs font-bold text-emerald-300">NFC Payment Complete</div>
                    <span className="text-[10px] text-slate-400">$24.50 Debited</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <QrCode className="w-12 h-12 text-cyan-400 mx-auto" />
                    <button
                      onClick={() => setPayDone(true)}
                      className="px-3 py-1 bg-cyan-500 text-slate-950 font-bold text-[10px] rounded-full"
                    >
                      Tap Terminal
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'ALERT' && (
              <div className="text-center space-y-1 my-auto p-2 bg-red-950/40 rounded-2xl border border-red-500/40">
                <ShieldAlert className="w-6 h-6 text-red-400 mx-auto animate-bounce" />
                <div className="text-[11px] font-bold text-red-300">Fraud Alert</div>
                <div className="text-[9px] text-slate-300">$48,500 Wire Attempt</div>
              </div>
            )}

            {/* Bottom Watch Navigation Bar */}
            <div className="flex justify-around items-center pt-2 border-t border-white/10 text-[10px]">
              <button onClick={() => { setActiveTab('BAL'); setPayDone(false); }} className={activeTab === 'BAL' ? 'text-emerald-400 font-bold' : 'text-slate-500'}>Balance</button>
              <button onClick={() => { setActiveTab('PAY'); setPayDone(false); }} className={activeTab === 'PAY' ? 'text-cyan-400 font-bold' : 'text-slate-500'}>NFC Pay</button>
              <button onClick={() => setActiveTab('ALERT')} className={activeTab === 'ALERT' ? 'text-red-400 font-bold' : 'text-slate-500'}>Alerts</button>
            </div>
          </div>

          {/* Bottom Strap Connector */}
          <div className="absolute -bottom-6 w-32 h-6 bg-slate-800 rounded-b-xl border-b border-slate-600" />
        </div>

        <button
          onClick={onClose}
          className="mt-8 px-4 py-2 rounded-xl glass-panel text-xs font-semibold text-slate-300 hover:text-white"
        >
          Close Wearable Simulator
        </button>
      </div>
    </div>
  );
};
