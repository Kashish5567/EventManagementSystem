import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldAlert, ArrowLeft, ShieldCheck, Home } from 'lucide-react';

interface AccessDeniedViewProps {
  requiredRole?: string;
  attemptedResource?: string;
}

export const AccessDeniedView: React.FC<AccessDeniedViewProps> = ({
  requiredRole = 'Authorized Officer',
  attemptedResource = 'Restricted Resource',
}) => {
  const { currentRole, setCurrentView } = useApp();

  const handleReturnToDashboard = () => {
    if (currentRole === 'NCC_OFFICER') {
      setCurrentView('ncc-dashboard');
    } else if (currentRole === 'NSS_OFFICER') {
      setCurrentView('nss-dashboard');
    } else {
      setCurrentView('dashboard');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-rose-200 shadow-xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto shadow-inner">
          <ShieldAlert className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-xs font-bold border border-rose-200 uppercase tracking-wider">
            403 • Access Denied
          </span>
          <h2 className="font-display text-2xl font-black text-slate-900">
            Unauthorized Access
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            You do not have the required permissions to access <strong className="text-slate-800">{attemptedResource}</strong>.
            This section is strictly restricted to <span className="font-semibold text-rose-700">{requiredRole}</span>.
          </p>
        </div>

        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-left text-xs space-y-1">
          <div className="flex justify-between text-slate-600">
            <span>Your Current Role:</span>
            <span className="font-bold text-slate-900 uppercase">{currentRole}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Security Policy:</span>
            <span className="font-semibold text-emerald-700">Strict Organization Isolation Active</span>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleReturnToDashboard}
            className="w-full py-3.5 bg-[#1E3A5F] hover:bg-[#152a45] text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 text-sm"
          >
            <Home className="w-4 h-4" />
            <span>Return to My Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
};
