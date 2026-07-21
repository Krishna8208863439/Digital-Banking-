import React, { useState } from 'react';
import { Receipt, Zap, Droplet, Flame, Wifi, ShieldCheck, CheckCircle2, Download, Plus } from 'lucide-react';
import { BillPayable } from '../../types/banking';

interface BillPaymentsViewProps {
  bills: BillPayable[];
  onPayBill: (billId: string) => void;
}

export const BillPaymentsView: React.FC<BillPaymentsViewProps> = ({ bills, onPayBill }) => {
  const [paidIds, setPaidIds] = useState<string[]>([]);

  const handlePayClick = (id: string) => {
    onPayBill(id);
    setPaidIds(prev => [...prev, id]);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'ELECTRICITY': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'WATER': return <Droplet className="w-5 h-5 text-cyan-400" />;
      case 'GAS': return <Flame className="w-5 h-5 text-red-400" />;
      default: return <Wifi className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <Receipt className="w-5 h-5 text-amber-400" />
            <span>Bill Payments & Utilities Auto-Pay</span>
          </h1>
          <p className="text-xs text-slate-400">Automated BBPS integration, instant receipts, and standing instructions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {bills.map((bill) => {
          const isPaid = bill.status === 'PAID' || paidIds.includes(bill.id);

          return (
            <div key={bill.id} className="glass-panel p-5 rounded-3xl border border-white/10 space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                    {getCategoryIcon(bill.billerCategory)}
                  </div>
                  <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full ${
                    isPaid ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {isPaid ? 'PAID' : 'DUE'}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-100">{bill.billerName}</h3>
                <span className="text-[10px] font-mono text-slate-400 block mt-0.5">Consumer ID: {bill.consumerId}</span>

                <div className="my-4">
                  <span className="text-[10px] text-slate-400">Amount Due</span>
                  <div className="text-2xl font-extrabold text-slate-100">${bill.amountDue.toFixed(2)}</div>
                  <span className="text-[10px] text-slate-400">Due Date: {bill.dueDate}</span>
                </div>
              </div>

              <div>
                {isPaid ? (
                  <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center justify-between">
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Payment Completed</span>
                    </div>
                    <button className="text-slate-300 hover:text-white p-1" title="Download Receipt PDF">
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handlePayClick(bill.id)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-xs shadow-glow-emerald transition-all"
                  >
                    Pay ${bill.amountDue.toFixed(2)} Now
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
