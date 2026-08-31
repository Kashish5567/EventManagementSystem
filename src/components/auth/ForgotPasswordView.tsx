import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  findUserByEmail,
  createAndSendOtp,
} from '../../services/authService';
import {
  Mail,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  KeyRound,
  ShieldAlert,
} from 'lucide-react';

export const ForgotPasswordView: React.FC = () => {
  const {
    setCurrentView,
    pendingAuthEmail,
    setPendingAuthEmail,
    setActiveOtpNotice,
    addToast,
  } = useApp();

  const [email, setEmail] = useState(pendingAuthEmail || '');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      setErrorMessage('Please enter your registered college email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorMessage('Please enter a valid email format.');
      return;
    }

    setIsSubmitting(true);

    try {
      const user = findUserByEmail(cleanEmail);

      if (!user) {
        setErrorMessage('No student account exists with this email address.');
        setIsSubmitting(false);
        return;
      }

      if (user.account_status === 'SUSPENDED') {
        setErrorMessage('This account is suspended. Please contact the college administration.');
        setIsSubmitting(false);
        return;
      }

      // Generate 6-digit password reset OTP
      const otpRes = await createAndSendOtp(user.id, cleanEmail, 'PASSWORD_RESET');

      setPendingAuthEmail(cleanEmail);
      setActiveOtpNotice({
        code: otpRes.otpCode,
        email: cleanEmail,
        purpose: 'PASSWORD_RESET',
      });

      addToast(
        'info',
        'Reset Code Sent',
        `A 6-digit reset code has been sent to ${cleanEmail}.`
      );

      // Navigate to /reset-password
      setCurrentView('reset-password');
    } catch (err) {
      setErrorMessage('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-2">
        <button
          type="button"
          onClick={() => setCurrentView('login')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A5F] hover:text-blue-900 mb-1 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Login</span>
        </button>

        {/* Brand Header */}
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
          Reset Your Password
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
          Enter your registered college email to receive a secure password reset code.
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-3xl border border-[#E5E7EB] shadow-xl space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* College Email */}
            <div>
              <label htmlFor="forgot-email" className="block text-xs font-bold text-slate-700 mb-1">
                Registered College Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="forgot-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="student@college.edu.in"
                  className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] transition-all"
                />
              </div>
            </div>

            {/* Error Banner */}
            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-700 animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              id="btn-send-reset-otp"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#1E3A5F] hover:bg-[#152a45] disabled:opacity-50 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-sm"
            >
              {isSubmitting ? (
                <span>Sending Code...</span>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>Send OTP</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="pt-3 border-t border-slate-100 text-center text-xs text-slate-500">
            Remember your password?{' '}
            <button
              type="button"
              onClick={() => setCurrentView('login')}
              className="font-bold text-[#1E3A5F] hover:underline cursor-pointer"
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
