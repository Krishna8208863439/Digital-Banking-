import React, { useState } from 'react';
import { Wallet, ShieldCheck, X, Check, Lock, Sparkles, Fingerprint } from 'lucide-react';

interface IdentityWalletProps {
  isOpen: boolean;
  onClose: () => void;
}

export const IdentityWallet: React.FC<IdentityWalletProps> = ({ isOpen, onClose }) => {
  const [biometricVerified, setBiometricVerified] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-panel w-full max-w-md p-6 rounded-3xl border border-cyan-500/30 space-y-6 animate-in zoom-in-95">
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <div className="flex items-center space-x-2 text-cyan-400">
            <Wallet className="w-5 h-5" />
            <h2 className="text-base font-bold text-slate-100">Digital Identity & WebAuthn Wallet</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-sm">✕</button>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-cyan-500/20 text-cyan-400">
                <Fingerprint className="w-6 h-6 animate-pulse-glow" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-100">WebAuthn Passkey Status</h3>
                <p className="text-[10px] text-slate-400">Hardware TPM / Secure Enclave Registered</p>
              </div>
            </div>
            <button
              onClick={() => setBiometricVerified(true)}
              className="px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold hover:bg-cyan-500/30"
            >
              Verify FaceID
            </button>
          </div>

          {biometricVerified && (
            <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Biometric Passkey Verified via Secure Element!</span>
            </div>
          )}

          {/* Verifiable Credentials List */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-300 block">Verifiable Financial Credentials</span>
            
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center text-xs">
              <div>
                <div className="font-semibold text-slate-200">KYC Verified DID Credential</div>
                <div className="text-[10px] text-slate-400">did:fincore:usr_8920192</div>
              </div>
              <span className="text-[10px] font-bold text-emerald-400">VALID</span>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center text-xs">
              <div>
                <div className="font-semibold text-slate-200">Tier-1 Credit Rating Proof</div>
                <div className="text-[10px] text-slate-400">Score: 785 (Zero Knowledge Proof)</div>
              </div>
              <span className="text-[10px] font-bold text-cyan-400">VERIFIED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
