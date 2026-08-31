import React, { useState } from 'react';
import { X, QrCode, Camera, CheckCircle2, ShieldCheck, RefreshCw } from 'lucide-react';

interface QrScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanSuccess: (certId: string) => void;
}

export const QrScannerModal: React.FC<QrScannerModalProps> = ({
  isOpen,
  onClose,
  onScanSuccess,
}) => {
  const [scanning, setScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState<string | null>(null);

  if (!isOpen) return null;

  const simulateScan = (certId: string) => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setScannedResult(certId);
      setTimeout(() => {
        onScanSuccess(certId);
        onClose();
      }, 600);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden relative">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/50 text-white hover:bg-black/80 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Viewfinder Header */}
        <div className="bg-slate-900 p-5 text-white text-center relative overflow-hidden">
          <h3 className="font-display text-lg font-bold">
            Scan Certificate QR Code
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Align camera viewfinder over the QR code on the certificate
          </p>
        </div>

        {/* Camera Viewfinder Area */}
        <div className="p-6 bg-slate-950 flex flex-col items-center justify-center text-center relative min-h-[280px]">
          
          {/* Viewfinder Frame */}
          <div className="relative w-52 h-52 border-2 border-dashed border-emerald-400/80 rounded-2xl flex items-center justify-center overflow-hidden bg-slate-900/60 shadow-inner">
            
            {/* Animated Laser Scanning Line */}
            {scanning && (
              <div className="absolute left-0 right-0 h-1 bg-emerald-400 shadow-[0_0_12px_#34d399] animate-bounce duration-700"></div>
            )}

            {scannedResult ? (
              <div className="p-4 text-center space-y-2 animate-in zoom-in duration-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <span className="font-mono text-xs font-bold text-emerald-300 block">
                  {scannedResult}
                </span>
                <span className="text-[10px] text-slate-300 block">
                  Verifying Cryptographic Hash...
                </span>
              </div>
            ) : (
              <div className="space-y-3 p-4">
                <QrCode className="w-16 h-16 text-slate-600 mx-auto opacity-70" />
                <span className="text-xs text-slate-400 block font-medium">
                  {scanning ? 'Detecting Barcode...' : 'Camera Optical Sensor Active'}
                </span>
              </div>
            )}

            {/* Corner Bracket Overlays */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-emerald-400"></div>
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-emerald-400"></div>
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-emerald-400"></div>
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-emerald-400"></div>
          </div>

          <p className="text-[11px] text-slate-400 mt-4">
            Supports Standard 2D QR, Micro-QR & Aztec Codes
          </p>
        </div>

        {/* Quick Simulated Trigger Buttons */}
        <div className="p-5 bg-white space-y-3">
          <span className="text-xs font-bold text-slate-700 block">
            Simulate Scanning Sample Certificate:
          </span>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => simulateScan('NSS-2026-00452')}
              disabled={scanning}
              className="px-3 py-2 text-xs font-semibold text-[#1E3A5F] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors cursor-pointer text-center"
            >
              Scan NSS-2026-00452
            </button>

            <button
              onClick={() => simulateScan('NCC-2026-00189')}
              disabled={scanning}
              className="px-3 py-2 text-xs font-semibold text-[#1E3A5F] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors cursor-pointer text-center"
            >
              Scan NCC-2026-00189
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
