import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Mail, KeyRound, Copy, Check, X, ShieldAlert } from 'lucide-react';

interface OtpNotificationBannerProps {
  onAutoFill?: (code: string) => void;
}

export const OtpNotificationBanner: React.FC<OtpNotificationBannerProps> = ({ onAutoFill }) => {
  const { activeOtpNotice, setActiveOtpNotice } = useApp();
  const [copied, setCopied] = useState(false);

  if (!activeOtpNotice) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeOtpNotice.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFill = () => {
    if (onAutoFill) {
      onAutoFill(activeOtpNotice.code);
    }
  };

  const getPurposeLabel = () => {
    switch (activeOtpNotice.purpose) {
      case 'EMAIL_VERIFICATION':
        return 'Email Verification OTP';
      case 'LOGIN':
        return 'Two-Factor Login OTP';
      case 'PASSWORD_RESET':
        return 'Password Reset OTP';
      default:
        return 'Security OTP';
    }
  };

  return (
    <div
      id="simulated-email-gateway-toast"
      className="mb-6 bg-gradient-to-r from-[#1E3A5F] to-[#142640] text-white p-4 rounded-2xl border border-blue-400/30 shadow-xl animate-in slide-in-from-top-3 duration-300 relative overflow-hidden"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0 text-blue-300">
            <Mail className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                Institutional Email Gateway
              </span>
              <span className="text-xs text-blue-200">
                To: <strong className="text-white font-mono">{activeOtpNotice.email}</strong>
              </span>
            </div>
            <p className="text-xs text-slate-200 mt-1">
              Your {getPurposeLabel()} is:{' '}
              <span className="font-mono text-base font-extrabold tracking-widest text-amber-300 bg-amber-950/50 px-2.5 py-0.5 rounded border border-amber-500/40 ml-1">
                {activeOtpNotice.code}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onAutoFill && (
            <button
              type="button"
              onClick={handleFill}
              className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Auto-Fill</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            title="Copy OTP"
            className="p-1.5 text-blue-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setActiveOtpNotice(null)}
            title="Dismiss"
            className="p-1.5 text-blue-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
