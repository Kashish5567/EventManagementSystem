import React, { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  Award,
  ShieldCheck,
  User,
  GraduationCap,
  Mail,
  Phone,
  CheckSquare,
  Square,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { ActivityEvent, StudentUserRecord } from '../../types';

interface RegistrationModalProps {
  event: ActivityEvent | null;
  student: Partial<StudentUserRecord> | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  event,
  student,
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
}) => {
  const [agreed, setAgreed] = useState(false);

  if (!isOpen || !event) return null;

  const isNss = event.organization === 'NSS';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden relative my-6">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-xs ${
                isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
              }`}
            >
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-display font-extrabold text-lg text-slate-900 leading-tight">
                Confirm Your Registration
              </h2>
              <p className="text-xs text-slate-500">
                Review your activity details and student profile before submitting.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          
          {/* Event Summary Card */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <span
                className={`px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider text-white ${
                  isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
                }`}
              >
                {event.organization} Wing
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                +{event.volunteerHours} Volunteer Hours
              </span>
            </div>

            <h3 className="font-display font-bold text-base text-slate-900">
              {event.title}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0" />
                <span className="truncate">{event.startDate} • {event.startTime}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0" />
                <span className="truncate">{event.venue}</span>
              </div>
            </div>
          </div>

          {/* Student Identity Record (READ-ONLY) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                Student Profile Information (Read-Only)
              </h4>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Verified Identity
              </span>
            </div>

            <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Full Name</span>
                <span className="font-bold text-slate-900">{student?.full_name || 'Student Name'}</span>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Enrollment Number</span>
                <span className="font-mono font-bold text-slate-900">{student?.enrollment_number || 'ITM2023CS0501'}</span>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">College Email</span>
                <span className="font-medium text-slate-700 truncate block">{student?.email || 'student@college.edu.in'}</span>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Mobile Number</span>
                <span className="font-medium text-slate-700">{student?.mobile || '+91 98765 43210'}</span>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Course & Branch</span>
                <span className="font-medium text-slate-700">
                  {student?.course || 'B.Tech'} - {student?.branch || 'Computer Science'}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Year & Section</span>
                <span className="font-medium text-slate-700">
                  {student?.year || '3rd Year'} • Section {student?.section || 'A'}
                </span>
              </div>
            </div>
          </div>

          {/* Confirmation Checkbox */}
          <div
            onClick={() => setAgreed(!agreed)}
            className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors flex items-start gap-3 cursor-pointer select-none"
          >
            <input
              type="checkbox"
              id="confirm-terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1E3A5F] focus:ring-[#1E3A5F] cursor-pointer"
            />
            <label htmlFor="confirm-terms" className="text-xs text-slate-700 leading-relaxed cursor-pointer">
              I confirm that the student information above is accurate and I commit to attending and following the discipline guidelines for this event.
            </label>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            id="btn-confirm-registration-submit"
            onClick={onConfirm}
            disabled={!agreed || isLoading}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-2 ${
              agreed && !isLoading
                ? 'bg-[#1E3A5F] hover:bg-[#152a45] text-white cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {isLoading ? (
              <span>Registering...</span>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Confirm Registration</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
