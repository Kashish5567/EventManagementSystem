import React, { useState } from 'react';
import { X, QrCode, CheckCircle2, AlertCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ActivityEvent } from '../../types';

interface ScanQrModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeEvents: ActivityEvent[];
}

export const ScanQrModal: React.FC<ScanQrModalProps> = ({
  isOpen,
  onClose,
  activeEvents,
}) => {
  const { currentUser, markAttendanceQR, registrations } = useApp();
  const [selectedEventId, setSelectedEventId] = useState<string>(
    activeEvents[0]?.id || 'evt-nss-001'
  );
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<{
    status: 'idle' | 'success' | 'error';
    message: string;
    hours?: number;
  }>({ status: 'idle', message: '' });

  if (!isOpen) return null;

  const handleSimulateScan = (eventId: string) => {
    setIsScanning(true);
    setScanResult({ status: 'idle', message: '' });

    setTimeout(() => {
      setIsScanning(false);
      const res = markAttendanceQR(eventId, `QR-TOKEN-ACTIVE-${eventId}`);
      if (res.success) {
        setScanResult({
          status: 'success',
          message: res.message,
          hours: res.hours,
        });
      } else {
        setScanResult({
          status: 'error',
          message: res.message,
        });
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-slate-900 p-5 text-white text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <h3 className="font-display text-lg font-bold">
            Scan Attendance QR Code
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Hold your camera over the organizer&apos;s live QR screen
          </p>
        </div>

        {/* Viewfinder Camera Simulation */}
        <div className="p-6 bg-slate-950 flex flex-col items-center justify-center text-center relative min-h-[280px]">
          
          {/* Target Event Selector */}
          <div className="w-full max-w-xs mb-4">
            <label className="text-[11px] font-bold text-slate-300 block mb-1 text-left">
              Select Current Active Activity:
            </label>
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="w-full text-xs font-semibold px-3 py-2 bg-slate-800 text-white border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              {activeEvents.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.organization} • {ev.title}
                </option>
              ))}
            </select>
          </div>

          {/* Optical Scanner Frame */}
          <div className="relative w-52 h-52 border-2 border-dashed border-emerald-400/80 rounded-2xl flex items-center justify-center overflow-hidden bg-slate-900/70 shadow-inner">
            
            {/* Animated Laser line */}
            {isScanning && (
              <div className="absolute left-0 right-0 h-1 bg-emerald-400 shadow-[0_0_15px_#34d399] animate-bounce duration-700"></div>
            )}

            {scanResult.status === 'success' ? (
              <div className="p-4 space-y-2 text-center animate-in zoom-in duration-200">
                <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
                <span className="font-display font-extrabold text-sm text-emerald-300 block">
                  Attendance Recorded!
                </span>
                <span className="text-xs text-slate-300 font-bold block">
                  +{scanResult.hours} Volunteer Hours
                </span>
              </div>
            ) : scanResult.status === 'error' ? (
              <div className="p-4 space-y-2 text-center animate-in zoom-in duration-200">
                <AlertCircle className="w-14 h-14 text-rose-400 mx-auto" />
                <span className="font-display font-bold text-xs text-rose-300 block">
                  Verification Failed
                </span>
                <span className="text-[11px] text-slate-300 block leading-tight">
                  {scanResult.message}
                </span>
              </div>
            ) : (
              <div className="space-y-2 p-4">
                <QrCode className="w-16 h-16 text-slate-600 mx-auto opacity-80" />
                <span className="text-xs text-slate-400 block font-medium">
                  {isScanning ? 'Decoding Token Hash...' : 'Align QR code within box'}
                </span>
              </div>
            )}

            {/* Corner Brackets */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-emerald-400"></div>
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-emerald-400"></div>
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-emerald-400"></div>
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-emerald-400"></div>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-4">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Encrypted Token Verification Active</span>
          </div>
        </div>

        {/* Action button */}
        <div className="p-6 bg-white space-y-3">
          {scanResult.status === 'success' ? (
            <button
              onClick={onClose}
              className="w-full py-3 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors cursor-pointer"
            >
              Done & View Updated Hours
            </button>
          ) : (
            <button
              onClick={() => handleSimulateScan(selectedEventId)}
              disabled={isScanning}
              className="w-full py-3 text-xs font-bold text-white bg-[#1E3A5F] hover:bg-[#152a45] disabled:opacity-50 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <QrCode className="w-4 h-4" />
              <span>{isScanning ? 'Verifying QR Session...' : 'Scan Active Event QR Code'}</span>
            </button>
          )}

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-600 space-y-1">
            <div className="font-bold text-slate-800">Verification Steps:</div>
            <div>✓ Validates student registration status</div>
            <div>✓ Verifies active event session timestamp</div>
            <div>✓ Prevents duplicate check-in tokens</div>
          </div>
        </div>

      </div>
    </div>
  );
};
