import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Award,
  Shield,
  HeartHandshake,
  CheckCircle2,
  AlertCircle,
  Edit,
  Trash2,
  XCircle,
  Send,
  Download,
  Search,
  Filter,
  Check,
  UserCheck,
  Mail,
  Phone,
  FileSpreadsheet,
  Layers,
  Sparkles,
  Lock,
  Activity,
} from 'lucide-react';
import { normalizeStatus, getEventById } from '../../services/eventService';
import { EventStatus, EventType } from '../../types';

export const OfficerEventDetailsView: React.FC = () => {
  const {
    currentRole,
    currentUser,
    events,
    registrations,
    selectedEventId,
    navigateToOfficerEventsList,
    navigateToOfficerEventEdit,
    publishEvent,
    cancelEvent,
    deleteEvent,
    updateEvent,
    addToast,
  } = useApp();

  const isNcc = currentRole === 'NCC_OFFICER';
  const orgCode = isNcc ? 'NCC' : 'NSS';

  const [activeTab, setActiveTab] = useState<'overview' | 'cadets'>('overview');
  const [studentSearch, setStudentSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Confirmation Modals
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showOngoingModal, setShowOngoingModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);

  // Find target event
  const event = events.find((e) => e.id === selectedEventId) || (selectedEventId ? getEventById(selectedEventId) : null) || events.find((e) => e.organization === orgCode);

  if (!event) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-4 max-w-lg mx-auto shadow-xs">
        <AlertCircle className="w-12 h-12 text-slate-400 mx-auto" />
        <h3 className="font-display font-bold text-lg text-slate-800">Event Not Found</h3>
        <p className="text-xs text-slate-500">The requested event could not be located in {orgCode} records.</p>
        <button
          type="button"
          onClick={() => navigateToOfficerEventsList(orgCode)}
          className={`px-5 py-2.5 text-white text-xs font-bold rounded-xl cursor-pointer ${
            isNcc ? 'bg-[#1E3A5F]' : 'bg-[#2E7D32]'
          }`}
        >
          Back to Events List
        </button>
      </div>
    );
  }

  // Strict Organization Data Isolation (Requirement 23)
  if (event.organization !== orgCode) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-rose-200 text-center space-y-4 max-w-lg mx-auto shadow-xs">
        <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <Shield className="w-6 h-6" />
        </div>
        <h3 className="font-display font-bold text-lg text-slate-900">Access Restricted</h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          You do not have authorization to view {event.organization} records.
          {isNcc
            ? ' NCC Officers can only view and manage NCC events.'
            : ' NSS Officers can only view and manage NSS events.'}
        </p>
        <button
          type="button"
          onClick={() => navigateToOfficerEventsList(orgCode)}
          className={`px-5 py-2.5 text-white text-xs font-bold rounded-xl cursor-pointer ${
            isNcc ? 'bg-[#1E3A5F]' : 'bg-[#2E7D32]'
          }`}
        >
          Back to {orgCode} Events List
        </button>
      </div>
    );
  }

  const normStatus = normalizeStatus(event.status);
  const isDraft = normStatus === 'DRAFT';
  const isCancelled = normStatus === 'CANCELLED';
  const isCompleted = normStatus === 'COMPLETED';
  const hasStarted = (() => {
    if (!event.startDate) return false;
    try {
      const startDateTime = new Date(`${event.startDate}T${event.startTime || '00:00'}`).getTime();
      return !isNaN(startDateTime) && Date.now() >= startDateTime;
    } catch {
      return false;
    }
  })();
  const isLockedFromEditing = isCompleted || hasStarted || isCancelled;

  // Dynamic Registration Calculations (Requirement 22 & 26, Section 52)
  const maxParticipants = event.maxParticipants || event.maxCapacity || 100;
  const eventRegistrations = registrations.filter(
    (r) => (r.eventId === event.id || (r as any).event_id === event.id) && r.organization === orgCode
  );
  const confirmedRegistrations = eventRegistrations.filter((r) => r.status === 'CONFIRMED');
  const registeredCount = confirmedRegistrations.length;
  const availableSeats = Math.max(0, maxParticipants - registeredCount);
  const fillPercent = Math.min(Math.round((registeredCount / maxParticipants) * 100), 100);

  // Filtered registrations for table
  const filteredRegistrations = eventRegistrations.filter((reg) => {
    if (statusFilter !== 'ALL' && reg.status !== statusFilter) return false;
    const query = studentSearch.toLowerCase().trim();
    if (!query) return true;
    const sName = (reg.studentName || '').toLowerCase();
    const sRoll = (reg.studentEnrollment || reg.enrollmentNo || '').toLowerCase();
    const sPass = (reg.registrationNo || reg.registrationNumber || '').toLowerCase();
    const sEmail = (reg.studentEmail || '').toLowerCase();
    const sBranch = (reg.studentBranch || reg.branch || '').toLowerCase();
    const sCourse = (reg.studentCourse || reg.course || '').toLowerCase();
    return (
      sName.includes(query) ||
      sRoll.includes(query) ||
      sPass.includes(query) ||
      sEmail.includes(query) ||
      sBranch.includes(query) ||
      sCourse.includes(query)
    );
  });

  const handlePublishNow = () => {
    publishEvent(event.id);
    setShowPublishModal(false);
  };

  const handleMarkOngoing = () => {
    updateEvent(event.id, { status: 'ONGOING' });
    setShowOngoingModal(false);
  };

  const handleMarkCompleted = () => {
    updateEvent(event.id, { status: 'COMPLETED' });
    setShowCompleteModal(false);
  };

  const handleCancelNow = () => {
    cancelEvent(event.id);
    setShowCancelModal(false);
  };

  const handleDeleteNow = () => {
    deleteEvent(event.id);
    setShowDeleteModal(false);
    navigateToOfficerEventsList(orgCode);
  };

  const handleExportRoster = () => {
    if (eventRegistrations.length === 0) {
      addToast('info', 'No Data', 'There are no registrations to export yet.');
      return;
    }
    const headers = ['Registration No', 'Student Name', 'Enrollment No', 'Branch', 'Year', 'Status', 'Registered At'];
    const csvRows = [headers.join(',')];
    eventRegistrations.forEach((r) => {
      csvRows.push(
        [
          `"${r.registrationNumber}"`,
          `"${r.studentName}"`,
          `"${r.enrollmentNo}"`,
          `"${r.branch || 'General'}"`,
          `"${r.year || '1st Year'}"`,
          `"${r.status}"`,
          `"${new Date(r.registeredAt).toLocaleDateString()}"`,
        ].join(',')
      );
    });
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.id}_student_roster.csv`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('success', 'Roster Exported', 'CSV roster downloaded successfully.');
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigateToOfficerEventsList(orgCode)}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {isNcc ? 'NCC Events' : 'NSS Events'}</span>
        </button>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* View Registrations Button (Requirement 23) */}
          <button
            type="button"
            onClick={() => setActiveTab('cadets')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 font-bold text-xs rounded-xl transition-all cursor-pointer ${
              activeTab === 'cadets'
                ? isNcc
                  ? 'bg-[#1E3A5F] text-white shadow-xs'
                  : 'bg-[#2E7D32] text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>View Registrations</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-black/10 font-mono">
              {registeredCount}
            </span>
          </button>

          {!isLockedFromEditing && (
            <button
              type="button"
              onClick={() => navigateToOfficerEventEdit(event.id, orgCode)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
            >
              <Edit className="w-3.5 h-3.5 text-slate-500" />
              <span>Edit Event</span>
            </button>
          )}

          {/* DRAFT -> PUBLISHED */}
          {isDraft && (
            <button
              type="button"
              onClick={() => setShowPublishModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Publish Now</span>
            </button>
          )}

          {/* PUBLISHED -> ONGOING */}
          {normStatus === 'PUBLISHED' && (
            <button
              type="button"
              onClick={() => setShowOngoingModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Mark Ongoing</span>
            </button>
          )}

          {/* ONGOING -> COMPLETED */}
          {normStatus === 'ONGOING' && (
            <button
              type="button"
              onClick={() => setShowCompleteModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Mark Completed</span>
            </button>
          )}

          {/* CANCEL EVENT: Allowed from DRAFT, PUBLISHED, ONGOING */}
          {(isDraft || normStatus === 'PUBLISHED' || normStatus === 'ONGOING') && (
            <button
              type="button"
              onClick={() => setShowCancelModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
            >
              <XCircle className="w-3.5 h-3.5 text-rose-500" />
              <span>Cancel Event</span>
            </button>
          )}

          {/* DELETE DRAFT: Only DRAFT */}
          {isDraft && (
            <button
              type="button"
              onClick={() => setShowDeleteModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-slate-500" />
              <span>Delete Draft</span>
            </button>
          )}

          {/* Section 46: COMPLETED or CANCELLED -> No further modification */}
          {(isCompleted || isCancelled) && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 border border-slate-200 text-slate-600 font-bold text-xs rounded-xl">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              <span>{isCompleted ? 'Completed — No further modification' : 'Cancelled — No further modification'}</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Hero Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Banner Image / Header Strip */}
        <div className="relative h-48 sm:h-60 w-full bg-slate-900 overflow-hidden">
          <img
            src={event.bannerImage || (isNcc ? 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80' : 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80')}
            alt={event.title}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          <div className="absolute bottom-4 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 text-white">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider ${
                    isNcc ? 'bg-amber-400 text-slate-950' : 'bg-emerald-400 text-slate-950'
                  }`}
                >
                  {event.organization} Institutional Activity
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-white/20 text-white backdrop-blur-xs">
                  {event.eventType || 'ACTIVITY'}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    normStatus === 'PUBLISHED'
                      ? 'bg-emerald-500 text-white'
                      : normStatus === 'DRAFT'
                      ? 'bg-slate-500 text-white'
                      : normStatus === 'ONGOING'
                      ? 'bg-blue-500 text-white'
                      : 'bg-rose-500 text-white'
                  }`}
                >
                  {normStatus}
                </span>
              </div>
              <h1 className="font-display text-xl sm:text-3xl font-black text-white tracking-tight">
                {event.title}
              </h1>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                <span>ID: {event.id}</span>
                <span>•</span>
                <span>{event.category || 'General'}</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 text-white text-right shrink-0 border border-white/20">
              <div className="text-[10px] uppercase font-bold text-slate-300">Activity Credit</div>
              <div className="font-display font-black text-2xl text-amber-300">
                {event.volunteerHours} <span className="text-xs text-white">Hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Registration Statistics Strip (Requirement 22) */}
        <div className="p-6 bg-slate-50/60 border-b border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div>
              <h3 className="font-display font-bold text-xs text-slate-800 uppercase tracking-wider">
                Registration Statistics
              </h3>
              <p className="text-[11px] text-slate-500">
                Dynamic calculations based on confirmed student registrations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('cadets')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                isNcc
                  ? 'bg-[#1E3A5F] text-white hover:bg-[#152a45]'
                  : 'bg-[#2E7D32] text-white hover:bg-[#205723]'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>View Registrations</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Registered
              </span>
              <div className="font-display font-black text-3xl text-slate-900 mt-0.5">
                {registeredCount}
              </div>
              <span className="text-[11px] text-slate-500 block mt-1">
                Confirmed student passes
              </span>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Capacity
              </span>
              <div className="font-display font-black text-3xl text-slate-900 mt-0.5">
                {maxParticipants}
              </div>
              <span className="text-[11px] text-slate-500 block mt-1">
                Maximum allowed participants
              </span>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Available
              </span>
              <div
                className={`font-display font-black text-3xl mt-0.5 ${
                  availableSeats === 0
                    ? 'text-rose-600'
                    : availableSeats <= 10
                    ? 'text-amber-600'
                    : 'text-emerald-600'
                }`}
              >
                {availableSeats}
              </div>
              <span className="text-[11px] text-slate-500 block mt-1">
                {availableSeats === 0 ? 'Capacity full' : 'Seats currently available'}
              </span>
            </div>
          </div>

          <div className="mt-3 space-y-1">
            <div className="flex justify-between text-[11px] font-medium text-slate-500">
              <span>Allocation Progress: {fillPercent}%</span>
              <span>{availableSeats} seats remaining</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  fillPercent >= 100
                    ? 'bg-rose-500'
                    : fillPercent >= 80
                    ? 'bg-amber-500'
                    : isNcc
                    ? 'bg-[#1E3A5F]'
                    : 'bg-[#2E7D32]'
                }`}
                style={{ width: `${fillPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 px-6 gap-6 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`py-3.5 border-b-2 cursor-pointer transition-colors ${
              activeTab === 'overview'
                ? isNcc
                  ? 'border-[#1E3A5F] text-[#1E3A5F]'
                  : 'border-[#2E7D32] text-[#2E7D32]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Event Details &amp; Guidelines
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('cadets')}
            className={`py-3.5 border-b-2 cursor-pointer transition-colors flex items-center gap-2 ${
              activeTab === 'cadets'
                ? isNcc
                  ? 'border-[#1E3A5F] text-[#1E3A5F]'
                  : 'border-[#2E7D32] text-[#2E7D32]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <span>{isNcc ? 'Registered Cadets' : 'Registered Volunteers'}</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-100 text-slate-700 font-mono">
              {eventRegistrations.length}
            </span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 sm:p-8">
          {activeTab === 'overview' ? (
            <div className="space-y-6">
              {/* Event Details Specifications Grid (Requirement 22) */}
              <div>
                <h3 className="font-display font-extrabold text-sm text-slate-900 uppercase tracking-wider mb-3">
                  Event Specifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Event Title
                    </span>
                    <div className="font-bold text-slate-900 text-xs mt-1">{event.title}</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Organization
                    </span>
                    <div className="font-bold text-slate-900 text-xs mt-1 flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${isNcc ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                      <span>{event.organization} Institutional Unit</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Event Type
                    </span>
                    <div className="font-bold text-slate-900 text-xs mt-1">{event.eventType || 'ACTIVITY'}</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Venue
                    </span>
                    <div className="font-bold text-slate-900 text-xs mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>{event.venue}</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Date &amp; Schedule
                    </span>
                    <div className="font-bold text-slate-900 text-xs mt-1 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>{event.startDate} {event.endDate ? `to ${event.endDate}` : ''}</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Time
                    </span>
                    <div className="font-bold text-slate-900 text-xs mt-1 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>{event.startTime} – {event.endTime}</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Registration Deadline
                    </span>
                    <div className="font-bold text-slate-900 text-xs mt-1 font-mono text-rose-600">
                      {event.registrationDeadline}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Maximum Participants
                    </span>
                    <div className="font-bold text-slate-900 text-xs mt-1">{maxParticipants} Students</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Eligibility
                    </span>
                    <div className="font-bold text-slate-900 text-xs mt-1">
                      {event.eligibility === 'ALL_STUDENTS'
                        ? 'All Students'
                        : event.eligibility === 'NCC_ONLY'
                        ? 'NCC Cadets Only'
                        : event.eligibility === 'NSS_ONLY'
                        ? 'NSS Volunteers Only'
                        : event.eligibility}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Volunteer Hours
                    </span>
                    <div className="font-bold text-amber-600 text-xs mt-1">{event.volunteerHours} Hours</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Certificate Availability
                    </span>
                    <div className="font-bold text-xs mt-1 flex items-center gap-1.5">
                      {event.certificateEnabled !== false ? (
                        <>
                          <Award className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Available</span>
                        </>
                      ) : (
                        <span className="text-slate-500">Not Available</span>
                      )}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Status
                    </span>
                    <div className="mt-1">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          normStatus === 'PUBLISHED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : normStatus === 'DRAFT'
                            ? 'bg-slate-100 text-slate-800'
                            : normStatus === 'ONGOING'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {normStatus}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-display font-extrabold text-sm text-slate-900 uppercase tracking-wider mb-2">
                  Description
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  {event.description}
                </p>
              </div>

              {/* Highlights */}
              {event.highlights && event.highlights.length > 0 && (
                <div>
                  <h3 className="font-display font-extrabold text-sm text-slate-900 uppercase tracking-wider mb-2">
                    Key Highlights &amp; Inclusions
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {event.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Coordinator Information */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm ${
                      isNcc ? 'bg-[#1E3A5F]' : 'bg-[#2E7D32]'
                    }`}
                  >
                    {event.coordinator?.name ? event.coordinator.name.charAt(0) : 'O'}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      {event.coordinator?.name || currentUser.name}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {event.coordinator?.designation || (isNcc ? 'Associate NCC Officer' : 'Programme Officer')} • {event.coordinator?.unit || 'Institutional Cell'}
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-600 font-mono">
                  {event.coordinator?.email || `${orgCode.toLowerCase()}.officer@college.edu.in`}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Cadet Table Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Search enrolled students by name, roll no, email, branch..."
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 font-semibold focus:outline-hidden"
                  >
                    <option value="ALL">All Statuses</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="ATTENDED">Attended</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>

                  <button
                    type="button"
                    onClick={handleExportRoster}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-600" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Cadet Table (Requirement 23 - All 8 specified fields) */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                {filteredRegistrations.length === 0 ? (
                  <div className="p-8 text-center space-y-2">
                    <Users className="w-8 h-8 text-slate-300 mx-auto" />
                    <div className="font-bold text-xs text-slate-700">No Registrations Found</div>
                    <p className="text-[11px] text-slate-400">
                      {eventRegistrations.length === 0
                        ? 'Students have not registered for this event yet.'
                        : 'No student matches your search query.'}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200">
                          <th className="py-2.5 px-4">#</th>
                          <th className="py-2.5 px-4">Student Name</th>
                          <th className="py-2.5 px-3">Enrollment Number</th>
                          <th className="py-2.5 px-3">Email</th>
                          <th className="py-2.5 px-3">Course</th>
                          <th className="py-2.5 px-3">Branch</th>
                          <th className="py-2.5 px-3">Year</th>
                          <th className="py-2.5 px-3">Registration Date</th>
                          <th className="py-2.5 px-4 text-right">Registration Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs">
                        {filteredRegistrations.map((reg, index) => {
                          const enrollmentNo = reg.studentEnrollment || reg.enrollmentNo || 'ENR-N/A';
                          const email = reg.studentEmail || `${enrollmentNo.toLowerCase()}@college.edu.in`;
                          const course = reg.studentCourse || reg.course || 'B.Tech';
                          const branch = reg.studentBranch || reg.branch || 'Computer Science';
                          const year = reg.studentYear || reg.year || '3rd Year';
                          const regDate = reg.registeredAt
                            ? new Date(reg.registeredAt).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })
                            : 'N/A';

                          return (
                            <tr key={reg.id} className="hover:bg-slate-50/70">
                              <td className="py-3 px-4 font-mono text-slate-400 text-[11px]">
                                {index + 1}
                              </td>
                              <td className="py-3 px-4">
                                <div className="font-bold text-slate-900">{reg.studentName}</div>
                                <div className="text-[10px] text-slate-400 font-mono">
                                  {reg.registrationNo || reg.registrationNumber}
                                </div>
                              </td>
                              <td className="py-3 px-3 font-mono font-semibold text-slate-800">
                                {enrollmentNo}
                              </td>
                              <td className="py-3 px-3 font-mono text-slate-600 text-[11px]">
                                {email}
                              </td>
                              <td className="py-3 px-3 text-slate-700 text-[11px]">
                                {course}
                              </td>
                              <td className="py-3 px-3 text-slate-700 text-[11px]">
                                {branch}
                              </td>
                              <td className="py-3 px-3 text-slate-700 text-[11px]">
                                {year}
                              </td>
                              <td className="py-3 px-3 text-slate-500 text-[11px] whitespace-nowrap">
                                {regDate}
                              </td>
                              <td className="py-3 px-4 text-right">
                                <span
                                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    reg.status === 'CONFIRMED'
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                      : reg.status === 'ATTENDED'
                                      ? 'bg-purple-50 text-purple-700 border border-purple-200'
                                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                                  }`}
                                >
                                  {reg.status}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal: Cancel Event (Section 20) */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <XCircle className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-display text-lg font-black text-slate-900">
                Cancel this event?
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                This will mark the event as cancelled and students will no longer be able to register.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCancelNow}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
              >
                Cancel Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal: Publish Event (Section 18) */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white mx-auto shadow-md ${
                isNcc ? 'bg-[#1E3A5F]' : 'bg-[#2E7D32]'
              }`}
            >
              <Send className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-display text-lg font-black text-slate-900">
                Publish this event?
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Once published, students will be able to view and register for this activity.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowPublishModal(false)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePublishNow}
                className={`flex-1 py-2.5 font-bold text-xs text-white rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer ${
                  isNcc ? 'bg-[#1E3A5F] hover:bg-[#152a45]' : 'bg-[#2E7D32] hover:bg-[#205723]'
                }`}
              >
                Publish Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal: Delete Draft (Requirement 21) */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-display text-lg font-black text-slate-900">
                Delete this draft?
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteNow}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
              >
                Delete Draft
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Confirmation Modal: Mark Ongoing (Section 46) */}
      {showOngoingModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-md">
              <Activity className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-display text-lg font-black text-slate-900">
                Mark event as Ongoing?
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                This indicates the activity has commenced. Status will transition from PUBLISHED to ONGOING.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowOngoingModal(false)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleMarkOngoing}
                className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
              >
                Mark Ongoing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal: Mark Completed (Section 46) */}
      {showCompleteModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-display text-lg font-black text-slate-900">
                Mark event as Completed?
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Once marked as COMPLETED, no further modifications can be made to this event.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCompleteModal(false)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleMarkCompleted}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
              >
                Complete Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
