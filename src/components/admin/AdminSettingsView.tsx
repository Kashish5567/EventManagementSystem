import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Settings,
  Building2,
  Clock,
  ShieldCheck,
  Award,
  Save,
  CheckCircle2,
} from 'lucide-react';

export const AdminSettingsView: React.FC = () => {
  const { addToast } = useApp();

  const [collegeName, setCollegeName] = useState(
    'ITM University Gwalior - School of Engineering & Technology'
  );
  const [minMandatoryHours, setMinMandatoryHours] = useState(60);
  const [academicSession, setAcademicSession] = useState('2025-2026');
  const [autoIssueCertificates, setAutoIssueCertificates] = useState(true);
  const [deanSignatory, setDeanSignatory] = useState('Dr. S. K. Narang, Dean Student Welfare');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('success', 'Settings Saved', 'Institutional parameters updated successfully.');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200 max-w-4xl">
      
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          System &amp; Institutional Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Configure university branding, academic credit thresholds, and certificate signing keys.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Institutional Branding */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Building2 className="w-5 h-5 text-[#1E3A5F]" />
            <h3 className="font-display text-base font-bold text-slate-900">
              Institutional Entity Profile
            </h3>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                College / University Display Name *
              </label>
              <input
                type="text"
                required
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-semibold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Active Academic Session *
                </label>
                <input
                  type="text"
                  required
                  value={academicSession}
                  onChange={(e) => setAcademicSession(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Minimum Degree Volunteering Hours *
                </label>
                <input
                  type="number"
                  required
                  value={minMandatoryHours}
                  onChange={(e) => setMinMandatoryHours(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Certificate Signing Configuration */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Award className="w-5 h-5 text-amber-600" />
            <h3 className="font-display text-base font-bold text-slate-900">
              Digital Certificate Signatory Authority
            </h3>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Principal / Dean Authorized Signatory *
              </label>
              <input
                type="text"
                required
                value={deanSignatory}
                onChange={(e) => setDeanSignatory(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-semibold"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="autoIssue"
                checked={autoIssueCertificates}
                onChange={(e) => setAutoIssueCertificates(e.target.checked)}
                className="w-4 h-4 text-[#1E3A5F] rounded border-slate-300 cursor-pointer"
              />
              <label htmlFor="autoIssue" className="font-semibold text-slate-700 cursor-pointer">
                Automatically generate verifiable e-Certificate immediately upon validated QR attendance
              </label>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Institutional Configuration</span>
          </button>
        </div>

      </form>

    </div>
  );
};
