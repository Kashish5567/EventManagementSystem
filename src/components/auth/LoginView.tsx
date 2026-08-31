import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  findUserByEmail,
  verifyPassword,
  createAndSendOtp,
} from '../../services/authService';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Sparkles,
  ArrowLeft,
  UserCheck,
  Award,
  HeartHandshake,
  GraduationCap,
} from 'lucide-react';

export const LoginView: React.FC = () => {
  const {
    currentRole,
    setCurrentView,
    isAuthenticated,
    pendingAuthEmail,
    setPendingAuthEmail,
    setActiveOtpNotice,
    addToast,
  } = useApp();

  // If already authenticated, redirect directly to appropriate dashboard
  React.useEffect(() => {
    if (isAuthenticated) {
      if (currentRole === 'NCC_OFFICER') {
        setCurrentView('ncc-dashboard');
      } else if (currentRole === 'NSS_OFFICER') {
        setCurrentView('nss-dashboard');
      } else {
        setCurrentView('dashboard');
      }
    }
  }, [isAuthenticated, currentRole, setCurrentView]);

  const [email, setEmail] = useState(pendingAuthEmail || 'kashish.goyal@college.edu.in');
  const [password, setPassword] = useState('Student@123');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isPendingVerification, setIsPendingVerification] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Quick Demo Account Selector (Supports Student, NCC Officer, and NSS Officer)
  const handleSelectDemoAccount = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrorMessage('');
    setIsPendingVerification(false);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsPendingVerification(false);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setErrorMessage('Please enter both your email and password.');
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Locate user in unified users database
      const user = findUserByEmail(cleanEmail);

      if (!user) {
        setErrorMessage('Invalid email or password.');
        setIsSubmitting(false);
        return;
      }

      // 2. Validate password hash
      const isPasswordValid = await verifyPassword(password, user);

      if (!isPasswordValid) {
        setErrorMessage('Invalid email or password.');
        setIsSubmitting(false);
        return;
      }

      // 3. Verify Account Role is Configured
      if (!user.role || !['STUDENT', 'NCC_OFFICER', 'NSS_OFFICER'].includes(user.role)) {
        setErrorMessage('Your account role is not configured. Please contact the administrator.');
        setIsSubmitting(false);
        return;
      }

      // 4. Check Account Status (Do not allow suspended accounts)
      if (user.account_status === 'SUSPENDED') {
        setErrorMessage('Your account has been suspended. Please contact the college administration.');
        setIsSubmitting(false);
        return;
      }

      // 5. Check Email Verification Status
      if (user.account_status === 'PENDING_VERIFICATION' || !user.email_verified) {
        setIsPendingVerification(true);
        setErrorMessage('Please verify your email before logging in.');
        setIsSubmitting(false);
        return;
      }

      // 6. Two-Step Login: Generate 6-digit Login OTP
      const otpRes = await createAndSendOtp(user.id, user.email, 'LOGIN');

      setPendingAuthEmail(user.email);
      setActiveOtpNotice({
        code: otpRes.otpCode,
        email: user.email,
        purpose: 'LOGIN',
      });

      addToast(
        'info',
        'Login OTP Sent',
        `A two-factor verification code was sent to ${user.email}.`
      );

      // 7. Navigate to /login-otp
      setCurrentView('login-otp');
    } catch (err) {
      setErrorMessage('Invalid email or password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendForPending = async () => {
    const cleanEmail = email.trim().toLowerCase();
    const user = findUserByEmail(cleanEmail);
    if (!user) return;

    const otpRes = await createAndSendOtp(user.id, user.email, 'EMAIL_VERIFICATION');
    setPendingAuthEmail(user.email);
    setActiveOtpNotice({
      code: otpRes.otpCode,
      email: user.email,
      purpose: 'EMAIL_VERIFICATION',
    });
    setCurrentView('verify-email');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-2">
        <button
          type="button"
          onClick={() => setCurrentView('landing')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A5F] hover:text-blue-900 mb-1 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        {/* Brand */}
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
          Welcome Back
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
          Sign in with your official or student credentials to access CampusSeva.
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-3xl border border-[#E5E7EB] shadow-xl space-y-5">
          
          {/* Quick Demo Test Accounts Picker */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
              <span className="flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-[#1E3A5F]" />
                <span>Test Role Accounts (Click to Fill):</span>
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => handleSelectDemoAccount('kashish.goyal@college.edu.in', 'Student@123')}
                className={`p-2 rounded-xl border text-left font-medium transition-all cursor-pointer ${
                  email === 'kashish.goyal@college.edu.in'
                    ? 'border-[#1E3A5F] bg-blue-50/80 text-[#1E3A5F] font-bold'
                    : 'border-slate-200 hover:bg-white text-slate-700'
                }`}
              >
                <div className="flex items-center gap-1 text-[10px] text-blue-700 font-bold uppercase">
                  <GraduationCap className="w-3 h-3" />
                  <span>Student</span>
                </div>
                <div className="truncate text-[11px] font-semibold mt-0.5">Kashish G.</div>
              </button>

              <button
                type="button"
                onClick={() => handleSelectDemoAccount('ncc.officer@college.edu.in', 'Officer@123')}
                className={`p-2 rounded-xl border text-left font-medium transition-all cursor-pointer ${
                  email === 'ncc.officer@college.edu.in'
                    ? 'border-[#1E3A5F] bg-blue-50/80 text-[#1E3A5F] font-bold'
                    : 'border-slate-200 hover:bg-white text-slate-700'
                }`}
              >
                <div className="flex items-center gap-1 text-[10px] text-indigo-700 font-bold uppercase">
                  <Award className="w-3 h-3" />
                  <span>NCC Officer</span>
                </div>
                <div className="truncate text-[11px] font-semibold mt-0.5">Lt. Col. Rajesh</div>
              </button>

              <button
                type="button"
                onClick={() => handleSelectDemoAccount('nss.officer@college.edu.in', 'Officer@123')}
                className={`p-2 rounded-xl border text-left font-medium transition-all cursor-pointer ${
                  email === 'nss.officer@college.edu.in'
                    ? 'border-emerald-500 bg-emerald-50/80 text-emerald-800 font-bold'
                    : 'border-slate-200 hover:bg-white text-slate-700'
                }`}
              >
                <div className="flex items-center gap-1 text-[10px] text-emerald-700 font-bold uppercase">
                  <HeartHandshake className="w-3 h-3" />
                  <span>NSS Officer</span>
                </div>
                <div className="truncate text-[11px] font-semibold mt-0.5">Dr. Sunita D.</div>
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            
            {/* Official / College Email */}
            <div>
              <label htmlFor="login-email" className="block text-xs font-bold text-slate-700 mb-1">
                Official / College Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="name@college.edu.in"
                  className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="login-password" className="text-xs font-bold text-slate-700">
                  Password
                </label>
                <button
                  type="button"
                  id="btn-forgot-password-link"
                  onClick={() => {
                    setPendingAuthEmail(email);
                    setCurrentView('forgot-password');
                  }}
                  className="text-[11px] font-bold text-[#1E3A5F] hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="Enter your password"
                  className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Message Box */}
            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl space-y-1.5 animate-in fade-in">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
                {isPendingVerification && (
                  <button
                    type="button"
                    onClick={handleResendForPending}
                    className="text-xs font-bold text-[#1E3A5F] underline hover:text-blue-900 cursor-pointer"
                  >
                    Click here to verify your email with OTP &rarr;
                  </button>
                )}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              id="btn-login-submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#1E3A5F] hover:bg-[#152a45] disabled:opacity-50 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-sm"
            >
              {isSubmitting ? (
                <span>Validating Credentials...</span>
              ) : (
                <>
                  <span>Login with OTP Verification</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Student Account Registration Notice */}
          <div className="pt-3 border-t border-slate-100 text-center text-xs text-slate-500">
            Student looking to register?{' '}
            <button
              type="button"
              id="btn-create-account-link"
              onClick={() => setCurrentView('register')}
              className="font-bold text-[#1E3A5F] hover:underline cursor-pointer"
            >
              Create Student Account
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

