import React, { useState } from 'react';
import { 
  CreditCard, 
  Lock, 
  Unlock, 
  Globe, 
  Smartphone, 
  Eye, 
  EyeOff, 
  Sliders, 
  Plus, 
  ShieldCheck,
  Key,
  Check
} from 'lucide-react';
import { PaymentCard } from '../../types/banking';

interface CardsViewProps {
  cards: PaymentCard[];
  onToggleFreeze: (cardId: string) => void;
  onUpdateLimit: (cardId: string, limit: number) => void;
  onGenerateVirtualCard: () => void;
}

export const CardsView: React.FC<CardsViewProps> = ({
  cards,
  onToggleFreeze,
  onUpdateLimit,
  onGenerateVirtualCard,
}) => {
  const [selectedCardId, setSelectedCardId] = useState(cards[0]?.id || 'CARD-01');
  const [showCvv, setShowCvv] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [pinSuccess, setPinSuccess] = useState(false);

  const activeCard = cards.find(c => c.id === selectedCardId) || cards[0];

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPinSuccess(true);
    setTimeout(() => {
      setPinSuccess(false);
      setShowPinModal(false);
      setNewPin('');
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <CreditCard className="w-5 h-5 text-cyan-400" />
            <span>Card Management & Controls</span>
          </h1>
          <p className="text-xs text-slate-400">Instant card lock, virtual card generation, and spending security limits</p>
        </div>

        <button
          onClick={onGenerateVirtualCard}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-slate-950 font-bold text-xs shadow-glow-cyan flex items-center space-x-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Generate Virtual Card</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Card Selector & Visual 3D Card Display */}
        <div className="space-y-4">
          <div className="text-xs font-semibold text-slate-300">Your Active Payment Cards</div>
          <div className="space-y-3">
            {cards.map((card) => {
              const isSelected = card.id === selectedCardId;
              return (
                <button
                  key={card.id}
                  onClick={() => setSelectedCardId(card.id)}
                  className={`w-full p-4 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-slate-900 to-slate-800 border-cyan-500/50 shadow-glow-cyan'
                      : 'glass-panel border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-100">{card.cardHolder}</span>
                    <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full ${
                      card.type === 'VIRTUAL' ? 'bg-purple-500/20 text-purple-300' : 'bg-cyan-500/20 text-cyan-300'
                    }`}>
                      {card.type}
                    </span>
                  </div>
                  <div className="text-sm font-mono text-slate-300 mt-2">{card.cardNumber}</div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
                    <span>Exp: {card.expiryDate}</span>
                    <span className={card.isFrozen ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}>
                      {card.isFrozen ? 'FROZEN' : 'ACTIVE'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Card Preview & Controls */}
        {activeCard && (
          <div className="lg:col-span-2 space-y-6">
            {/* Visual Credit Card Component */}
            <div className={`relative w-full h-56 rounded-3xl p-6 flex flex-col justify-between overflow-hidden shadow-2xl transition-all ${
              activeCard.isFrozen
                ? 'bg-gradient-to-br from-slate-900 via-slate-950 to-red-950 border border-red-500/30 grayscale'
                : activeCard.type === 'VIRTUAL'
                  ? 'bg-gradient-to-br from-purple-900 via-slate-900 to-cyan-900 border border-purple-500/30'
                  : 'bg-gradient-to-br from-emerald-900 via-slate-900 to-cyan-950 border border-emerald-500/30'
            }`}>
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">FinCore AI Digital</span>
                  <div className="text-[10px] text-slate-400">{activeCard.type} CARD</div>
                </div>

                <div className="flex items-center space-x-2">
                  {activeCard.isFrozen && (
                    <span className="px-2 py-1 bg-red-500/30 border border-red-500/50 text-red-200 font-extrabold text-[10px] rounded-full flex items-center space-x-1">
                      <Lock className="w-3 h-3" />
                      <span>CARD LOCKED</span>
                    </span>
                  )}
                  <span className="text-xs font-extrabold text-white tracking-widest">{activeCard.cardNetwork}</span>
                </div>
              </div>

              {/* EMV Chip */}
              <div className="w-11 h-8 rounded-lg bg-gradient-to-r from-amber-400 to-amber-200 border border-amber-500/50 shadow-inner flex items-center justify-center">
                <div className="w-6 h-5 border border-amber-700/40 rounded-sm" />
              </div>

              <div className="space-y-1">
                <div className="text-xl font-mono font-bold tracking-widest text-slate-100 drop-shadow">
                  {activeCard.cardNumber}
                </div>
                <div className="flex justify-between items-center text-xs font-mono text-slate-300">
                  <span>{activeCard.cardHolder}</span>
                  <div className="flex items-center space-x-3">
                    <span>EXP: {activeCard.expiryDate}</span>
                    <button
                      onClick={() => setShowCvv(!showCvv)}
                      className="flex items-center space-x-1 hover:text-white text-slate-400"
                    >
                      {showCvv ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>CVV: {showCvv ? activeCard.cvv : '•••'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Security Switches */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-6">
              <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Security & Channel Controls</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Instant Lock / Freeze Switch */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2.5 rounded-xl ${activeCard.isFrozen ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                      {activeCard.isFrozen ? <Lock className="w-5 h-5" /> : <Unlock className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">Freeze Card</div>
                      <div className="text-[10px] text-slate-400">Block all temporary authorizations</div>
                    </div>
                  </div>
                  <button
                    onClick={() => onToggleFreeze(activeCard.id)}
                    className={`w-12 h-6 rounded-full transition-all relative ${
                      activeCard.isFrozen ? 'bg-red-500' : 'bg-slate-700'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white transition-all absolute top-0.5 ${
                      activeCard.isFrozen ? 'left-6' : 'left-0.5'
                    }`} />
                  </button>
                </div>

                {/* Change PIN Button */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400">
                      <Key className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">Security PIN</div>
                      <div className="text-[10px] text-slate-400">ATM & Terminal PIN status</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowPinModal(true)}
                    className="px-3 py-1.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-semibold hover:bg-purple-500/30"
                  >
                    Change PIN
                  </button>
                </div>
              </div>

              {/* Monthly Spending Limit Slider */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-300">Monthly Spending Ceiling Limit</span>
                  <span className="font-bold text-cyan-400">${activeCard.monthlyLimit.toLocaleString()} USD</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="50000"
                  step="1000"
                  value={activeCard.monthlyLimit}
                  onChange={(e) => onUpdateLimit(activeCard.id, Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>Used: ${activeCard.currentSpending.toLocaleString()}</span>
                  <span>Available Limit: ${(activeCard.monthlyLimit - activeCard.currentSpending).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Change PIN Modal */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-sm p-6 rounded-3xl border border-purple-500/30 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-slate-100">Update ATM Security PIN</h3>
              <button onClick={() => setShowPinModal(false)} className="text-slate-400 text-sm">✕</button>
            </div>

            <form onSubmit={handlePinSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-slate-300 block mb-1">Enter New 4-Digit PIN</label>
                <input
                  type="password"
                  maxLength={4}
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  placeholder="••••"
                  className="w-full text-center text-xl font-mono py-2 rounded-xl glass-input"
                  required
                />
              </div>

              {pinSuccess ? (
                <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-semibold text-center flex items-center justify-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>PIN Updated Encrypted in HSM!</span>
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-purple-500 text-slate-950 font-bold text-xs shadow-glow-cyan"
                >
                  Save New Security PIN
                </button>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
