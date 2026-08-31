import React, { useState } from 'react';
import { X, LogIn, UserPlus, Shield, CheckCircle2, User, Key, Building2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  mode: 'login' | 'register';
  onClose: () => void;
  onSuccess: (role: string, name: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  mode: initialMode,
  onClose,
  onSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [role, setRole] = useState<'student' | 'coordinator' | 'admin'>('student');
  const [email, setEmail] = useState('kashishgoyal652@gmail.com');
  const [password, setPassword] = useState('••••••••••••');
  const [rollNo, setRollNo] = useState('2023-CS-0412');
  const [name, setName] = useState('Kashish Goyal');
  const [unit, setUnit] = useState('NSS Unit-02 & NCC Air Wing');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onSuccess(role, name);
      onClose();
    }, 400);
  };

  const handleFillDemo = (targetRole: 'student' | 'coordinator' | 'admin') => {
    setRole(targetRole);
    if (targetRole === 'student') {
      setName('Kashish Goyal');
      setEmail('kashishgoyal652@gmail.com');
      setRollNo('2023-CS-0412');
      setUnit('NSS Unit-02');
    } else if (targetRole === 'coordinator') {
      setName('Dr. Rameshwar Sharma');
      setEmail('r.sharma@campus-seva.edu');
      setRollNo('EMP-COORD-884');
      setUnit('NSS Program Officer & ANO');
    } else {
      setName('Prof. S. K. Khurana');
      setEmail('dean.studentwelfare@campus-seva.edu');
      setRollNo('ADMIN-DSW-01');
      setUnit('Directorate of Student Welfare');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="bg-[#1E3A5F] p-6 text-white text-center">
          <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 mx-auto flex items-center justify-center mb-3">
            <Shield className="w-6 h-6 text-blue-300" />
          </div>
          <h3 className="font-display text-xl font-extrabold">
            {mode === 'login' ? 'CampusSeva Portal Access' : 'Create Student Account'}
          </h3>
          <p className="text-xs text-blue-200 mt-1">
            Centralized NCC & NSS Activity Management
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="p-6 space-y-5">
          
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold">
            <button
              type="button"
              onClick={() => handleFillDemo('student')}
              className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                role === 'student' ? 'bg-white text-[#1E3A5F] shadow-xs' : 'text-slate-500'
              }`}
            >
              Student / Cadet
            </button>
            <button
              type="button"
              onClick={() => handleFillDemo('coordinator')}
              className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                role === 'coordinator' ? 'bg-white text-[#1E3A5F] shadow-xs' : 'text-slate-500'
              }`}
            >
              Officer / ANO
            </button>
            <button
              type="button"
              onClick={() => handleFillDemo('admin')}
              className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                role === 'admin' ? 'bg-white text-[#1E3A5F] shadow-xs' : 'text-slate-500'
              }`}
            >
              College Admin
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            {mode === 'register' && (
              <div>
                <label className="block text-slate-700 font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white text-sm"
                />
              </div>
            )}

            <div>
              <label className="block text-slate-700 font-medium mb-1">
                {role === 'student' ? 'Institutional Email or Roll No.' : 'Officer Staff ID / Email'}
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-medium mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white text-sm"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-slate-700 font-medium mb-1">Unit Affiliation</label>
                <input
                  type="text"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white text-sm"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 mt-2 text-sm font-bold text-white bg-[#1E3A5F] hover:bg-[#152a45] rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              {mode === 'login' ? `Login as ${role.toUpperCase()}` : 'Register Student Account'}
            </button>
          </form>

          {/* Toggle between login & register */}
          <div className="text-center pt-2 border-t border-slate-100 text-xs text-slate-500">
            {mode === 'login' ? (
              <p>
                First time user?{' '}
                <button
                  onClick={() => setMode('register')}
                  className="text-[#1E3A5F] font-bold hover:underline cursor-pointer"
                >
                  Create an account
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  onClick={() => setMode('login')}
                  className="text-[#1E3A5F] font-bold hover:underline cursor-pointer"
                >
                  Sign in here
                </button>
              </p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
