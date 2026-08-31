import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  XCircle,
  Award,
  Calendar,
  Clock,
  Building2,
  QrCode,
  ArrowLeft,
  Sparkles,
  ExternalLink,
  User,
} from 'lucide-react';
import { DigitalCertificate } from '../../types';

export const PublicVerifyView: React.FC = () => {
  const { verifyCertificateById, certificates, setCurrentView } = useApp();
  const [certInput, setCertInput] = useState('CS-2026-NSS-0841');
  const [queriedCert, setQueriedCert] = useState<DigitalCertificate | null>(
    certificates.find((c) => c.certificateId === 'CS-2026-NSS-0841') || certificates[0]
  );
  const [hasSearched, setHasSearched] = useState(true);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certInput.trim()) return;

    const cert = verifyCertificateById(certInput.trim());
    setQueriedCert(cert);
    setHasSearched(true);
  };

  const sampleIds = ['CS-2026-NSS-0841', 'CS-2026-NCC-0329', 'CS-2025-NSS-0419'];

  return (
    <div className="min-h-screen bg-[#F5F7FA] py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Navigation back */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentView('dashboard')}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#1E3A5F] hover:underline cursor-pointer bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Application Workspace</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center font-bold text-xs">
              CS
            </div>
            <span className="font-display font-extrabold text-base text-slate-900">CampusSeva</span>
          </div>
        </div>

        {/* Hero Verifier Header */}
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1E3A5F] text-xs font-bold border border-blue-200">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>Public University Credential Verification System</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Verify Digital Certificate
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Enter the unique tamper-evident Certificate ID or scan the QR code to cryptographically validate student participation and authenticity.
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-md max-w-2xl mx-auto space-y-4">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={certInput}
                onChange={(e) => setCertInput(e.target.value)}
                placeholder="e.g. CS-2026-NSS-0841"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-mono font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Verify Certificate</span>
            </button>
          </form>

          {/* Quick Demo Sample IDs */}
          <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
            <span className="text-[11px] font-bold text-slate-400">Quick Test Samples:</span>
            {sampleIds.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setCertInput(id);
                  const c = verifyCertificateById(id);
                  setQueriedCert(c);
                  setHasSearched(true);
                }}
                className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
              >
                {id}
              </button>
            ))}
          </div>
        </div>

        {/* Verification Result Card */}
        {hasSearched && (
          <div>
            {queriedCert ? (
              <div className="bg-white rounded-3xl border-2 border-emerald-500/40 p-6 sm:p-10 shadow-xl max-w-2xl mx-auto space-y-6 animate-in zoom-in-95 duration-200">
                
                {/* Result Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 block">
                        AUTHENTIC RECORD
                      </span>
                      <h3 className="font-display text-lg font-extrabold text-slate-900">
                        Valid &amp; Recognized Credential
                      </h3>
                    </div>
                  </div>

                  <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">
                    STATUS: {queriedCert.status}
                  </span>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-slate-400 font-medium block text-[10px]">Student Name</span>
                    <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                      {queriedCert.studentName}
                    </span>
                    <span className="text-slate-500 font-mono text-[11px]">
                      Enrollment: {queriedCert.studentEnrollment}
                    </span>
                  </div>

                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-slate-400 font-medium block text-[10px]">Degree / Branch</span>
                    <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                      {queriedCert.studentBranch}
                    </span>
                    <span className="text-slate-500 text-[11px]">{queriedCert.collegeName}</span>
                  </div>

                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-slate-400 font-medium block text-[10px]">Activity Event</span>
                    <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                      {queriedCert.eventTitle}
                    </span>
                    <span className="text-emerald-800 font-bold text-[11px]">
                      {queriedCert.organization} Wing • +{queriedCert.hoursAwarded} Volunteer Hours
                    </span>
                  </div>

                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-slate-400 font-medium block text-[10px]">Issuance &amp; Authorization</span>
                    <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                      {queriedCert.coordinatorName}
                    </span>
                    <span className="text-slate-500 text-[11px]">
                      Issued on {queriedCert.issueDate}
                    </span>
                  </div>
                </div>

                {/* Cryptographic Footprint */}
                <div className="p-4 bg-slate-900 rounded-2xl text-white text-xs space-y-1.5">
                  <div className="flex items-center justify-between text-slate-400 text-[10px] font-mono">
                    <span>SEAL HASH: SHA256:{queriedCert.verificationHash}</span>
                    <span className="text-emerald-400 font-bold">VERIFIED</span>
                  </div>
                  <div className="font-mono text-[11px] text-amber-300 font-bold">
                    Certificate ID: {queriedCert.certificateId}
                  </div>
                </div>

              </div>
            ) : (
              <div className="bg-white rounded-3xl border-2 border-rose-300 p-8 text-center max-w-md mx-auto space-y-3 shadow-md">
                <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 mx-auto flex items-center justify-center">
                  <XCircle className="w-8 h-8" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Certificate Not Found
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  No institutional record matches &quot;<span className="font-mono font-bold text-slate-800">{certInput}</span>&quot;. Please verify the certificate ID printed on your document.
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
