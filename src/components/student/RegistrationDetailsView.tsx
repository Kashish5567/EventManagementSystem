import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Award,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  User,
  GraduationCap,
  Mail,
  Phone,
  XCircle,
  Clock3,
} from 'lucide-react';

export const RegistrationDetailsView: React.FC = () => {
  const {
    registrations,
    selectedRegistrationId,
    setCurrentView,
    events,
    cancelRegistration,
    navigateToEventDetail,
  } = useApp();

  const [copied, setCopied] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  const registration = registrations.find((r) => r.id === selectedRegistrationId) || registrations[0];

  if (!registration) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-3">
        <AlertCircle className="w-10 h-10 text-slate-400 mx-auto" />
        <h3 className="font-display font-bold text-base text-slate-800">Registration Not Found</h3>
        <p className="text-xs text-slate-500">The requested registration record could not be found.</p>
        <button
          onClick={() => setCurrentView('registrations')}
          className="px-4 py-2 bg-[#1E3A5F] text-white text-xs font-bold rounded-xl cursor-pointer"
        >
          Back to Registrations
        </button>
      </div>
    );
  }

  const event = events.find((e) => e.id === registration.eventId);
  const isEventCancelled = event && (event.status === 'CANCELLED' || event.status === 'Cancelled');
  const isNss = registration.organization === 'NSS';
  const isConfirmed = registration.status === 'CONFIRMED';
  const isAttended = registration.status === 'ATTENDED';
  const isCancelled = registration.status === 'CANCELLED';

  const handleCopyPass = () => {
    navigator.clipboard.writeText(registration.registrationNo);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirmCancel = () => {
    cancelRegistration(registration.id);
    setShowCancelModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Back Button */}
      <button
        id="btn-back-to-registrations"
        onClick={() => setCurrentView('registrations')}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#1E3A5F] transition-colors cursor-pointer group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to My Registrations</span>
      </button>

      {/* Main Pass Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        
        {/* Pass Header Banner */}
        <div
          className={`p-6 sm:p-8 text-white relative overflow-hidden ${
            isCancelled
              ? 'bg-slate-800'
              : isAttended
              ? 'bg-gradient-to-r from-emerald-800 to-[#1E3A5F]'
              : isNss
              ? 'bg-gradient-to-r from-[#2E7D32] to-[#1E3A5F]'
              : 'bg-gradient-to-r from-[#1E3A5F] to-[#152a45]'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
            <div className="space-y-2">
              
              <div className="flex items-center gap-2">
                <span className="px-3 py-0.5 rounded-full text-xs font-extrabold uppercase bg-white/20 backdrop-blur-xs border border-white/25">
                  {registration.organization} Wing Pass
                </span>

                {isEventCancelled ? (
                  <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-rose-500 text-white flex items-center gap-1">
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Event Cancelled</span>
                  </span>
                ) : (
                  <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-white text-slate-900">
                    {isAttended ? '✓ Completed' : isConfirmed ? '✓ Confirmed' : 'Cancelled'}
                  </span>
                )}
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                {registration.eventTitle}
              </h1>

              <p className="text-xs text-white/80">
                Registered on {new Date(registration.registeredAt).toLocaleString()}
              </p>
            </div>

            {/* Registration Pass ID Card */}
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center sm:text-right shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/80 block mb-1">
                Official Pass ID
              </span>
              <div className="flex items-center justify-center sm:justify-end gap-2">
                <span className="font-mono text-lg sm:text-xl font-black text-white">
                  {registration.registrationNo}
                </span>
                <button
                  type="button"
                  onClick={handleCopyPass}
                  title="Copy Pass Number"
                  className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Pass Details Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Event Cancelled Banner (Section 20) */}
          {isEventCancelled && (
            <div className="p-5 bg-rose-50 border-2 border-rose-200 rounded-2xl flex items-start gap-4 text-xs text-rose-950">
              <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-display font-black text-sm text-rose-950 block">Notice: Event Cancelled</span>
                <p className="text-rose-800 leading-relaxed">
                  This activity was officially cancelled by the institutional officer and will no longer occur. Your registration record (Pass #{registration.registrationNo}) remains safely preserved in your account history.
                </p>
              </div>
            </div>
          )}

          {/* Event Key Details */}
          {event && (
            <div className="space-y-3">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
                Activity Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <Calendar className="w-4 h-4 text-[#1E3A5F] mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Date</span>
                  <span className="text-xs font-bold text-slate-900">{event.startDate}</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <Clock className="w-4 h-4 text-[#1E3A5F] mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Time</span>
                  <span className="text-xs font-bold text-slate-900">{event.startTime} - {event.endTime}</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <MapPin className="w-4 h-4 text-[#1E3A5F] mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Venue</span>
                  <span className="text-xs font-bold text-slate-900 truncate block">{event.venue}</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <Award className="w-4 h-4 text-emerald-600 mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Hours Credit</span>
                  <span className="text-xs font-bold text-emerald-700">+{registration.volunteerHoursCredited} Hours</span>
                </div>
              </div>
            </div>
          )}

          {/* Student Verification Record */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
                Registered Student Profile
              </h2>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Verified Registration
              </span>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Full Name</span>
                <span className="font-bold text-slate-900">{registration.studentName}</span>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Enrollment Number</span>
                <span className="font-mono font-bold text-slate-900">{registration.studentEnrollment}</span>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Email Address</span>
                <span className="font-medium text-slate-700 truncate block">{registration.studentEmail}</span>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Branch &amp; Year</span>
                <span className="font-medium text-slate-700">{registration.studentBranch} • {registration.studentYear}</span>
              </div>
            </div>
          </div>

          {/* Important Guidelines Box */}
          <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#1E3A5F] shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <span className="font-bold text-slate-900 block">Activity Guidelines &amp; Instructions</span>
              <p className="text-slate-600 leading-relaxed">
                Please report at the venue at least 15 minutes before the scheduled start time. Wear proper university/unit uniform and carry your College ID card for entry verification.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            
            <button
              type="button"
              onClick={() => setCurrentView('registrations')}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-100 transition-colors cursor-pointer"
            >
              ← Back to Registrations
            </button>

            <div className="flex items-center gap-3">
              {event && (
                <button
                  type="button"
                  id="btn-view-event-from-reg"
                  onClick={() => navigateToEventDetail(event.id)}
                  className="px-4 py-2.5 rounded-xl bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  View Event Details
                </button>
              )}

              {isConfirmed && (
                <button
                  type="button"
                  id="btn-cancel-registration"
                  onClick={() => setShowCancelModal(true)}
                  className="px-4 py-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors cursor-pointer"
                >
                  Cancel Registration
                </button>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* Cancel Confirmation Dialog Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <XCircle className="w-7 h-7" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="font-display font-extrabold text-lg text-slate-900">
                Cancel Registration?
              </h3>
              <p className="text-xs text-slate-500">
                Are you sure you want to withdraw your registration for &ldquo;{registration.eventTitle}&rdquo;? Your seat will be released for other students.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Keep Registration
              </button>
              <button
                type="button"
                id="btn-confirm-cancel"
                onClick={handleConfirmCancel}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shadow-xs cursor-pointer"
              >
                Yes, Cancel Pass
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
