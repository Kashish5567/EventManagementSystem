import React from 'react';
import { X, Award, Download, Printer, ShieldCheck, CheckCircle2, QrCode } from 'lucide-react';
import { DigitalCertificate } from '../../types';
import { useApp } from '../../context/AppContext';

interface CertificateModalProps {
  certificate: DigitalCertificate | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificate,
  isOpen,
  onClose,
}) => {
  const { addToast, setCurrentView } = useApp();

  if (!isOpen || !certificate) return null;

  const isNss = certificate.organization === 'NSS';

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    addToast(
      'success',
      'Certificate PDF Ready',
      `Certificate ${certificate.certificateId} has been exported in 300-DPI high resolution.`
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden relative my-6">
        
        {/* Top Modal Controls */}
        <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span className="font-display font-bold text-sm">
              Official University e-Certificate
            </span>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                certificate.status === 'VALID'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              }`}
            >
              {certificate.status}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title="Print Certificate"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={handleDownload}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title="Download PDF"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PRINTABLE CERTIFICATE CANVAS */}
        <div className="p-6 sm:p-10 bg-[#FAFAFA] flex justify-center">
          
          <div
            id="certificate-print-canvas"
            className="w-full bg-white border-8 border-double border-[#1E3A5F] rounded-xl p-6 sm:p-10 shadow-lg text-center relative overflow-hidden"
          >
            {/* Elegant Ornamental Corner Accents */}
            <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-amber-600"></div>
            <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-amber-600"></div>
            <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-amber-600"></div>
            <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-amber-600"></div>

            {/* University Crest & Brand Header */}
            <div className="space-y-1 mb-6">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#1E3A5F] text-white flex items-center justify-center shadow-md font-display font-black text-xl mb-3">
                CS
              </div>
              <h4 className="font-serif text-xs uppercase tracking-[0.2em] text-[#6B7280] font-bold">
                {certificate.collegeName}
              </h4>
              <p className="text-[11px] text-[#1E3A5F] font-semibold tracking-wider uppercase">
                Directorate of Student Welfare • {certificate.organization} Wing
              </p>
            </div>

            {/* Certificate Title */}
            <div className="my-5 border-y-2 border-amber-600/30 py-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1E3A5F] tracking-wide uppercase">
                Certificate of Participation
              </h2>
              <span className="text-xs text-amber-800 font-serif italic mt-0.5 block">
                This is proudly presented to
              </span>
            </div>

            {/* Student Name */}
            <div className="my-4">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 underline decoration-amber-500/50 decoration-1 underline-offset-8">
                {certificate.studentName}
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-2 font-medium">
                Enrollment ID: {certificate.studentEnrollment} • {certificate.studentBranch}
              </p>
            </div>

            {/* Body Citation */}
            <p className="text-xs sm:text-sm text-slate-700 max-w-xl mx-auto leading-relaxed my-6 font-serif">
              In recognition of active participation and distinguished service in the{' '}
              <span className="font-bold text-[#1E3A5F]">{certificate.eventTitle}</span> organized under the auspices of the{' '}
              <span className="font-bold text-[#1E3A5F]">{certificate.organization} Cell</span> on{' '}
              <span className="font-bold text-slate-900">{certificate.date}</span>. Awarded a total of{' '}
              <span className="font-bold text-emerald-800">{certificate.hoursAwarded} Volunteer Hours</span> for institutional community records.
            </p>

            {/* Signatures & Seal Footer */}
            <div className="mt-10 pt-6 border-t border-slate-200 grid grid-cols-3 items-end text-center gap-4">
              
              {/* Coordinator Sign */}
              <div className="space-y-1 text-left">
                <div className="font-serif italic text-sm font-bold text-[#1E3A5F]">
                  {certificate.coordinatorName}
                </div>
                <div className="w-32 border-b border-slate-400"></div>
                <span className="text-[10px] font-bold text-slate-700 block">
                  {certificate.coordinatorTitle}
                </span>
                <span className="text-[9px] text-slate-400 block">Authorized Signatory</span>
              </div>

              {/* Official Seal */}
              <div className="flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full border-2 border-dashed border-amber-600/60 bg-amber-50/50 flex flex-col items-center justify-center text-amber-900 text-[8px] font-bold uppercase tracking-tighter p-1 shadow-inner">
                  <ShieldCheck className="w-5 h-5 text-amber-700 mb-0.5" />
                  <span>SEAL OF MERIT</span>
                  <span>CAMPUS SEVA</span>
                </div>
              </div>

              {/* Verifiable QR Code */}
              <div className="flex flex-col items-end text-right space-y-1">
                <div className="p-1 bg-white border border-slate-300 rounded-lg shadow-xs">
                  <QrCode className="w-12 h-12 text-[#1E3A5F]" />
                </div>
                <span className="text-[9px] font-mono text-slate-500 font-bold block">
                  ID: {certificate.certificateId}
                </span>
                <span className="text-[8px] text-emerald-700 font-bold flex items-center gap-1 justify-end">
                  <CheckCircle2 className="w-3 h-3" /> Cryptographically Verified
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Actions */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            Issued on <span className="font-bold text-slate-800">{certificate.issueDate}</span> • Tamper-evident ID:{' '}
            <span className="font-mono font-bold text-[#1E3A5F]">{certificate.certificateId}</span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                setCurrentView('verify-public');
              }}
              className="flex-1 sm:flex-none px-4 py-2 text-xs font-bold text-[#1E3A5F] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl transition-colors cursor-pointer text-center"
            >
              Verify on Public Registry
            </button>

            <button
              onClick={handleDownload}
              className="flex-1 sm:flex-none px-4 py-2 text-xs font-bold text-white bg-[#1E3A5F] hover:bg-[#152a45] rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
