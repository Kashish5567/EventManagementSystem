import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { verifyOtp, createAndSendOtp, findUserByEmail } from '../../services/authService';
import { OtpNotificationBanner } from './OtpNotificationBanner';
import {
  Mail,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  RotateCw,
  ArrowRight,
  ArrowLeft,
  KeyRound,
} from 'lucide-react';

export const VerifyEmailView: React.FC = () => {
  const {
    setCurrentView,
    pendingAuthEmail,
    setPendingAuthEmail,
    setActiveOtpNotice,
    addToast,
  } = useApp();

  const emailToVerify = pendingAuthEmail || 'student@college.edu.in';

  // 6 individual digit inputs
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // 5:00 countdown timer (300 seconds)
  const [timeLeft, setTimeLeft] = useState<number>(300);
  // Resend cooldown timer (30 seconds)
  const [resendCooldown, setResendCooldown] = useState<number>(30);
  const [isResending, setIsResending] = useState(false);

  // Timer countdown
  useEffect(() => {
    if (isSuccess) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isSuccess]);

  // Resend cooldown countdown
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const interval = setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [resendCooldown]);

  // Auto-focus first input on load
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDigitChange = (index: number, val: string) => {
    setErrorMessage('');
    const clean = val.replace(/\D/g, '');

    if (!clean) {
      const newDigits = [...digits];
      newDigits[index] = '';
      setDigits(newDigits);
      return;
    }

    // Handle paste or multi-char entry
    if (clean.length > 1) {
      const pasteDigits = clean.slice(0, 6).split('');
      const newDigits = [...digits];
      pasteDigits.forEach((char, idx) => {
        if (index + idx < 6) {
          newDigits[index + idx] = char;
        }
      });
      setDigits(newDigits);
      const nextIndex = Math.min(index + pasteDigits.length, 5);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    const newDigits = [...digits];
    newDigits[index] = clean.charAt(0);
    setDigits(newDigits);

    // Auto-advance to next input
    if (index < 5 && clean.length > 0) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;

    const newDigits = ['', '', '', '', '', ''];
    pasted.split('').forEach((char, idx) => {
      newDigits[idx] = char;
    });
    setDigits(newDigits);
    const focusIdx = Math.min(pasted.length, 5);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleAutoFill = (code: string) => {
    const clean = code.replace(/\D/g, '').slice(0, 6);
    const newDigits = clean.split('');
    while (newDigits.length < 6) newDigits.push('');
    setDigits(newDigits);
    setErrorMessage('');
  };

  const handleVerify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const fullCode = digits.join('');

    if (fullCode.length < 6) {
      setErrorMessage('Please enter the complete 6-digit verification code.');
      return;
    }

    if (timeLeft <= 0) {
      setErrorMessage('Your verification code has expired. Request a new code.');
      return;
    }

    setIsVerifying(true);
    setErrorMessage('');

    try {
      const result = await verifyOtp(emailToVerify, fullCode, 'EMAIL_VERIFICATION');

      if (!result.success) {
        setErrorMessage(result.message);
      } else {
        setIsSuccess(true);
        addToast('success', 'Email Verified', 'Your student account is now active.');
      }
    } catch (err) {
      setErrorMessage('An unexpected error occurred during verification.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || isResending) return;
    setIsResending(true);
    setErrorMessage('');

    try {
      const user = findUserByEmail(emailToVerify);
      const userId = user?.id || `usr-${Date.now()}`;

      const res = await createAndSendOtp(userId, emailToVerify, 'EMAIL_VERIFICATION');
      setActiveOtpNotice({
        code: res.otpCode,
        email: emailToVerify,
        purpose: 'EMAIL_VERIFICATION',
      });

      setTimeLeft(300); // Reset to 5:00
      setResendCooldown(30); // 30s cooldown
      setDigits(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();

      addToast('info', 'New Code Sent', 'A fresh 6-digit verification code has been dispatched.');
    } catch (err) {
      setErrorMessage('Unable to resend verification code. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        
        {/* Simulated Email Gateway Banner */}
        <OtpNotificationBanner onAutoFill={handleAutoFill} />

        <div className="text-center space-y-2 mb-6">
          <div
            onClick={() => setCurrentView('landing')}
            className="inline-flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center font-display font-extrabold text-base shadow-sm group-hover:bg-[#152a45] transition-colors">
              CS
            </div>
            <span className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">
              Campus<span className="text-[#2E7D32]">Seva</span>
            </span>
          </div>

          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Verify Your Email
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
            We've sent a 6-digit verification code to{' '}
            <strong className="text-slate-800 font-semibold">{emailToVerify}</strong>
          </p>
        </div>

        <div className="bg-white py-8 px-6 sm:px-10 rounded-3xl border border-[#E5E7EB] shadow-xl">
          
          {!isSuccess ? (
            <form onSubmit={handleVerify} className="space-y-6">
              
              {/* 6-Digit OTP Box Grid */}
              <div>
                <label className="block text-xs font-bold text-slate-700 text-center mb-3">
                  Enter 6-Digit Verification Code
                </label>

                <div className="flex items-center justify-center gap-2 sm:gap-3">
                  {digits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => { inputRefs.current[idx] = el; }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleDigitChange(idx, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(idx, e)}
                      onPaste={handlePaste}
                      className={`w-11 h-13 sm:w-12 sm:h-14 text-center text-xl sm:text-2xl font-extrabold font-mono bg-slate-50 border-2 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] transition-all ${
                        errorMessage
                          ? 'border-rose-400 text-rose-700 bg-rose-50/20'
                          : digit
                          ? 'border-[#1E3A5F] text-[#1E3A5F] bg-blue-50/30'
                          : 'border-[#E5E7EB] text-slate-900'
                      }`}
                    />
                  ))}
                </div>

                {/* Error Banner */}
                {errorMessage && (
                  <div className="mt-3 p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-700 animate-in fade-in">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}
              </div>

              {/* Expiry Countdown & Resend Section */}
              <div className="flex items-center justify-between text-xs text-slate-500 border-t border-b border-slate-100 py-3">
                <div className="flex items-center gap-1.5 font-medium">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>
                    Code expires in{' '}
                    <strong className={timeLeft < 60 ? 'text-rose-600 font-mono' : 'text-slate-800 font-mono'}>
                      {formatTimer(timeLeft)}
                    </strong>
                  </span>
                </div>

                <div>
                  {resendCooldown > 0 ? (
                    <span className="text-[11px] text-slate-400">
                      Resend in {resendCooldown}s
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={isResending}
                      className="font-bold text-[#1E3A5F] hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <RotateCw className={`w-3.5 h-3.5 ${isResending ? 'animate-spin' : ''}`} />
                      <span>Resend OTP</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                id="btn-verify-email-submit"
                disabled={isVerifying || digits.join('').length < 6}
                className="w-full py-3.5 bg-[#1E3A5F] hover:bg-[#152a45] disabled:opacity-50 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-sm"
              >
                {isVerifying ? (
                  <span>Verifying Code...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verify Email</span>
                  </>
                )}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setCurrentView('register')}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Change Email / Back to Registration</span>
                </button>
              </div>
            </form>
          ) : (
            /* SUCCESS STATE */
            <div className="text-center py-4 space-y-5 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#2E7D32] flex items-center justify-center mx-auto ring-8 ring-emerald-50">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-slate-900">
                  Email Verified
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Your student account has been created successfully.
                </p>
              </div>

              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 text-left space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#2E7D32]" />
                  <span>Account Status: ACTIVE</span>
                </div>
                <p className="text-[11px] text-emerald-700">
                  You can now sign in using your college email and password.
                </p>
              </div>

              <button
                type="button"
                id="btn-continue-to-login"
                onClick={() => {
                  setPendingAuthEmail(emailToVerify);
                  setCurrentView('login');
                }}
                className="w-full py-3.5 bg-[#1E3A5F] hover:bg-[#152a45] text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-sm"
              >
                <span>Continue to Login</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
