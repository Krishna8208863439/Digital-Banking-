import React, { useState } from 'react';
import { ScanLine, CheckCircle2, AlertCircle, FileText, Sparkles, Upload, Eye } from 'lucide-react';
import { simulateOcrScan, ScanResult } from '../../services/ocrScannerEngine';
import { KycDocument } from '../../types/banking';

interface OcrKycViewProps {
  onAddKycDoc: (doc: KycDocument) => void;
}

export const OcrKycView: React.FC<OcrKycViewProps> = ({ onAddKycDoc }) => {
  const [selectedType, setSelectedType] = useState<'PASSPORT' | 'NATIONAL_ID' | 'CHEQUE' | 'UTILITY_BILL'>('PASSPORT');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);

  const handleRunScan = () => {
    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      const res = simulateOcrScan(selectedType);
      setScanResult(res);
      setIsScanning(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <ScanLine className="w-5 h-5 text-cyan-400 animate-pulse-glow" />
            <span>AI OCR Digital KYC & Document Processing</span>
          </h1>
          <p className="text-xs text-slate-400">Automated extraction for Passports, National IDs, Cheques, and Bank Statements</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scanner Control & Canvas Simulation */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-5">
          <h2 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Document Target Selection</span>
          </h2>

          <div className="grid grid-cols-2 gap-3 text-xs">
            {(['PASSPORT', 'NATIONAL_ID', 'CHEQUE', 'UTILITY_BILL'] as const).map(type => (
              <button
                key={type}
                onClick={() => { setSelectedType(type); setScanResult(null); }}
                className={`p-3 rounded-2xl border font-bold transition-all ${
                  selectedType === type
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-glow-cyan'
                    : 'glass-panel border-white/10 text-slate-400 hover:text-slate-200'
                }`}
              >
                {type.replace('_', ' ')}
              </button>
            ))}
          </div>

          {/* Interactive Document Viewport Simulator */}
          <div className="relative w-full h-64 rounded-2xl bg-slate-950 border-2 border-dashed border-cyan-500/30 flex flex-col items-center justify-center overflow-hidden p-4">
            {isScanning ? (
              <div className="flex flex-col items-center space-y-3">
                <div className="w-12 h-12 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin" />
                <span className="text-xs font-bold text-cyan-300">Extracting Canvas Text & OCR MRZ Code...</span>
              </div>
            ) : scanResult ? (
              <div className="relative w-full h-full bg-slate-900/80 rounded-xl p-4 border border-cyan-500/40">
                <div className="text-xs font-bold text-slate-200 mb-2 uppercase tracking-wider">
                  Target Canvas Preview ({selectedType})
                </div>

                {/* Bounding Box Overlays */}
                {scanResult.boundingBoxes.map((box, idx) => (
                  <div
                    key={idx}
                    className="absolute border-2 border-emerald-400 bg-emerald-500/10 rounded px-1 text-[9px] font-mono font-bold text-emerald-300 animate-pulse"
                    style={{
                      left: `${box.x}%`,
                      top: `${box.y}%`,
                      width: `${box.width}%`,
                      height: `${box.height}%`,
                    }}
                  >
                    {box.label}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center space-y-2">
                <Upload className="w-8 h-8 text-cyan-400 mx-auto animate-bounce" />
                <div className="text-xs font-bold text-slate-200">Drag & Drop Document Image or Click Below</div>
                <div className="text-[10px] text-slate-400">Supported: JPG, PNG, PDF (Up to 15MB)</div>
              </div>
            )}
          </div>

          <button
            onClick={handleRunScan}
            disabled={isScanning}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold text-sm shadow-glow-cyan flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
          >
            <ScanLine className="w-4 h-4" />
            <span>{isScanning ? 'Scanning in progress...' : 'Execute Live OCR Analysis'}</span>
          </button>
        </div>

        {/* Extracted Telemetry JSON & Verification */}
        {scanResult && (
          <div className="glass-panel p-6 rounded-3xl border border-emerald-500/30 space-y-5 animate-in fade-in">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-slate-100">Extracted JSON OCR Key-Values</h3>
              </div>
              <span className="px-2.5 py-1 text-xs font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full">
                Confidence: {scanResult.confidence}%
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 font-mono text-xs text-emerald-300 space-y-2 border border-white/10 overflow-x-auto">
              <pre>{JSON.stringify(scanResult.extractedData, null, 2)}</pre>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-emerald-300 text-xs space-y-1">
              <span className="font-bold block">KYC Verification Clearance Passed</span>
              <p className="text-[11px] text-slate-300">
                Name and Address matched against government registry with zero discrepancies.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
