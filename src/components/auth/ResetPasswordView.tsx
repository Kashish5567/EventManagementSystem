import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  verifyOtp,
  createAndSendOtp,
  findUserByEmail,
  hashString,
  getUsers,
  saveUsers,
} from '../../services/authService';
import { OtpNotificationBanner } from './OtpNotificationBanner';
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Clock,
  RotateCw,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  ShieldCheck,
} from 'lucide-react';

export const ResetPasswordView: React.FC = () => {
  const {
    setCurrentView,
    pendingAuthEmail,
    setActiveOtpNotice,
    addToast,
  } = useApp();

  const emailToReset = pendingAuthEmail || 'kashish.goyal@college.edu.in';

  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Timers
  const [timeLeft, setTimeLeft] = useState<number>(300);
  const [resendCooldown, setResendCooldown] = useState<number>(30);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (isSuccess) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [isSuccess]);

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

  const validatePassword = (): boolean => {
    if (!newPassword) {
      setErrorMessage('Please enter a new password.');
      return false;
    }

    const hasUpper = /[A-Z]/.test(newPassword);
    const hasLower = /[a-z]/.test(newPassword);
    const hasNumber = /[0-9]/.test(newPassword);
    const hasSpecial = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(newPassword);

    if (newPassword.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.');
      return false;
    }

    if (!hasUpper || !hasLower || !hasNumber || !hasSpecial) {
      setErrorMessage(
        'Password must contain an uppercase letter, lowercase letter, number, and special character.'
      );
      return false;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return false;
    }

    return true;
  };

  const handleSubmitReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullOtp = digits.join('');

    if (fullOtp.length < 6) {
      setErrorMessage('Please enter the 6-digit reset OTP sent to your email.');
      return;
    }

    if (!validatePassword()) return;

    if (timeLeft <= 0) {
      setErrorMessage('Your password reset OTP has expired. Please request a new one.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // 1. Verify OTP
      const otpVerification = await verifyOtp(emailToReset, fullOtp, 'PASSWORD_RESET');
      if (!otpVerification.success) {
        setErrorMessage(otpVerification.message);
        setIsSubmitting(false);
        return;
      }

      // 2. Hash new password
      const newHash = await hashString(newPassword);

      // 3. Update student in storage
      const allUsers = getUsers();
      const userIdx = allUsers.findIndex(
        (u) => u.email.toLowerCase() === emailToReset.toLowerCase()
      );

      if (userIdx !== -1) {
        allUsers[userIdx].password_hash = newHash;
        allUsers[userIdx].updated_at = new Date().toISOString();
        saveUsers(allUsers);
      }

      setIsSuccess(true);
      addToast('success', 'Password Updated', 'Your password has been changed successfully.');
    } catch (err) {
      setErrorMessage('An unexpected error occurred during password reset.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || isResending) return;
    setIsResending(true);
    setErrorMessage('');

    try {
      const user = findUserByEmail(emailToReset);
      if (!user) {
        setErrorMessage('Student account not found.');
        return;
      }

      const res = await createAndSendOtp(user.id, emailToReset, 'PASSWORD_RESET');
      setActiveOtpNotice({
        code: res.otpCode,
        email: emailToReset,
        purpose: 'PASSWORD_RESET',
      });

      setTimeLeft(300);
      setResendCooldown(30);
      setDigits(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();

      addToast('info', 'New Reset Code Sent', 'A fresh reset code has been sent.');
    } catch (err) {
      setErrorMessage('Unable to resend reset code.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        
        {/* Simulated Email Gateway */}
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
            Set New Password
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
            Verification code sent to{' '}
            <strong className="text-slate-800 font-semibold">{emailToReset}</strong>
          </p>
        </div>

        <div className="bg-white py-8 px-6 sm:px-10 rounded-3xl border border-[#E5E7EB] shadow-xl">
          
          {!isSuccess ? (
            <form onSubmit={handleSubmitReset} className="space-y-4">
              
              {/* 6-Digit OTP Box Grid */}
              <div>
                <label className="block text-xs font-bold text-slate-700 text-center mb-2">
                  Enter 6-Digit Reset Code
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
                      className={`w-11 h-13 text-center text-xl font-extrabold font-mono bg-slate-50 border-2 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] transition-all ${
                        errorMessage
                          ? 'border-rose-400 text-rose-700 bg-rose-50/20'
                          : digit
                          ? 'border-[#1E3A5F] text-[#1E3A5F] bg-blue-50/30'
                          : 'border-[#E5E7EB] text-slate-900'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 px-1">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Expires in <strong className="font-mono text-slate-700">{formatTimer(timeLeft)}</strong></span>
                  </div>
                  <div>
                    {resendCooldown > 0 ? (
                      <span>Resend in {resendCooldown}s</span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleResendOtp}
                        className="font-bold text-[#1E3A5F] hover:underline cursor-pointer"
                      >
                        Resend OTP
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* New Password */}
              <div className="pt-2 border-t border-slate-100">
                <label htmlFor="reset-new-password" className="block text-xs font-bold text-slate-700 mb-1">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="reset-new-password"
                    type={showNewPassword ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    placeholder="Minimum 8 characters"
                    className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="reset-confirm-password" className="block text-xs font-bold text-slate-700 mb-1">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="reset-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    placeholder="Re-enter new password"
                    className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Error Banner */}
              {errorMessage && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-700 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Reset Password Button */}
              <button
                type="submit"
                id="btn-confirm-reset-password"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-[#1E3A5F] hover:bg-[#152a45] disabled:opacity-50 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-sm pt-2"
              >
                {isSubmitting ? (
                  <span>Updating Password...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Reset Password</span>
                  </>
                )}
              </button>

              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => setCurrentView('login')}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Cancel and return to Login</span>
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
                  Password Reset Successfully
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Your password has been successfully changed.
                </p>
              </div>

              <button
                type="button"
                id="btn-back-to-login-after-reset"
                onClick={() => setCurrentView('login')}
                className="w-full py-3.5 bg-[#1E3A5F] hover:bg-[#152a45] text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-sm"
              >
                <span>Back to Login</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
