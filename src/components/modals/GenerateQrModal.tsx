import React, { useState, useEffect } from 'react';
import { X, QrCode, Clock, Users, RefreshCw, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';
import { ActivityEvent } from '../../types';

interface GenerateQrModalProps {
  event: ActivityEvent | null;
  isOpen: boolean;
  onClose: () => void;
  presentCount: number;
}

export const GenerateQrModal: React.FC<GenerateQrModalProps> = ({
  event,
  isOpen,
  onClose,
  presentCount,
}) => {
  const [timeLeft, setTimeLeft] = useState(585); // 09:45 seconds
  const [tokenVersion, setTokenVersion] = useState(1);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setTokenVersion((v) => v + 1);
          return 600; // Reset to 10:00
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen || !event) return null;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const totalRegistered = event.registeredCount || 72;
  const present = presentCount || event.attendedCount || 42;
  const absent = Math.max(0, totalRegistered - present);
  const attendanceRate = Math.round((present / totalRegistered) * 100) || 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-[#1E3A5F] p-6 text-white text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            LIVE ATTENDANCE QR SESSION ACTIVE
          </div>

          <h3 className="font-display text-xl font-extrabold text-white line-clamp-1">
            {event.title}
          </h3>
          <p className="text-xs text-blue-200 mt-0.5">
            {event.organization} Wing • {event.venue}
          </p>
        </div>

        {/* QR Display Area */}
        <div className="p-6 text-center flex flex-col items-center bg-slate-50 border-b border-slate-200">
          
          {/* QR Container */}
          <div className="relative p-5 bg-white rounded-2xl border-2 border-slate-200 shadow-md">
            
            {/* SVG Visual QR Code */}
            <svg viewBox="0 0 200 200" className="w-52 h-52 text-slate-900">
              {/* Corner position markers */}
              <rect x="10" y="10" width="50" height="50" fill="#1E3A5F" rx="8" />
              <rect x="20" y="20" width="30" height="30" fill="white" rx="4" />
              <rect x="26" y="26" width="18" height="18" fill="#1E3A5F" rx="2" />

              <rect x="140" y="10" width="50" height="50" fill="#1E3A5F" rx="8" />
              <rect x="150" y="20" width="30" height="30" fill="white" rx="4" />
              <rect x="156" y="26" width="18" height="18" fill="#1E3A5F" rx="2" />

              <rect x="10" y="140" width="50" height="50" fill="#1E3A5F" rx="8" />
              <rect x="20" y="150" width="30" height="30" fill="white" rx="4" />
              <rect x="26" y="156" width="18" height="18" fill="#1E3A5F" rx="2" />

              {/* Data matrix pattern */}
              <g fill="#1E3A5F">
                <rect x="70" y="20" width="12" height="12" rx="2" />
                <rect x="90" y="20" width="12" height="12" rx="2" />
                <rect x="110" y="20" width="12" height="12" rx="2" />
                <rect x="70" y="40" width="12" height="12" rx="2" />
                <rect x="110" y="40" width="12" height="12" rx="2" />
                <rect x="70" y="60" width="12" height="12" rx="2" />
                <rect x="90" y="60" width="12" height="12" rx="2" />
                <rect x="110" y="60" width="12" height="12" rx="2" />

                <rect x="20" y="70" width="12" height="12" rx="2" />
                <rect x="40" y="70" width="12" height="12" rx="2" />
                <rect x="20" y="90" width="12" height="12" rx="2" />
                <rect x="40" y="110" width="12" height="12" rx="2" />

                <rect x="140" y="70" width="12" height="12" rx="2" />
                <rect x="170" y="70" width="12" height="12" rx="2" />
                <rect x="150" y="90" width="12" height="12" rx="2" />
                <rect x="140" y="110" width="12" height="12" rx="2" />
                <rect x="170" y="110" width="12" height="12" rx="2" />

                <rect x="70" y="80" width="60" height="40" rx="6" fill="#2E7D32" />
                <circle cx="100" cy="100" r="12" fill="white" />
                <circle cx="100" cy="100" r="6" fill="#2E7D32" />

                <rect x="70" y="140" width="12" height="12" rx="2" />
                <rect x="90" y="140" width="12" height="12" rx="2" />
                <rect x="110" y="140" width="12" height="12" rx="2" />
                <rect x="140" y="140" width="12" height="12" rx="2" />
                <rect x="160" y="140" width="12" height="12" rx="2" />
                <rect x="70" y="160" width="12" height="12" rx="2" />
                <rect x="110" y="160" width="12" height="12" rx="2" />
                <rect x="150" y="160" width="12" height="12" rx="2" />
                <rect x="170" y="160" width="12" height="12" rx="2" />
                <rect x="70" y="180" width="12" height="12" rx="2" />
                <rect x="90" y="180" width="12" height="12" rx="2" />
                <rect x="130" y="180" width="12" height="12" rx="2" />
                <rect x="160" y="180" width="12" height="12" rx="2" />
              </g>
            </svg>

            {/* Floating Token Refresh Badge */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-mono font-bold px-3 py-1 rounded-full shadow-md whitespace-nowrap">
              TOKEN #V{tokenVersion}-{(Math.sin(tokenVersion) * 10000).toFixed(0).slice(-4)}
            </div>
          </div>

          {/* Countdown timer */}
          <div className="mt-5 flex items-center gap-2 text-slate-700">
            <Clock className="w-4 h-4 text-[#1E3A5F]" />
            <span className="text-xs font-semibold">QR Token Refreshes In:</span>
            <span className="font-mono text-sm font-extrabold text-[#1E3A5F] bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-200">
              {formatTime(timeLeft)}
            </span>
          </div>

          <p className="text-[11px] text-slate-500 mt-2">
            Ask students to open CampusSeva &gt; My Attendance &gt; Scan QR
          </p>
        </div>

        {/* Live Attendance Counter Bar */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            
            <div className="p-3 bg-blue-50/80 rounded-xl border border-blue-200">
              <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider block">
                Total Enrolled
              </span>
              <span className="font-display text-xl font-extrabold text-[#1E3A5F]">
                {totalRegistered}
              </span>
            </div>

            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block">
                Checked-In
              </span>
              <span className="font-display text-xl font-extrabold text-[#2E7D32]">
                {present}
              </span>
            </div>

            <div className="p-3 bg-rose-50 rounded-xl border border-rose-200">
              <span className="text-[10px] font-bold text-rose-700 uppercase tracking-wider block">
                Pending
              </span>
              <span className="font-display text-xl font-extrabold text-rose-700">
                {absent}
              </span>
            </div>

          </div>

          {/* Progress bar */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
              <span>Attendance Rate</span>
              <span className="text-slate-900">{attendanceRate}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                style={{ width: `${attendanceRate}%` }}
              ></div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-2 flex gap-3">
            <button
              onClick={() => setTimeLeft(600)}
              className="flex-1 py-2.5 text-xs font-bold text-[#1E3A5F] bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Regenerate Token</span>
            </button>

            <button
              onClick={onClose}
              className="flex-1 py-2.5 text-xs font-bold text-white bg-[#1E3A5F] hover:bg-[#152a45] rounded-xl transition-colors cursor-pointer"
            >
              Close QR Session
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
