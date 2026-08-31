import React, { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  Users,
  Award,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  QrCode,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { ActivityEvent } from '../../types';
import { useApp } from '../../context/AppContext';

interface EventDetailModalProps {
  event: ActivityEvent | null;
  isOpen: boolean;
  onClose: () => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  isOpen,
  onClose,
}) => {
  const { currentUser, currentRole, registerForEvent, registrations, setCurrentView } = useApp();
  
  const [step, setStep] = useState<'details' | 'confirm' | 'success'>('details');
  const [generatedPassNo, setGeneratedPassNo] = useState<string>('');

  if (!isOpen || !event) return null;

  const isNss = event.organization === 'NSS';
  const percentFilled = Math.round((event.registeredCount / event.maxCapacity) * 100);
  const isFull = event.registeredCount >= event.maxCapacity;

  // Check if student is already registered
  const existingReg = registrations.find(
    (r) => r.eventId === event.id && r.studentId === currentUser.id && r.status === 'CONFIRMED'
  );

  const handleStartRegister = () => {
    setStep('confirm');
  };

  const handleConfirmSubmit = () => {
    const res = registerForEvent(event.id);
    if (res.success && res.regNo) {
      setGeneratedPassNo(res.regNo);
      setStep('success');
    }
  };

  const handleCloseAll = () => {
    setStep('details');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden relative my-6">
        
        {/* Close Button */}
        <button
          onClick={handleCloseAll}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {step === 'details' && (
          <div>
            {/* Banner */}
            <div className="relative h-52 sm:h-64 w-full bg-slate-900">
              <img
                src={event.bannerImage}
                alt={event.title}
                className="w-full h-full object-cover opacity-85"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

              {/* Overlays */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-md text-xs font-black uppercase tracking-wider text-white shadow-xs ${
                    isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
                  }`}
                >
                  {event.organization} WING
                </span>
                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-white/90 text-slate-900 backdrop-blur-xs">
                  +{event.volunteerHours} Volunteer Hours
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[11px] font-bold text-amber-300 uppercase tracking-widest block mb-1">
                  {event.category}
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold line-clamp-2">
                  {event.title}
                </h2>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              
              {/* Core Details Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <Calendar className="w-4 h-4 text-[#1E3A5F] mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Date</span>
                  <span className="text-xs font-bold text-slate-800">{event.startDate}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <Clock className="w-4 h-4 text-[#1E3A5F] mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Time</span>
                  <span className="text-xs font-bold text-slate-800">{event.startTime}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <MapPin className="w-4 h-4 text-[#1E3A5F] mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Venue</span>
                  <span className="text-xs font-bold text-slate-800 truncate block">{event.venue}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <Users className="w-4 h-4 text-[#1E3A5F] mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Capacity</span>
                  <span className="text-xs font-bold text-slate-800">
                    {event.registeredCount}/{event.maxCapacity}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="font-display text-sm font-bold text-slate-900">About this Activity</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {event.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="space-y-2">
                <h4 className="font-display text-sm font-bold text-slate-900">Key Highlights & Inclusions</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {event.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Organizer & Eligibility info */}
              <div className="p-4 bg-blue-50/60 rounded-2xl border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-blue-900 uppercase tracking-wider block">
                    Coordinated By
                  </span>
                  <span className="font-bold text-slate-900">{event.coordinator.name}</span>
                  <span className="text-slate-500 block">{event.coordinator.designation} • {event.coordinator.unit}</span>
                </div>

                <div className="sm:text-right">
                  <span className="text-[10px] font-bold text-blue-900 uppercase tracking-wider block">
                    Registration Closes
                  </span>
                  <span className="font-bold text-rose-700">{event.registrationDeadline}</span>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-2 flex items-center justify-between gap-4 border-t border-slate-100">
                <div>
                  <span className="text-xs text-slate-500 block">Available Seats</span>
                  <span className="text-sm font-bold text-slate-900">
                    {Math.max(0, event.maxCapacity - event.registeredCount)} seats remaining
                  </span>
                </div>

                {existingReg ? (
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Registered (Pass #{existingReg.registrationNo})
                    </span>
                  </div>
                ) : isFull ? (
                  <button
                    disabled
                    className="px-6 py-3 rounded-xl bg-slate-200 text-slate-500 font-bold text-xs cursor-not-allowed"
                  >
                    Event Full
                  </button>
                ) : (
                  <button
                    onClick={handleStartRegister}
                    className={`px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white shadow-xs transition-all cursor-pointer flex items-center gap-2 ${
                      isNss
                        ? 'bg-[#2E7D32] hover:bg-[#236327]'
                        : 'bg-[#1E3A5F] hover:bg-[#152a45]'
                    }`}
                  >
                    <span>Proceed to Online Registration</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>
          </div>
        )}

        {/* STEP 2: CONFIRMATION FORM WITH PRE-FILLED STUDENT PROFILE */}
        {step === 'confirm' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 text-[#1E3A5F] mx-auto flex items-center justify-center mb-2">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-slate-900">
                Confirm Activity Registration
              </h3>
              <p className="text-xs text-slate-500">
                Review your profile details before generating your digital attendance pass.
              </p>
            </div>

            {/* Event Summary Pill */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 block">{event.title}</span>
                <span className="text-slate-500 text-[11px]">{event.startDate} • {event.startTime} • {event.venue}</span>
              </div>
              <span className="px-2 py-1 rounded bg-blue-100 text-[#1E3A5F] font-bold text-[10px]">
                +{event.volunteerHours} Hrs
              </span>
            </div>

            {/* Pre-filled Profile Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-slate-500 font-medium block mb-1">Student Full Name</label>
                <input
                  type="text"
                  disabled
                  value={currentUser.name}
                  className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-900 font-bold"
                />
              </div>

              <div>
                <label className="text-slate-500 font-medium block mb-1">Enrollment Number</label>
                <input
                  type="text"
                  disabled
                  value={currentUser.enrollmentNo}
                  className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-900 font-mono font-bold"
                />
              </div>

              <div>
                <label className="text-slate-500 font-medium block mb-1">Academic Department</label>
                <input
                  type="text"
                  disabled
                  value={currentUser.branch || 'Computer Science & Engineering'}
                  className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-900"
                />
              </div>

              <div>
                <label className="text-slate-500 font-medium block mb-1">College Email Address</label>
                <input
                  type="text"
                  disabled
                  value={currentUser.email}
                  className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-900"
                />
              </div>
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                By registering, you commit to timely attendance. Certificate eligibility requires attendance check-in via QR scan at the venue.
              </span>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep('details')}
                className="flex-1 py-3 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                Back to Details
              </button>

              <button
                type="button"
                onClick={handleConfirmSubmit}
                className="flex-1 py-3 text-xs font-bold text-white bg-[#1E3A5F] hover:bg-[#152a45] rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Registration</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SUCCESS & DIGITAL PASS DISPLAY */}
        {step === 'success' && (
          <div className="p-6 sm:p-8 space-y-6 text-center">
            <div className="w-16 h-16 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="font-display text-2xl font-extrabold text-slate-900">
                Registration Confirmed!
              </h3>
              <p className="text-xs text-slate-500">
                Your entry has been recorded in the central event roster.
              </p>
            </div>

            {/* Digital Pass Card */}
            <div className="max-w-md mx-auto p-5 bg-gradient-to-br from-[#1E3A5F] to-[#152a45] rounded-2xl text-white text-left relative overflow-hidden shadow-xl border border-white/10">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-blue-200 font-bold uppercase tracking-widest block">
                    CampusSeva Event Pass
                  </span>
                  <h4 className="font-display font-bold text-base mt-0.5 text-white">
                    {event.title}
                  </h4>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                  CONFIRMED
                </span>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[10px] text-blue-300 block">Pass / Reg ID</span>
                  <span className="font-mono font-bold text-amber-300">{generatedPassNo}</span>
                </div>
                <div>
                  <span className="text-[10px] text-blue-300 block">Student</span>
                  <span className="font-bold">{currentUser.name}</span>
                </div>
                <div>
                  <span className="text-[10px] text-blue-300 block">Date & Venue</span>
                  <span className="text-[11px]">{event.startDate} • {event.venue}</span>
                </div>
                <div>
                  <span className="text-[10px] text-blue-300 block">Credit Hours</span>
                  <span className="font-bold text-emerald-300">+{event.volunteerHours} Hours</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between bg-white/10 p-2.5 rounded-xl text-[11px]">
                <div className="flex items-center gap-2">
                  <QrCode className="w-6 h-6 text-white" />
                  <span className="text-blue-100">Scan at entrance for QR attendance check-in</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  handleCloseAll();
                  setCurrentView('registrations');
                }}
                className="flex-1 py-3 text-xs font-bold text-[#1E3A5F] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl transition-colors cursor-pointer"
              >
                View My Registrations
              </button>

              <button
                onClick={handleCloseAll}
                className="flex-1 py-3 text-xs font-bold text-white bg-[#1E3A5F] hover:bg-[#152a45] rounded-xl transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
