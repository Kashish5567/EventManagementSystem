import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Award,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ArrowRight,
  XCircle,
  ShieldCheck,
} from 'lucide-react';
import { EventRegistration, ActivityEvent } from '../../types';

interface RegistrationCardProps {
  registration: EventRegistration;
  event?: ActivityEvent;
  onViewDetails: (reg: EventRegistration) => void;
  onViewEvent?: (eventId: string) => void;
  onCancelRegistration?: (regId: string) => void;
}

export const RegistrationCard: React.FC<RegistrationCardProps> = ({
  registration,
  event,
  onViewDetails,
  onViewEvent,
  onCancelRegistration,
}) => {
  const [copied, setCopied] = useState(false);
  const isNss = registration.organization === 'NSS';

  const handleCopyId = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(registration.registrationNo);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isConfirmed = registration.status === 'CONFIRMED';
  const isAttended = registration.status === 'ATTENDED';
  const isCancelled = registration.status === 'CANCELLED';
  const isEventCancelled = event && (event.status === 'CANCELLED' || event.status === 'Cancelled');

  const formattedDate = new Date(registration.registeredAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div
      id={`reg-card-${registration.id}`}
      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-slate-300 hover:shadow-sm transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-5"
    >
      {/* Left Details */}
      <div className="space-y-3 min-w-0 flex-1">
        
        {/* Top Badges & ID */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider text-white ${
              isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
            }`}
          >
            {registration.organization}
          </span>

          {/* Registration ID pill with copy button */}
          <div className="inline-flex items-center gap-1.5 bg-slate-100 px-2.5 py-0.5 rounded-md font-mono text-xs font-bold text-slate-700">
            <span>Pass #{registration.registrationNo}</span>
            <button
              type="button"
              onClick={handleCopyId}
              title="Copy Pass ID"
              className="text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
            </button>
          </div>

          {/* Status Badge */}
          {isEventCancelled ? (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 inline-flex items-center gap-1">
              <XCircle className="w-3 h-3 text-rose-600" />
              <span>Event Cancelled</span>
            </span>
          ) : (
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold inline-flex items-center gap-1 ${
                isAttended
                  ? 'bg-emerald-100 text-emerald-800'
                  : isConfirmed
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-rose-100 text-rose-800'
              }`}
            >
              {isAttended && <CheckCircle2 className="w-3 h-3" />}
              {isCancelled && <XCircle className="w-3 h-3" />}
              <span>{isAttended ? 'Completed' : isConfirmed ? 'Registered' : 'Cancelled'}</span>
            </span>
          )}
        </div>

        {/* Event Title */}
        <h3 className="font-display font-bold text-base text-slate-900 leading-snug">
          {registration.eventTitle}
        </h3>

        {/* Metadata info */}
        <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-600">
          {event && (
            <>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#1E3A5F]" />
                <span>{event.startDate} • {event.startTime}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#1E3A5F]" />
                <span className="truncate max-w-[200px]">{event.venue}</span>
              </div>
            </>
          )}

          <div className="flex items-center gap-1.5 text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            <span>Registered on {formattedDate}</span>
          </div>

          <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
            <Award className="w-3.5 h-3.5" />
            <span>+{registration.volunteerHoursCredited} Volunteer Hours</span>
          </div>
        </div>

      </div>

      {/* Right Actions */}
      <div className="flex flex-wrap items-center gap-2.5 self-end lg:self-center shrink-0">
        
        {event && onViewEvent && (
          <button
            type="button"
            onClick={() => onViewEvent(event.id)}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            View Event
          </button>
        )}

        <button
          type="button"
          id={`btn-view-pass-${registration.id}`}
          onClick={() => onViewDetails(registration)}
          className="px-4 py-2 rounded-xl bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
        >
          <span>View Registration</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {isConfirmed && onCancelRegistration && (
          <button
            type="button"
            onClick={() => onCancelRegistration(registration.id)}
            className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
        )}

      </div>
    </div>
  );
};
