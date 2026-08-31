import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Award,
  Download,
  Printer,
  ShieldCheck,
  Calendar,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  QrCode,
  FileCheck,
} from 'lucide-react';
import { DigitalCertificate } from '../../types';
import { CertificateModal } from '../modals/CertificateModal';

export const MyCertificatesView: React.FC = () => {
  const { certificates, currentUser, setCurrentView } = useApp();
  const [selectedCert, setSelectedCert] = useState<DigitalCertificate | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenCertificate = (cert: DigitalCertificate) => {
    setSelectedCert(cert);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            My Digital Certificates
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Cryptographically sealed and tamper-evident certificates with verifiable QR codes.
          </p>
        </div>

        <button
          onClick={() => setCurrentView('verify-public')}
          className="self-start sm:self-auto px-4 py-2.5 bg-blue-50 hover:bg-blue-100 text-[#1E3A5F] border border-blue-200 text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <ShieldCheck className="w-4 h-4 text-blue-600" />
          <span>Open Public Verifier</span>
        </button>
      </div>

      {/* 1. ELIGIBILITY & INTEGRITY NOTICE */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50/50 p-5 rounded-2xl border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center shrink-0 mt-0.5">
            <FileCheck className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm text-slate-900">
              Automated Certificate Issuance Protocol
            </h4>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed max-w-xl">
              Certificates are automatically generated and cryptographically signed upon verified QR attendance check-in once the activity concludes.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold text-slate-700 bg-white/80 px-4 py-2 rounded-xl border border-blue-100 shrink-0">
          <Award className="w-4 h-4 text-amber-600" />
          <span>{certificates.length} Total Certificates Issued</span>
        </div>
      </div>

      {/* 2. CERTIFICATES GRID */}
      {certificates.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3 shadow-xs">
          <Award className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-display font-bold text-base text-slate-700">
            No certificates in your repository yet
          </h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Attend your registered NCC drills or NSS community drives with QR check-in to receive your verifiable digital certificates.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => {
            const isNss = cert.organization === 'NSS';

            return (
              <div
                key={cert.id}
                id={`cert-card-${cert.certificateId}`}
                className="bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
              >
                {/* Certificate Preview Top Header */}
                <div className="p-5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative">
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                        isNss
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                      }`}
                    >
                      {cert.organization} WING
                    </span>

                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                        cert.status === 'VALID'
                          ? 'bg-emerald-500 text-white'
                          : 'bg-rose-600 text-white'
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>

                  <div className="mt-4">
                    <span className="text-[10px] text-amber-400 font-serif italic block">
                      Certificate of Participation
                    </span>
                    <h3 className="font-display font-bold text-base text-white mt-0.5 line-clamp-1">
                      {cert.eventTitle}
                    </h3>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px] text-slate-300 border-t border-white/10 pt-2 font-mono">
                    <span>{cert.studentEnrollment}</span>
                    <span>+{cert.hoursAwarded} Hours</span>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Issue Date:</span>
                      <span className="font-semibold text-slate-800">{cert.issueDate}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-400">Authorized By:</span>
                      <span className="font-semibold text-slate-800 truncate max-w-[150px]">
                        {cert.coordinatorName}
                      </span>
                    </div>

                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-slate-400">Tamper-evident ID:</span>
                      <span className="font-bold text-[#1E3A5F]">{cert.certificateId}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex items-center gap-2">
                    <button
                      onClick={() => handleOpenCertificate(cert)}
                      className="flex-1 py-2.5 px-3 bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>View &amp; Print</span>
                    </button>

                    <button
                      onClick={() => {
                        setSelectedCert(cert);
                        setIsModalOpen(true);
                      }}
                      className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
                      title="Download PDF"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Certificate Modal */}
      <CertificateModal
        certificate={selectedCert}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
};
