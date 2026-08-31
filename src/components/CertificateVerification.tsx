import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  QrCode, 
  CheckCircle2, 
  XCircle, 
  Award, 
  Calendar, 
  User, 
  Building2, 
  ExternalLink,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { sampleCertificatesDatabase } from '../data/mockData';
import { VerifiedCertificate } from '../types';

interface CertificateVerificationProps {
  onOpenQrScanner: () => void;
  initialId?: string;
}

export const CertificateVerification: React.FC<CertificateVerificationProps> = ({
  onOpenQrScanner,
  initialId = 'NSS-2026-00452',
}) => {
  const [certIdInput, setCertIdInput] = useState(initialId);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<VerifiedCertificate | null>(
    sampleCertificatesDatabase['NSS-2026-00452'] || null
  );
  const [hasSearched, setHasSearched] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const handleVerify = (idToVerify?: string) => {
    const targetId = (idToVerify || certIdInput).trim().toUpperCase();
    if (!targetId) {
      setErrorMessage('Please enter a valid Certificate ID');
      return;
    }

    setErrorMessage('');
    setIsVerifying(true);

    setTimeout(() => {
      setIsVerifying(false);
      setHasSearched(true);
      
      const found = sampleCertificatesDatabase[targetId];
      if (found) {
        setVerificationResult(found);
      } else {
        setVerificationResult(null);
      }
    }, 450);
  };

  const handleQuickSample = (sampleId: string) => {
    setCertIdInput(sampleId);
    handleVerify(sampleId);
  };

  return (
    <section id="verify" className="py-16 md:py-24 bg-[#F5F7FA] border-b border-[#E5E7EB]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-[#1E3A5F] text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1E3A5F]" />
            <span>Public Trust Registry</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
            Verify a Certificate
          </h2>

          <p className="text-base text-[#6B7280]">
            Verify the authenticity of an NCC or NSS certificate instantly using our decentralized record registry.
          </p>
        </div>

        {/* Verification Input Box */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md">
          
          <div className="space-y-4">
            
            {/* Input & Action buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  id="certificate-id-input"
                  value={certIdInput}
                  onChange={(e) => setCertIdInput(e.target.value)}
                  placeholder="Enter Certificate ID (e.g., NSS-2026-00452)"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-mono text-sm sm:text-base focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent transition-all uppercase placeholder:normal-case"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleVerify();
                  }}
                />
              </div>

              <button
                id="btn-verify-certificate"
                onClick={() => handleVerify()}
                disabled={isVerifying}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#1E3A5F] hover:bg-[#152a45] active:bg-[#0f1d30] rounded-xl shadow-xs transition-all duration-150 cursor-pointer disabled:opacity-70 shrink-0"
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5 text-blue-300" />
                    <span>Verify Certificate</span>
                  </>
                )}
              </button>

              <button
                id="btn-scan-qr-code"
                onClick={onOpenQrScanner}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition-all duration-150 cursor-pointer shrink-0"
              >
                <QrCode className="w-4 h-4 text-[#1E3A5F]" />
                <span>Scan QR Code</span>
              </button>
            </div>

            {/* Quick Sample Selector helper */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-1">
              <span className="font-medium">Try Sample IDs:</span>
              <button
                onClick={() => handleQuickSample('NSS-2026-00452')}
                className="font-mono px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-[#1E3A5F] font-semibold rounded border border-slate-200 transition-colors cursor-pointer"
              >
                NSS-2026-00452 (Tree Drive)
              </button>
              <button
                onClick={() => handleQuickSample('NCC-2026-00189')}
                className="font-mono px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-[#1E3A5F] font-semibold rounded border border-slate-200 transition-colors cursor-pointer"
              >
                NCC-2026-00189 (Cadet Drill)
              </button>
            </div>

            {errorMessage && (
              <p className="text-xs font-semibold text-red-600">{errorMessage}</p>
            )}

          </div>

          {/* Verification Results Display */}
          {hasSearched && (
            <div className="mt-8 pt-6 border-t border-slate-200 animate-in fade-in duration-300">
              {verificationResult ? (
                /* Success State (Prompt specified format) */
                <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-5 sm:p-6">
                  
                  {/* Verified Header Badge */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-emerald-200/80">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#2E7D32] text-white flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-extrabold text-emerald-950 flex items-center gap-2">
                          ✓ Verified Certificate
                        </h4>
                        <span className="text-xs text-emerald-800 font-medium">
                          Authentic Institutional Record • Cryptographically Validated
                        </span>
                      </div>
                    </div>

                    <span className="hidden sm:inline-block font-mono text-xs font-bold text-emerald-900 bg-white px-2.5 py-1 rounded border border-emerald-300">
                      ID: {verificationResult.certificateId}
                    </span>
                  </div>

                  {/* Clean 4-Row Metadata Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">
                        Student Name
                      </span>
                      <p className="font-bold text-slate-900 text-base">
                        {verificationResult.studentName}
                      </p>
                      <span className="text-xs text-slate-500 font-mono">
                        Roll: {verificationResult.studentRollNo}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">
                        Event / Activity
                      </span>
                      <p className="font-bold text-slate-900 text-base">
                        {verificationResult.eventName}
                      </p>
                      <span className="text-xs text-slate-500">
                        Awarded: {verificationResult.hoursAwarded} Service Credits
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">
                        Organization
                      </span>
                      <p className="font-bold text-slate-900 flex items-center gap-1.5">
                        <span className={`px-2 py-0.5 rounded text-xs text-white ${verificationResult.organization === 'NSS' ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'}`}>
                          {verificationResult.organization}
                        </span>
                        <span>{verificationResult.organization === 'NSS' ? 'National Service Scheme' : 'National Cadet Corps'}</span>
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">
                        Date of Activity
                      </span>
                      <p className="font-bold text-slate-900">
                        {verificationResult.date}
                      </p>
                      <span className="text-xs text-slate-500">
                        Signed by: {verificationResult.coordinatorName}
                      </span>
                    </div>
                  </div>

                  {/* Tamper-proof reassurance bar */}
                  <div className="mt-4 pt-3 border-t border-emerald-200/80 flex items-center justify-between text-xs text-emerald-900 font-medium">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-emerald-700" />
                      {verificationResult.collegeName}
                    </span>
                    <span className="text-emerald-700 font-mono text-[11px]">
                      Hash: SHA-256 Validated
                    </span>
                  </div>

                </div>
              ) : (
                /* Not Found State */
                <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 text-center space-y-2">
                  <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 mx-auto flex items-center justify-center">
                    <XCircle className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-rose-900">
                    Certificate Record Not Found
                  </h4>
                  <p className="text-xs text-rose-700 max-w-md mx-auto">
                    No verified institutional certificate matched ID "{certIdInput}". Please re-check the identifier on your document or scan the original QR code.
                  </p>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
