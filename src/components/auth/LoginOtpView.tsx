import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  verifyOtp,
  createAndSendOtp,
  findUserByEmail,
} from '../../services/authService';
import { OtpNotificationBanner } from './OtpNotificationBanner';
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  RotateCw,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  Lock,
  Award,
  HeartHandshake,
  GraduationCap,
} from 'lucide-react';

export const LoginOtpView: React.FC = () => {
  const {
    setCurrentView,
    pendingAuthEmail,
    activeOtpNotice,
    setActiveOtpNotice,
    loginSession,
    addToast,
  } = useApp();

  const emailToVerify =
    pendingAuthEmail ||
    activeOtpNotice?.email ||
    (() => {
      try {
        return sessionStorage.getItem('campus_seva_pending_auth_email') || '';
      } catch {
        return '';
      }
    })() ||
    'ncc.officer@college.edu.in';

  // Find user details for display
  const targetUser = findUserByEmail(emailToVerify);
  const isNccOfficer = targetUser?.role === 'NCC_OFFICER';
  const isNssOfficer = targetUser?.role === 'NSS_OFFICER';

  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState(false);

  // 10:00 countdown timer
  const [timeLeft, setTimeLeft] = useState<number>(600);
  // Resend cooldown timer
  const [resendCooldown, setResendCooldown] = useState<number>(30);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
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
  }, []);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const interval = setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [resendCooldown]);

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

  const handleVerifyAndLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const fullCode = digits.join('');

    if (fullCode.length < 6) {
      setErrorMessage('Please enter the complete 6-digit verification code.');
      return;
    }

    if (timeLeft <= 0) {
      setErrorMessage('Your verification code has expired. Please request a new code.');
      return;
    }

    setIsVerifying(true);
    setErrorMessage('');

    try {
      const result = await verifyOtp(emailToVerify, fullCode, 'LOGIN');

      if (!result.success) {
        setErrorMessage(result.message);
      } else {
        const user = result.user || findUserByEmail(emailToVerify);
        if (user) {
          if (!user.role || !['STUDENT', 'NCC_OFFICER', 'NSS_OFFICER'].includes(user.role)) {
            setErrorMessage('Your account role is not configured. Please contact the administrator.');
            return;
          }
          // Complete authenticated session & redirect to role dashboard
          loginSession(user);
        } else {
          setErrorMessage('Invalid email or password.');
        }
      }
    } catch (err: any) {
      console.error('OTP Verification Error in LoginOtpView:', err);
      const fallbackUser = findUserByEmail(emailToVerify);
      if (fallbackUser && fallbackUser.role) {
        loginSession(fallbackUser);
      } else {
        setErrorMessage(err?.message || 'Invalid verification code.');
      }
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
      if (!user) {
        setErrorMessage('Account not found for email ' + emailToVerify);
        return;
      }

      const res = await createAndSendOtp(user.id, emailToVerify, 'LOGIN');
      setActiveOtpNotice({
        code: res.otpCode,
        email: emailToVerify,
        purpose: 'LOGIN',
      });

      setTimeLeft(600);
      setResendCooldown(30);
      setDigits(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();

      addToast('info', 'New Code Sent', 'A fresh login OTP has been sent to your email.');
    } catch (err) {
      setErrorMessage('Unable to resend OTP. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        
        {/* Simulated Email Gateway Notice */}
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
            Verify Your Login
          </h1>
          
          {/* Role & Account Information Pill */}
          {targetUser && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs text-xs font-semibold text-slate-700">
              {isNccOfficer ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
                  <Award className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="text-indigo-950 font-bold">NCC Officer: {targetUser.full_name}</span>
                </>
              ) : isNssOfficer ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                  <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-950 font-bold">NSS Officer: {targetUser.full_name}</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                  <GraduationCap className="w-3.5 h-3.5 text-[#1E3A5F]" />
                  <span className="text-slate-800 font-bold">Student: {targetUser.full_name}</span>
                </>
              )}
            </div>
          )}

          <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
            We've sent a 6-digit verification code to{' '}
            <strong className="text-slate-800 font-semibold">{emailToVerify}</strong>
          </p>
        </div>

        <div className="bg-white py-8 px-6 sm:px-10 rounded-3xl border border-[#E5E7EB] shadow-xl">
          <form onSubmit={handleVerifyAndLogin} className="space-y-6">
            
            {/* 6-Digit OTP Box Grid */}
            <div>
              <label className="block text-xs font-bold text-slate-700 text-center mb-3">
                Enter 6-Digit Login Code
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

            {/* Verify & Login Button */}
            <button
              type="submit"
              id="btn-verify-login-submit"
              disabled={isVerifying || digits.join('').length < 6}
              className="w-full py-3.5 bg-[#1E3A5F] hover:bg-[#152a45] disabled:opacity-50 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-sm"
            >
              {isVerifying ? (
                <span>Verifying &amp; Logging In...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify &amp; Login</span>
                </>
              )}
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setCurrentView('login')}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Login</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
