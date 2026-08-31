import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Award,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock3,
  UserCheck,
  Mail,
  Info,
  Check,
  Copy,
  XCircle,
} from 'lucide-react';
import { RegistrationModal } from './RegistrationModal';
import { RegistrationSuccessModal } from './RegistrationSuccessModal';
import { ActivityEvent, EventRegistration } from '../../types';
import {
  normalizeStatus,
  isRegistrationDeadlinePassed,
  checkEventEligibility,
  getEventById,
} from '../../services/eventService';

export const EventDetailsView: React.FC = () => {
  const {
    events,
    selectedEventId,
    setCurrentView,
    authenticatedStudent,
    currentUser,
    registrations,
    registerForEvent,
    navigateToRegistrationDetail,
  } = useApp();

  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [latestRegistration, setLatestRegistration] = useState<EventRegistration | null>(null);

  // Retrieve event safely by ID (fallback to matching in events state)
  const rawEvent = (selectedEventId ? getEventById(selectedEventId) : undefined) ||
    events.find((e) => e.id === selectedEventId);

  // Requirement 24: Students can only view published activities (strictly exclude DRAFT)
  const event =
    rawEvent && normalizeStatus(rawEvent.status) !== 'DRAFT'
      ? rawEvent
      : null;

  if (!event) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-3">
        <AlertCircle className="w-10 h-10 text-slate-400 mx-auto" />
        <h3 className="font-display font-bold text-base text-slate-800">Event Not Found</h3>
        <p className="text-xs text-slate-500">The requested event could not be found or is not published yet.</p>
        <button
          onClick={() => setCurrentView('events')}
          className="px-4 py-2 bg-[#1E3A5F] text-white text-xs font-bold rounded-xl cursor-pointer"
        >
          Back to Events Catalog
        </button>
      </div>
    );
  }

  const currentStudent = authenticatedStudent || {
    id: currentUser.id || 'usr-student-001',
    full_name: currentUser.name || 'Kashish Goyal',
    email: currentUser.email || 'kashish.goyal@college.edu.in',
    mobile: currentUser.phone || '9876543210',
    enrollment_number: currentUser.enrollmentNo || 'ITM2023CS0501',
    course: 'B.Tech',
    branch: currentUser.branch || 'Computer Science & Engineering',
    year: currentUser.year || '3rd Year',
    semester: '6th Semester',
    section: currentUser.section || 'CS-A',
    organization: (currentUser.organization as any) || 'NSS',
  };

  const studentOrg = currentStudent.organization || 'None';
  const isNss = event.organization === 'NSS';

  // Dynamic Capacity math
  const totalCapacity = event.maxParticipants || event.maxCapacity || 100;
  const registeredCount = registrations.filter(
    (r) => r.eventId === event.id && r.status === 'CONFIRMED'
  ).length;
  const availableSeats = Math.max(0, totalCapacity - registeredCount);
  const percentFilled = Math.min(100, Math.round((registeredCount / totalCapacity) * 100));
  const isFull = availableSeats === 0;

  // Centralized Deadline check
  const isDeadlinePassed = isRegistrationDeadlinePassed(event.registrationDeadline);

  // Check if student is already registered for this event
  const existingRegistration = registrations.find(
    (r) =>
      r.eventId === event.id &&
      (r.studentId === currentStudent.id ||
        r.studentEmail === currentStudent.email ||
        (currentStudent.id === 'usr-student-001' && r.studentId === 'usr-std-001')) &&
      r.status === 'CONFIRMED'
  );

  // Centralized Eligibility check
  const eligibilityResult = checkEventEligibility(event.eligibility, studentOrg);
  const isEligible = eligibilityResult.isEligible;

  const handleConfirmRegistration = () => {
    const res = registerForEvent(event.id);
    setIsRegisterModalOpen(false);
    if (res.success && res.registration) {
      setLatestRegistration(res.registration);
      setIsSuccessModalOpen(true);
    }
  };

  const handleViewRegistrationPass = () => {
    setIsSuccessModalOpen(false);
    if (latestRegistration) {
      navigateToRegistrationDetail(latestRegistration.id);
    } else if (existingRegistration) {
      navigateToRegistrationDetail(existingRegistration.id);
    } else {
      setCurrentView('registrations');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Back Button */}
      <button
        id="btn-back-to-events"
        onClick={() => setCurrentView('events')}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#1E3A5F] transition-colors cursor-pointer group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Events Catalog</span>
      </button>

      {/* Main Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        
        {/* Banner Hero */}
        <div className="relative h-64 sm:h-80 w-full bg-slate-900">
          <img
            src={event.bannerImage}
            alt={event.title}
            className="w-full h-full object-cover opacity-85"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Top Floating Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
            <span
              className={`px-3 py-1 rounded-md text-xs font-black uppercase tracking-wider text-white shadow-xs ${
                isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
              }`}
            >
              {event.organization} Wing
            </span>
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-white/95 text-slate-900 backdrop-blur-xs shadow-xs">
              +{event.volunteerHours} Volunteer Hours
            </span>
          </div>

          {/* Title & Category at bottom of image */}
          <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6 text-white space-y-1">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-widest block">
              {event.category}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {event.title}
            </h1>
          </div>
        </div>

        {/* Content Body Grid */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (2 Cols on Large Screens): Details, About, Highlights, Guidelines */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Quick Metadata 4-Block Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <Calendar className="w-4 h-4 text-[#1E3A5F] mb-1" />
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Date</span>
                <span className="text-xs font-bold text-slate-900">{event.startDate}</span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <Clock className="w-4 h-4 text-[#1E3A5F] mb-1" />
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Time</span>
                <span className="text-xs font-bold text-slate-900">{event.startTime} - {event.endTime}</span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <MapPin className="w-4 h-4 text-[#1E3A5F] mb-1" />
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Venue</span>
                <span className="text-xs font-bold text-slate-900 truncate block">{event.venue}</span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <Clock3 className="w-4 h-4 text-[#1E3A5F] mb-1" />
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Deadline</span>
                <span className="text-xs font-bold text-slate-900">{event.registrationDeadline}</span>
              </div>
            </div>

            {/* About This Activity */}
            <div className="space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900">
                About This Activity
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {event.description}
              </p>
            </div>

            {/* Key Highlights */}
            {event.highlights && event.highlights.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Key Highlights &amp; Inclusions
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {event.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Eligibility Section */}
            <div className="space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Eligibility &amp; Criteria
              </h2>
              <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#1E3A5F] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-slate-900 block">{event.eligibility}</span>
                  <p className="text-slate-600 leading-relaxed">
                    Participants must be registered students in good standing. Attendance will be recorded via coordinator sign-in at the scheduled venue.
                  </p>
                </div>
              </div>
            </div>

            {/* Faculty Coordinator Info */}
            <div className="space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Activity Coordinator
              </h2>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1E3A5F] text-white flex items-center justify-center font-bold text-sm">
                    {event.coordinator.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{event.coordinator.name}</h4>
                    <p className="text-xs text-slate-500">{event.coordinator.designation} • {event.coordinator.unit}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span className="font-mono">{event.coordinator.email}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (1 Col): Registration Card & Status Call-to-Action */}
          <div className="space-y-6">
            
            {/* Registration Box Card */}
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200 space-y-6 sticky top-6 shadow-xs">
              
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Registration Overview
                </span>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Join This Activity
                </h3>
              </div>

              {/* Capacity Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-600">{registeredCount} / {totalCapacity} Enrolled</span>
                  <span className={isFull ? 'text-rose-600' : 'text-emerald-700'}>
                    {isFull ? 'CAPACITY FULL' : `${availableSeats} Seats Available`}
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isFull
                        ? 'bg-rose-500'
                        : percentFilled >= 80
                        ? 'bg-amber-500'
                        : isNss
                        ? 'bg-[#2E7D32]'
                        : 'bg-[#1E3A5F]'
                    }`}
                    style={{ width: `${percentFilled}%` }}
                  />
                </div>
              </div>

              {/* Registration CTAs per exact CASE requirements */}
              <div className="space-y-3 pt-2">
                
                {/* CASE: Event Cancelled (Section 20: registered students see Event Cancelled) */}
                {normalizeStatus(event.status) === 'CANCELLED' ? (
                  <div className="space-y-3">
                    <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-900 text-xs space-y-2 text-center font-semibold">
                      <XCircle className="w-8 h-8 text-rose-600 mx-auto" />
                      <span className="text-sm font-black text-rose-950 block">Event Cancelled</span>
                      <p className="text-[11px] text-rose-700 leading-relaxed">
                        This institutional activity has been cancelled by the officer and is no longer active.
                      </p>
                      {existingRegistration && (
                        <div className="mt-2 pt-2 border-t border-rose-200 text-left text-[11px] text-rose-900 space-y-1">
                          <span className="font-bold block">Your Enrolment:</span>
                          <span>Pass #{existingRegistration.registrationNo} (Your registration record remains preserved in your account).</span>
                        </div>
                      )}
                    </div>
                    {existingRegistration && (
                      <button
                        type="button"
                        onClick={() => navigateToRegistrationDetail(existingRegistration.id)}
                        className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>View Preserved Registration Pass</span>
                      </button>
                    )}
                  </div>
                ) : existingRegistration ? (
                  /* CASE 2: Already Registered */
                  <div className="space-y-3">
                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-950 space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <span className="font-bold text-xs">Registration Confirmed</span>
                      </div>
                      <p className="text-xs text-emerald-800">
                        You have an active registration pass for this event.
                      </p>
                      <div className="font-mono text-xs font-bold bg-white/80 px-2.5 py-1 rounded-lg border border-emerald-200">
                        Pass #{existingRegistration.registrationNo}
                      </div>
                    </div>

                    <button
                      id="btn-view-existing-registration"
                      onClick={() => navigateToRegistrationDetail(existingRegistration.id)}
                      className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>View Registration Pass</span>
                    </button>
                  </div>
                ) : normalizeStatus(event.status) === 'COMPLETED' ? (
                  /* CASE 6: Event Completed */
                  <div className="p-4 bg-slate-200 border border-slate-300 rounded-2xl text-slate-800 text-xs space-y-1 text-center font-semibold">
                    <CheckCircle2 className="w-6 h-6 text-slate-600 mx-auto mb-1" />
                    <span>Event Completed</span>
                    <p className="text-[11px] text-slate-600">This event concluded on {event.endDate}.</p>
                  </div>
                ) : isFull ? (
                  /* CASE 3: Event Full */
                  <div className="space-y-2">
                    <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 text-xs space-y-1 text-center font-semibold">
                      <AlertCircle className="w-6 h-6 text-amber-600 mx-auto mb-1" />
                      <span>Event Full</span>
                      <p className="text-[11px] text-amber-700">All {totalCapacity} participant seats are filled.</p>
                    </div>
                    <button
                      disabled
                      className="w-full py-3 px-4 rounded-xl bg-slate-200 text-slate-400 text-xs font-bold cursor-not-allowed text-center"
                    >
                      Registration Closed (Full)
                    </button>
                  </div>
                ) : isDeadlinePassed ? (
                  /* CASE 4: Deadline Passed */
                  <div className="space-y-2">
                    <div className="p-4 bg-slate-100 border border-slate-200 rounded-2xl text-slate-700 text-xs space-y-1 text-center font-semibold">
                      <Clock3 className="w-6 h-6 text-slate-500 mx-auto mb-1" />
                      <span>Registration Closed</span>
                      <p className="text-[11px] text-slate-500">The registration deadline ({event.registrationDeadline}) has passed.</p>
                    </div>
                    <button
                      disabled
                      className="w-full py-3 px-4 rounded-xl bg-slate-200 text-slate-400 text-xs font-bold cursor-not-allowed text-center"
                    >
                      Registration Closed
                    </button>
                  </div>
                ) : !isEligible ? (
                  /* Eligibility restriction */
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 text-xs space-y-1 text-center font-semibold">
                    <AlertCircle className="w-5 h-5 text-amber-600 mx-auto mb-1" />
                    <span>Eligibility Notice</span>
                    <p className="text-[11px] text-amber-700">
                      {eligibilityResult.message || `You are not eligible to register for this activity. (${event.eligibility})`}
                    </p>
                  </div>
                ) : (
                  /* CASE 1: Eligible, Open, Not full, Not registered -> SHOW REGISTER NOW */
                  <button
                    id="btn-open-register-modal"
                    onClick={() => setIsRegisterModalOpen(true)}
                    className="w-full py-3.5 px-4 rounded-xl bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer group"
                  >
                    <ShieldCheck className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>Register Now</span>
                  </button>
                )}

              </div>

              {/* Benefits summary */}
              <div className="pt-4 border-t border-slate-200 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>+{event.volunteerHours} Volunteer Hours credited</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#1E3A5F] shrink-0" />
                  <span>Verified institutional certificate</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* 1. Registration Confirmation Modal */}
      <RegistrationModal
        event={event}
        student={currentStudent}
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        onConfirm={handleConfirmRegistration}
      />

      {/* 2. Registration Success Modal */}
      <RegistrationSuccessModal
        isOpen={isSuccessModalOpen}
        event={event}
        registration={latestRegistration}
        onClose={() => setIsSuccessModalOpen(false)}
        onViewRegistration={handleViewRegistrationPass}
        onBrowseMore={() => {
          setIsSuccessModalOpen(false);
          setCurrentView('events');
        }}
      />

    </div>
  );
};
