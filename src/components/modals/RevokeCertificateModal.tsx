import React, { useState } from 'react';
import { X, AlertTriangle, ShieldAlert } from 'lucide-react';
import { DigitalCertificate } from '../../types';
import { useApp } from '../../context/AppContext';

interface RevokeCertificateModalProps {
  certificate: DigitalCertificate | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RevokeCertificateModal: React.FC<RevokeCertificateModalProps> = ({
  certificate,
  isOpen,
  onClose,
}) => {
  const { revokeCertificate } = useApp();
  const [reason, setReason] = useState(
    'Disciplinary council action: Attendance irregularity or duplicate check-in.'
  );

  if (!isOpen || !certificate) return null;

  const handleConfirm = () => {
    revokeCertificate(certificate.certificateId, reason);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-rose-700 p-6 text-white text-center">
          <div className="w-12 h-12 rounded-2xl bg-white/20 mx-auto flex items-center justify-center mb-2">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <h3 className="font-display text-lg font-extrabold">
            Revoke Digital Certificate
          </h3>
          <p className="text-xs text-rose-100 mt-0.5 font-mono">
            ID: {certificate.certificateId}
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
            <div className="text-slate-500 font-medium">Issued To:</div>
            <div className="font-bold text-slate-900">{certificate.studentName} ({certificate.studentEnrollment})</div>
            <div className="text-slate-600 text-[11px]">{certificate.eventTitle}</div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Official Reason for Revocation *
            </label>
            <textarea
              required
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 leading-relaxed"
            ></textarea>
            <span className="text-[10px] text-slate-400 mt-1 block">
              This note will be shown on public verification checks if queried.
            </span>
          </div>

          <div className="pt-2 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              onClick={handleConfirm}
              className="flex-1 py-3 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              Confirm Revocation
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
