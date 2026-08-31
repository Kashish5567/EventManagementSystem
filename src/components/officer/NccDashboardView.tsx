import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Shield,
  Award,
  Users,
  Calendar,
  ClipboardList,
  QrCode,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  AlertCircle,
  FileSpreadsheet,
  UserCheck,
  ChevronRight,
  MapPin,
  ExternalLink,
  Search,
  Filter,
} from 'lucide-react';

export const NccDashboardView: React.FC = () => {
  const {
    currentUser,
    setCurrentView,
    events,
    registrations,
    navigateToEventDetail,
    addToast,
  } = useApp();

  // Strict Organization Isolation: Only NCC Events & Registrations
  const nccEvents = events.filter((e) => e.organization === 'NCC');
  const nccEventIds = new Set(nccEvents.map((e) => e.id));
  const nccRegistrations = registrations.filter((r) => nccEventIds.has(r.eventId));

  const totalCadetsEnrolled = 148;
  const activeEventsCount = nccEvents.filter((e) => e.status === 'PUBLISHED' || e.status === 'ONGOING').length;
  const pendingRegistrationsCount = nccRegistrations.filter((r) => r.status === 'CONFIRMED' || r.status === 'REGISTERED').length;
  const certificatesIssued = 112;

  const handleQuickAction = (viewName: any, actionName: string) => {
    setCurrentView(viewName);
    addToast('info', 'Module Navigation', `Navigating to ${actionName}.`);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Officer Command Banner */}
      <div className="bg-gradient-to-r from-[#1E3A5F] via-[#152a45] to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-full opacity-10 pointer-events-none bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-400 via-white to-transparent" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-black tracking-wider uppercase">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>National Cadet Corps • 1st Battalion Wing</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight">
              Officer Command Center
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl leading-relaxed">
              Welcome, <strong className="text-white font-bold">{currentUser.name}</strong>. Manage battalion drills, verify cadet enrolments, scan parade attendance, and oversee NCC 'B' &amp; 'C' certification.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleQuickAction('ncc-events', 'NCC Camps & Events')}
              className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Manage Events</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickAction('ncc-attendance', 'Drill QR Attendance')}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs rounded-xl transition-all flex items-center gap-2 cursor-pointer backdrop-blur-xs"
            >
              <QrCode className="w-4 h-4 text-amber-300" />
              <span>Drill QR Attendance</span>
            </button>
          </div>
        </div>

        {/* Quick Officer Identity Strip */}
        <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Officer Designation</span>
            <span className="font-bold text-white">{currentUser.officerProfile?.designation || 'Associate NCC Officer (ANO)'}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Employee ID</span>
            <span className="font-bold text-amber-300 font-mono">{currentUser.officerProfile?.employee_id || 'NCC-EMP-001'}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Unit / Battalion</span>
            <span className="font-bold text-white">1 MAH BN NCC, Senior Div</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Security Clearance</span>
            <span className="font-bold text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Level 3 ANO Certified</span>
            </span>
          </div>
        </div>
      </div>

      {/* Key Metrics Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Total Cadets */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Enrolled Cadets</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1E3A5F] flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{totalCadetsEnrolled}</div>
            <div className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1 mt-0.5">
              <span>94 Senior Div • 54 Senior Wing</span>
            </div>
          </div>
        </div>

        {/* Stat 2: Active NCC Events */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active NCC Camps</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{nccEvents.length}</div>
            <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1 mt-0.5">
              <span>{activeEventsCount} upcoming / published</span>
            </div>
          </div>
        </div>

        {/* Stat 3: Event Registrations */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cadet Registrations</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
              <ClipboardList className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{nccRegistrations.length || 42}</div>
            <div className="text-[11px] font-semibold text-blue-700 flex items-center gap-1 mt-0.5">
              <span>{pendingRegistrationsCount || 18} verified attendees</span>
            </div>
          </div>
        </div>

        {/* Stat 4: Certificates Issued */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">B &amp; C Certificates</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{certificatesIssued}</div>
            <div className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1 mt-0.5">
              <span>64 'B' Cert • 48 'C' Cert</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Hub */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-base font-extrabold text-slate-900">
              Quick Officer Operations
            </h2>
            <p className="text-xs text-slate-500">
              Direct access to battalion workflows and records
            </p>
          </div>
          <span className="text-[11px] font-bold text-[#1E3A5F]">NCC Division 1</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => handleQuickAction('ncc-events', 'NCC Events Management')}
            className="p-4 rounded-2xl border border-slate-200 hover:border-[#1E3A5F] hover:bg-slate-50 transition-all text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1E3A5F] flex items-center justify-center font-bold mb-2 group-hover:scale-105 transition-transform">
              <Calendar className="w-4 h-4" />
            </div>
            <div className="font-extrabold text-xs text-slate-900">Camps &amp; Drills</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Manage battalion events</div>
          </button>

          <button
            type="button"
            onClick={() => handleQuickAction('ncc-registrations', 'Cadet Registrations')}
            className="p-4 rounded-2xl border border-slate-200 hover:border-[#1E3A5F] hover:bg-slate-50 transition-all text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold mb-2 group-hover:scale-105 transition-transform">
              <ClipboardList className="w-4 h-4" />
            </div>
            <div className="font-extrabold text-xs text-slate-900">Cadet Enrolment</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Review registrations</div>
          </button>

          <button
            type="button"
            onClick={() => handleQuickAction('ncc-attendance', 'Drill Attendance')}
            className="p-4 rounded-2xl border border-slate-200 hover:border-[#1E3A5F] hover:bg-slate-50 transition-all text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold mb-2 group-hover:scale-105 transition-transform">
              <QrCode className="w-4 h-4" />
            </div>
            <div className="font-extrabold text-xs text-slate-900">QR Attendance</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Live parade scanner</div>
          </button>

          <button
            type="button"
            onClick={() => handleQuickAction('ncc-certificates', 'NCC Certificates')}
            className="p-4 rounded-2xl border border-slate-200 hover:border-[#1E3A5F] hover:bg-slate-50 transition-all text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold mb-2 group-hover:scale-105 transition-transform">
              <Award className="w-4 h-4" />
            </div>
            <div className="font-extrabold text-xs text-slate-900">Issue Certificates</div>
            <div className="text-[10px] text-slate-500 mt-0.5">B &amp; C grade issuance</div>
          </button>
        </div>
      </div>

      {/* Two Column Layout: Active NCC Camps & Recent Cadet Registrations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Active NCC Activities */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-extrabold text-slate-900">
                Active NCC Camps &amp; Drills
              </h3>
              <p className="text-xs text-slate-500">
                Official battalion scheduled activities
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCurrentView('ncc-events')}
              className="text-xs font-bold text-[#1E3A5F] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>View All Events</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {nccEvents.map((event) => (
              <div
                key={event.id}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-extrabold uppercase tracking-wide">
                      {event.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {event.date} • {event.time}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-[#1E3A5F] transition-colors truncate">
                    {event.title}
                  </h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                    <span>{event.venue}</span>
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <div className="text-xs font-black text-slate-900">
                      {event.registeredCount} / {event.capacity}
                    </div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase">Enrolled</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleQuickAction('ncc-events', `Event: ${event.title}`)}
                    className="p-2 rounded-xl bg-slate-100 group-hover:bg-[#1E3A5F] group-hover:text-white text-slate-600 transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Battalion Notice & Cadet Summary */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                <Shield className="w-4 h-4" />
              </div>
              <h3 className="font-display text-sm font-extrabold text-slate-900">
                Battalion Standing Orders
              </h3>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs text-slate-600">
              <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Uniform Inspection Mandatory</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                All SD/SW Cadets must report in full Khaki Drill Order for Saturday Parade by 06:30 hrs.
              </p>
            </div>

            <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-2 text-xs text-amber-900">
              <div className="font-bold text-amber-950 flex items-center gap-1.5 text-xs">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Annual Training Camp (ATC-2026)</span>
              </div>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                Registration shortlist is being finalized. 48 cadets currently shortlisted.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCurrentView('ncc-reports')}
              className="w-full py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors cursor-pointer text-center"
            >
              Export Battalion Monthly Return &rarr;
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
