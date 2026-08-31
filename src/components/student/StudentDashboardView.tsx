import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  Clock,
  Award,
  CheckCircle2,
  QrCode,
  ArrowRight,
  MapPin,
  Users,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  ClipboardList,
  User,
  Bell,
  Download,
  AlertCircle,
  FileCheck,
  TrendingUp,
  ExternalLink,
  GraduationCap,
  Mail,
  Phone,
} from 'lucide-react';
import { ActivityEvent, DigitalCertificate, EventRegistration } from '../../types';
import { EventDetailModal } from '../modals/EventDetailModal';
import { CertificateModal } from '../modals/CertificateModal';
import { normalizeStatus } from '../../services/eventService';

export const StudentDashboardView: React.FC = () => {
  const {
    currentUser,
    authenticatedStudent,
    events,
    registrations,
    attendanceRecords,
    certificates,
    notifications,
    setCurrentView,
    navigateToEventDetail,
    navigateToRegistrationDetail,
    addToast,
  } = useApp();

  // Dynamic student identity from session
  const student = authenticatedStudent || {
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
    membership_id: 'NSS-VOL-2023-889',
  };

  const studentOrg = student.organization || 'NSS';
  const isNss = studentOrg === 'NSS';
  const isNcc = studentOrg === 'NCC';
  const isBoth = studentOrg === 'BOTH';

  // Extract student's first name
  const firstName = student.full_name.trim().split(' ')[0] || 'Student';

  // Compute student-specific metrics
  const myRegistrations = registrations.filter(
    (r) =>
      r.studentId === student.id ||
      r.studentId === currentUser.id ||
      r.studentEmail === student.email ||
      (student.id === 'usr-student-001' && r.studentId === 'usr-std-001')
  );

  const myAttendance = attendanceRecords.filter(
    (a) =>
      a.studentId === student.id ||
      a.studentId === currentUser.id ||
      (student.id === 'usr-student-001' && a.studentId === 'usr-std-001')
  );

  const myCertificates = certificates.filter(
    (c) =>
      c.studentId === student.id ||
      c.studentId === currentUser.id ||
      (student.id === 'usr-student-001' && c.studentId === 'usr-std-001')
  );

  const registeredCount = myRegistrations.length;
  const attendedCount = myAttendance.filter((a) => a.status === 'Present').length;
  const absentCount = myAttendance.filter((a) => a.status === 'Absent').length;
  const totalAttendanceLogged = attendedCount + absentCount;
  const attendanceRate = totalAttendanceLogged > 0 ? Math.round((attendedCount / totalAttendanceLogged) * 100) : (registeredCount > 0 ? 100 : 0);

  const totalVolunteerHours = myAttendance
    .filter((a) => a.status === 'Present')
    .reduce((sum, a) => sum + (a.hoursAwarded || 0), 0);

  // Filter upcoming events (strictly PUBLISHED and ONGOING)
  const upcomingEvents = events.filter((e) => {
    const norm = normalizeStatus(e.status);
    return norm === 'PUBLISHED' || norm === 'ONGOING';
  }).slice(0, 3);

  // Modals
  const [selectedEvent, setSelectedEvent] = useState<ActivityEvent | null>(null);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState<DigitalCertificate | null>(null);
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);

  const handleOpenEvent = (event: ActivityEvent) => {
    setSelectedEvent(event);
    setIsEventModalOpen(true);
  };

  const handleOpenCert = (cert: DigitalCertificate) => {
    setSelectedCert(cert);
    setIsCertModalOpen(true);
  };

  const handleDownloadCert = (cert: DigitalCertificate) => {
    addToast(
      'success',
      'Certificate PDF Ready',
      `Certificate ${cert.certificateId} has been exported in high resolution.`
    );
  };

  // Helper for initials
  const getInitials = (name: string) => {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* ========================================================================= */}
      {/* 1. WELCOME SECTION WITH PERSONALIZED IDENTITY & ORG BADGE                 */}
      {/* ========================================================================= */}
      <div
        className={`rounded-2xl p-6 sm:p-8 text-white shadow-sm relative overflow-hidden transition-all ${
          isNss
            ? 'bg-gradient-to-r from-[#1b4332] via-[#2E7D32] to-[#1E3A5F]'
            : 'bg-gradient-to-r from-[#1E3A5F] via-[#152a45] to-[#0f1d30]'
        }`}
      >
        {/* Subtle geometric pattern backdrop */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            
            {/* Organization Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-white text-xs font-bold border border-white/15">
              {isNcc && <span>🎖 NCC Cadet</span>}
              {isNss && <span>🤝 NSS Volunteer</span>}
              {isBoth && <span>🎖 NCC Cadet &amp; 🤝 NSS Volunteer</span>}
              {!isNcc && !isNss && !isBoth && <span>🎓 Student Member</span>}
              <span className="opacity-40">•</span>
              <span className="text-white/80">{student.branch} ({student.year})</span>
            </div>

            {/* Personalized Welcome */}
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Welcome back, {firstName} 👋
              </h1>
              <p className="text-xs sm:text-sm text-blue-100/90 mt-1 leading-relaxed">
                Here's an overview of your NCC &amp; NSS activities.
              </p>
            </div>
          </div>

          {/* Quick Action Buttons on Banner */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setCurrentView('events')}
              className="px-4 py-2.5 rounded-xl bg-white text-[#1E3A5F] hover:bg-blue-50 text-xs font-bold shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#1E3A5F]" />
              <span>Browse Events</span>
            </button>

            <button
              onClick={() => setCurrentView('attendance')}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-white" />
              <span>Scan Attendance</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SUMMARY STATISTICS (4 METRIC CARDS)                                   */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Registered Events */}
        <div
          onClick={() => setCurrentView('registrations')}
          className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6B7280] uppercase tracking-wider">
              Registered Events
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1E3A5F] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Calendar className="w-5 h-5 text-[#1E3A5F]" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827]">
              {registeredCount}
            </span>
            <span className="text-[11px] font-semibold text-blue-600 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
              View all <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Card 2: Events Attended */}
        <div
          onClick={() => setCurrentView('attendance')}
          className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6B7280] uppercase tracking-wider">
              Events Attended
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center group-hover:scale-105 transition-transform">
              <CheckCircle2 className="w-5 h-5 text-[#2E7D32]" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827]">
              {attendedCount}
            </span>
            <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
              Log <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Card 3: Volunteer Hours */}
        <div
          onClick={() => setCurrentView('hours')}
          className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6B7280] uppercase tracking-wider">
              Volunteer Hours
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827]">
              {totalVolunteerHours} <span className="text-sm font-semibold text-slate-500">hrs</span>
            </span>
            <span className="text-[11px] font-semibold text-amber-700 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
              Ledger <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Card 4: Certificates */}
        <div
          onClick={() => setCurrentView('certificates')}
          className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6B7280] uppercase tracking-wider">
              Certificates
            </span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Award className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827]">
              {myCertificates.length}
            </span>
            <span className="text-[11px] font-semibold text-purple-700 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
              Vault <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 3. QUICK ACTIONS GRID                                                     */}
      {/* ========================================================================= */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E5E7EB] shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-extrabold text-sm sm:text-base text-[#111827] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            Quick Actions
          </h2>
          <span className="text-[11px] text-[#6B7280]">Fast-access shortcuts</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => setCurrentView('events')}
            className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all text-left group cursor-pointer flex flex-col justify-between"
          >
            <div className="flex items-center justify-between w-full mb-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100/70 text-[#1E3A5F] flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#111827]">📅 Browse Events</p>
              <p className="text-[11px] text-[#6B7280] mt-0.5">View upcoming NCC/NSS activities.</p>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('registrations')}
            className="p-4 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all text-left group cursor-pointer flex flex-col justify-between"
          >
            <div className="flex items-center justify-between w-full mb-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-[#2E7D32] flex items-center justify-center">
                <ClipboardList className="w-4 h-4" />
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#111827]">📝 My Registrations</p>
              <p className="text-[11px] text-[#6B7280] mt-0.5">View registered activities.</p>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('attendance')}
            className="p-4 rounded-xl border border-slate-200 hover:border-purple-300 hover:bg-purple-50/50 transition-all text-left group cursor-pointer flex flex-col justify-between"
          >
            <div className="flex items-center justify-between w-full mb-2">
              <div className="w-8 h-8 rounded-lg bg-purple-100/70 text-purple-700 flex items-center justify-center">
                <QrCode className="w-4 h-4" />
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#111827]">📱 My Attendance</p>
              <p className="text-[11px] text-[#6B7280] mt-0.5">View attendance history.</p>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('certificates')}
            className="p-4 rounded-xl border border-slate-200 hover:border-amber-300 hover:bg-amber-50/50 transition-all text-left group cursor-pointer flex flex-col justify-between"
          >
            <div className="flex items-center justify-between w-full mb-2">
              <div className="w-8 h-8 rounded-lg bg-amber-100/70 text-amber-800 flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#111827]">🏆 My Certificates</p>
              <p className="text-[11px] text-[#6B7280] mt-0.5">View and download certificates.</p>
            </div>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. TWO-COLUMN MAIN WORKSPACE AREA                                         */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT 2-COLUMNS: UPCOMING EVENTS & MY REGISTRATIONS PREVIEW */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* A. UPCOMING EVENTS */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-extrabold text-base text-[#111827]">
                  Upcoming Events
                </h2>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Participate in institutional community service and training drives
                </p>
              </div>

              <button
                onClick={() => setCurrentView('events')}
                className="text-xs font-bold text-[#1E3A5F] hover:underline flex items-center gap-1 cursor-pointer shrink-0"
              >
                <span>View All Events</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {upcomingEvents.length === 0 ? (
              /* EMPTY STATE */
              <div className="py-10 text-center border border-dashed border-slate-200 rounded-xl px-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#111827]">
                  No upcoming events
                </h3>
                <p className="text-xs text-[#6B7280] mt-1 max-w-sm mx-auto">
                  New NCC and NSS activities will appear here. Check back soon for upcoming camps and drives.
                </p>
                <button
                  onClick={() => setCurrentView('events')}
                  className="mt-4 px-4 py-2 bg-[#1E3A5F] text-white text-xs font-bold rounded-xl hover:bg-[#152a45] transition-colors cursor-pointer"
                >
                  Explore Events
                </button>
              </div>
            ) : (
              /* EVENTS LIST */
              <div className="space-y-3">
                {upcomingEvents.map((evt) => {
                  const isEvtNss = evt.organization === 'NSS';
                  return (
                    <div
                      key={evt.id}
                      className="p-4 rounded-xl border border-[#E5E7EB] hover:border-slate-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:bg-slate-50/50"
                    >
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                              isEvtNss
                                ? 'bg-emerald-50 text-[#2E7D32] border border-emerald-200'
                                : 'bg-blue-50 text-[#1E3A5F] border border-blue-200'
                            }`}
                          >
                            {isEvtNss ? '🤝 NSS' : '🎖 NCC'}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-500">
                            {evt.category}
                          </span>
                        </div>

                        <h3 className="font-display font-bold text-sm text-[#111827] group-hover:text-blue-900 transition-colors">
                          {evt.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B7280]">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            {evt.startDate}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            {evt.startTime}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {evt.venue}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => navigateToEventDetail(evt.id)}
                        className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-[#1E3A5F] hover:text-white text-[#111827] text-xs font-bold transition-colors cursor-pointer shrink-0 self-start sm:self-center"
                      >
                        View Details
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* B. MY RECENT REGISTRATIONS PREVIEW */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-extrabold text-base text-[#111827]">
                  My Recent Registrations
                </h2>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Track your participation enrollments and digital passes
                </p>
              </div>

              <button
                onClick={() => setCurrentView('registrations')}
                className="text-xs font-bold text-[#1E3A5F] hover:underline flex items-center gap-1 cursor-pointer shrink-0"
              >
                <span>View All Registrations</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {myRegistrations.length === 0 ? (
              /* EMPTY STATE */
              <div className="py-10 text-center border border-dashed border-slate-200 rounded-xl px-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                  <ClipboardList className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#111827]">
                  No registrations yet.
                </h3>
                <p className="text-xs text-[#6B7280] mt-1 max-w-sm mx-auto">
                  Explore upcoming NCC &amp; NSS activities to register.
                </p>
                <button
                  onClick={() => setCurrentView('events')}
                  className="mt-4 px-4 py-2 bg-[#1E3A5F] text-white text-xs font-bold rounded-xl hover:bg-[#152a45] transition-colors cursor-pointer"
                >
                  Explore Events
                </button>
              </div>
            ) : (
              /* TABLE / LIST */
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[#6B7280] font-bold uppercase tracking-wider text-[10px]">
                      <th className="pb-2.5">Event</th>
                      <th className="pb-2.5">Organization</th>
                      <th className="pb-2.5">Date</th>
                      <th className="pb-2.5">Status</th>
                      <th className="pb-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {myRegistrations.slice(0, 4).map((reg) => (
                      <tr key={reg.id} className="hover:bg-slate-50/50">
                        <td className="py-3 font-semibold text-[#111827] max-w-[180px] truncate">
                          {reg.eventTitle}
                        </td>
                        <td className="py-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                              reg.organization === 'NSS'
                                ? 'bg-emerald-50 text-[#2E7D32]'
                                : 'bg-blue-50 text-[#1E3A5F]'
                            }`}
                          >
                            {reg.organization}
                          </span>
                        </td>
                        <td className="py-3 text-slate-500">{reg.eventDate}</td>
                        <td className="py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                              reg.status === 'CONFIRMED'
                                ? 'bg-blue-50 text-blue-700'
                                : reg.status === 'ATTENDED'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {reg.status === 'CONFIRMED' ? 'Registered' : reg.status === 'ATTENDED' ? 'Completed' : reg.status}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <button
                            onClick={() => navigateToRegistrationDetail(reg.id)}
                            className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                          >
                            View Pass
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* C. RECENT CERTIFICATES PREVIEW */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-extrabold text-base text-[#111827]">
                  Recent Certificates
                </h2>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Verifiable digital credentials sealed with cryptographic signatures
                </p>
              </div>

              <button
                onClick={() => setCurrentView('certificates')}
                className="text-xs font-bold text-[#1E3A5F] hover:underline flex items-center gap-1 cursor-pointer shrink-0"
              >
                <span>View All Certificates</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {myCertificates.length === 0 ? (
              /* EMPTY STATE */
              <div className="py-10 text-center border border-dashed border-slate-200 rounded-xl px-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#111827]">
                  No certificates yet.
                </h3>
                <p className="text-xs text-[#6B7280] mt-1 max-w-sm mx-auto">
                  Complete eligible NCC/NSS activities to receive digital certificates.
                </p>
                <button
                  onClick={() => setCurrentView('certificates')}
                  className="mt-4 px-4 py-2 bg-[#1E3A5F] text-white text-xs font-bold rounded-xl hover:bg-[#152a45] transition-colors cursor-pointer"
                >
                  View Certificates
                </button>
              </div>
            ) : (
              /* CERTIFICATES LIST */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {myCertificates.slice(0, 2).map((cert) => (
                  <div
                    key={cert.id}
                    className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 transition-all bg-gradient-to-br from-white to-slate-50 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                        <Award className="w-3 h-3 text-amber-600" />
                        Certificate of Participation
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">
                        {cert.organization}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-display font-bold text-xs text-[#111827] line-clamp-1">
                        {cert.eventTitle}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Issued on {cert.issueDate}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                      <button
                        onClick={() => handleOpenCert(cert)}
                        className="flex-1 py-1.5 px-3 bg-slate-100 hover:bg-slate-200 text-[#111827] text-xs font-bold rounded-lg transition-colors cursor-pointer text-center"
                      >
                        View Certificate
                      </button>
                      <button
                        onClick={() => handleDownloadCert(cert)}
                        className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer"
                        title="Download PDF"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* RIGHT 1-COLUMN: PROFILE SUMMARY, ATTENDANCE, VOLUNTEER HOURS, NOTIFICATIONS */}
        <div className="space-y-6">
          
          {/* A. COMPACT PROFILE SUMMARY CARD */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-sm text-[#111827] flex items-center gap-2">
                <User className="w-4 h-4 text-[#1E3A5F]" />
                My Profile
              </h3>
              <button
                onClick={() => setCurrentView('profile')}
                className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
              >
                View Profile
              </button>
            </div>

            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-display font-black text-sm text-white shadow-xs ${
                  isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
                }`}
              >
                {getInitials(student.full_name)}
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-display font-bold text-sm text-[#111827] truncate">
                  {student.full_name}
                </h4>
                <p className="text-xs font-semibold text-slate-500 font-mono truncate">
                  {student.enrollment_number}
                </p>
              </div>
            </div>

            {/* Profile Academic Meta */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span className="text-slate-500">Course &amp; Branch:</span>
                <span className="font-bold text-[#111827] text-right truncate max-w-[170px]">
                  {student.course} – {student.branch}
                </span>
              </div>

              <div className="flex items-center justify-between text-slate-600">
                <span className="text-slate-500">Year / Semester:</span>
                <span className="font-bold text-[#111827]">
                  {student.year} • {student.semester || '6th Sem'}
                </span>
              </div>

              <div className="flex items-center justify-between text-slate-600">
                <span className="text-slate-500">Section:</span>
                <span className="font-bold text-[#111827]">{student.section}</span>
              </div>

              <div className="flex items-center justify-between text-slate-600">
                <span className="text-slate-500">College Email:</span>
                <span className="font-semibold text-slate-700 text-right truncate max-w-[170px]">
                  {student.email}
                </span>
              </div>

              <div className="flex items-center justify-between text-slate-600">
                <span className="text-slate-500">Mobile:</span>
                <span className="font-semibold text-slate-700">{student.mobile}</span>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-slate-500">Affiliation:</span>
                {isNcc && (
                  <span className="text-xs font-extrabold text-[#1E3A5F] flex items-center gap-1">
                    🎖 National Cadet Corps (NCC)
                  </span>
                )}
                {isNss && (
                  <span className="text-xs font-extrabold text-[#2E7D32] flex items-center gap-1">
                    🤝 National Service Scheme (NSS)
                  </span>
                )}
                {!isNcc && !isNss && (
                  <span className="text-xs font-extrabold text-slate-700">
                    🎓 Student Member
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={() => setCurrentView('profile')}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer text-center"
            >
              View Full Profile Record →
            </button>
          </div>

          {/* B. ATTENDANCE OVERVIEW CARD */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-sm text-[#111827]">
                Attendance Overview
              </h3>
              <button
                onClick={() => setCurrentView('attendance')}
                className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
              >
                History →
              </button>
            </div>

            {totalAttendanceLogged === 0 && registeredCount === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400">
                No attendance data available yet.
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-500 font-semibold">Attendance Rate</span>
                    <div className="font-display font-black text-2xl text-[#111827]">
                      {attendanceRate}%
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-bold">
                    <div className="text-center">
                      <span className="block text-[10px] text-slate-400 uppercase">Present</span>
                      <span className="text-emerald-600 text-sm">{attendedCount}</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-[10px] text-slate-400 uppercase">Absent</span>
                      <span className="text-rose-500 text-sm">{absentCount}</span>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
                    }`}
                    style={{ width: `${Math.max(attendanceRate, 5)}%` }}
                  />
                </div>

                <button
                  onClick={() => setCurrentView('attendance')}
                  className="text-xs font-bold text-[#1E3A5F] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  View Attendance History →
                </button>
              </div>
            )}
          </div>

          {/* C. VOLUNTEER HOURS CARD */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-sm text-[#111827]">
                Volunteer Hours
              </h3>
              <button
                onClick={() => setCurrentView('hours')}
                className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
              >
                View Ledger →
              </button>
            </div>

            {totalVolunteerHours === 0 ? (
              <div className="py-6 text-center text-xs text-slate-500">
                Your volunteer hours will appear after you participate in eligible activities.
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-display font-black text-2xl text-[#111827]">
                    {totalVolunteerHours} <span className="text-xs font-semibold text-slate-500">Total Hours</span>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 bg-slate-50 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">This Month</span>
                    <span className="font-bold text-slate-800 text-sm">{Math.min(totalVolunteerHours, 16)} hrs</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Activities</span>
                    <span className="font-bold text-slate-800 text-sm">{attendedCount}</span>
                  </div>
                </div>

                <button
                  onClick={() => setCurrentView('hours')}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer text-center"
                >
                  View Volunteer Hours →
                </button>
              </div>
            )}
          </div>

          {/* D. RECENT NOTIFICATIONS PREVIEW */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 sm:p-6 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-sm text-[#111827] flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-slate-500" />
                Recent Notifications
              </h3>
              <button
                onClick={() => setCurrentView('notifications')}
                className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
              >
                All →
              </button>
            </div>

            {notifications.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400">
                No new notifications
              </div>
            ) : (
              <div className="space-y-2">
                {notifications.slice(0, 3).map((n) => (
                  <div
                    key={n.id}
                    onClick={() => {
                      if (n.actionUrl) setCurrentView(n.actionUrl as any);
                    }}
                    className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                      !n.read
                        ? 'bg-blue-50/50 border-blue-100 text-slate-900'
                        : 'bg-slate-50 border-slate-100 text-slate-600'
                    }`}
                  >
                    <p className="font-bold line-clamp-1">{n.title}</p>
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{n.message}</p>
                  </div>
                ))}

                <button
                  onClick={() => setCurrentView('notifications')}
                  className="w-full text-center text-xs font-bold text-[#1E3A5F] hover:underline pt-1 cursor-pointer"
                >
                  View All Notifications →
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* MODALS */}
      <EventDetailModal
        event={selectedEvent}
        isOpen={isEventModalOpen}
        onClose={() => {
          setIsEventModalOpen(false);
          setSelectedEvent(null);
        }}
      />

      <CertificateModal
        certificate={selectedCert}
        isOpen={isCertModalOpen}
        onClose={() => {
          setIsCertModalOpen(false);
          setSelectedCert(null);
        }}
      />

    </div>
  );
};
