import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  Calendar,
  Clock,
  MapPin,
  Award,
  ArrowRight,
  Sparkles,
  X,
} from 'lucide-react';
import { ActivityEvent, EventRegistration } from '../../types';

interface RegistrationSuccessModalProps {
  isOpen: boolean;
  event: ActivityEvent | null;
  registration: EventRegistration | null;
  onClose: () => void;
  onViewRegistration: () => void;
  onBrowseMore: () => void;
}

export const RegistrationSuccessModal: React.FC<RegistrationSuccessModalProps> = ({
  isOpen,
  event,
  registration,
  onClose,
  onViewRegistration,
  onBrowseMore,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !event || !registration) return null;

  const handleCopyPass = () => {
    navigator.clipboard.writeText(registration.registrationNo);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const isNss = event.organization === 'NSS';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden relative text-center p-6 sm:p-8 space-y-6 my-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Success Icon */}
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        {/* Title */}
        <div className="space-y-1">
          <h2 className="font-display font-extrabold text-2xl text-slate-900">
            Registration Confirmed!
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            You are successfully registered for this activity.
          </p>
        </div>

        {/* Registration Pass Box */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left space-y-3">
          
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Registration Pass ID
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono font-extrabold text-sm text-[#1E3A5F]">
                {registration.registrationNo}
              </span>
              <button
                type="button"
                onClick={handleCopyPass}
                title="Copy Registration Pass"
                className="p-1 rounded-md bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-display font-bold text-sm text-slate-900">
              {event.title}
            </h4>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold text-white ${
                  isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
                }`}
              >
                {event.organization}
              </span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#1E3A5F]" />
                <span>{event.startDate}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#1E3A5F]" />
                <span className="truncate max-w-[150px]">{event.venue}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-500">Credit upon completion:</span>
            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              +{event.volunteerHours} Volunteer Hours
            </span>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-2">
          <button
            type="button"
            id="btn-view-my-registration"
            onClick={onViewRegistration}
            className="w-full py-2.5 px-4 rounded-xl bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>View My Registration</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onBrowseMore}
            className="w-full py-2 px-4 rounded-xl text-slate-600 hover:text-slate-900 text-xs font-semibold hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Browse More Events
          </button>
        </div>

      </div>
    </div>
  );
};
