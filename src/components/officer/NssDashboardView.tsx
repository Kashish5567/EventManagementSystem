import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  HeartHandshake,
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
  MapPin,
  ChevronRight,
  Target,
  TrendingUp,
} from 'lucide-react';

export const NssDashboardView: React.FC = () => {
  const {
    currentUser,
    setCurrentView,
    events,
    registrations,
    addToast,
  } = useApp();

  // Strict Organization Isolation: Only NSS Events & Registrations
  const nssEvents = events.filter((e) => e.organization === 'NSS');
  const nssEventIds = new Set(nssEvents.map((e) => e.id));
  const nssRegistrations = registrations.filter((r) => nssEventIds.has(r.eventId));

  const totalVolunteersEnrolled = 214;
  const activeEventsCount = nssEvents.filter((e) => e.status === 'PUBLISHED' || e.status === 'ONGOING').length;
  const totalServiceHoursLogged = 4860;
  const certificatesIssued = 142;

  const handleQuickAction = (viewName: any, actionName: string) => {
    setCurrentView(viewName);
    addToast('info', 'Module Navigation', `Navigating to ${actionName}.`);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Officer Command Banner */}
      <div className="bg-gradient-to-r from-[#1E3A5F] via-[#1b4332] to-[#081c15] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-full opacity-10 pointer-events-none bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-400 via-white to-transparent" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-400/40 text-emerald-300 text-xs font-black tracking-wider uppercase">
              <HeartHandshake className="w-3.5 h-3.5 text-emerald-400" />
              <span>National Service Scheme • "NOT ME BUT YOU"</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight">
              NSS Programme Command Center
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl leading-relaxed">
              Welcome, <strong className="text-white font-bold">{currentUser.name}</strong>. Coordinate social community service projects, oversee 120-hour volunteer quotas, track special 7-day rural camps, and grant verified NSS certificates.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleQuickAction('nss-events', 'NSS Community Drives')}
              className="px-4 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Manage Drives</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickAction('nss-attendance', 'Camp QR Attendance')}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs rounded-xl transition-all flex items-center gap-2 cursor-pointer backdrop-blur-xs"
            >
              <QrCode className="w-4 h-4 text-emerald-300" />
              <span>Camp QR Scanner</span>
            </button>
          </div>
        </div>

        {/* Quick Officer Identity Strip */}
        <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Officer Designation</span>
            <span className="font-bold text-white">{currentUser.officerProfile?.designation || 'NSS Programme Officer (PO)'}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Employee ID</span>
            <span className="font-bold text-emerald-300 font-mono">{currentUser.officerProfile?.employee_id || 'NSS-EMP-002'}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Unit Allocation</span>
            <span className="font-bold text-white">NSS Unit-01 College Cell</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">University Affiliation</span>
            <span className="font-bold text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Active Cell • State Approved</span>
            </span>
          </div>
        </div>
      </div>

      {/* Key Metrics Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Total Volunteers */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">NSS Volunteers</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{totalVolunteersEnrolled}</div>
            <div className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1 mt-0.5">
              <span>Unit 1 Capacity: 250 Volunteers</span>
            </div>
          </div>
        </div>

        {/* Stat 2: Active NSS Events */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Community Drives</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1E3A5F] flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{nssEvents.length}</div>
            <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1 mt-0.5">
              <span>{activeEventsCount} upcoming community camps</span>
            </div>
          </div>
        </div>

        {/* Stat 3: Service Hours */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Service Hours Logged</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{totalServiceHoursLogged.toLocaleString()} hrs</div>
            <div className="text-[11px] font-semibold text-blue-700 flex items-center gap-1 mt-0.5">
              <span>Target: 120 hrs / volunteer</span>
            </div>
          </div>
        </div>

        {/* Stat 4: Certificates Issued */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Certificates Issued</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{certificatesIssued}</div>
            <div className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1 mt-0.5">
              <span>100% University Accredited</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Hub */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-base font-extrabold text-slate-900">
              Programme Officer Operations
            </h2>
            <p className="text-xs text-slate-500">
              Community initiatives, volunteer approvals, and service hours log
            </p>
          </div>
          <span className="text-[11px] font-bold text-emerald-800">NSS Unit-01</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => handleQuickAction('nss-events', 'NSS Drives')}
            className="p-4 rounded-2xl border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/40 transition-all text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold mb-2 group-hover:scale-105 transition-transform">
              <Calendar className="w-4 h-4" />
            </div>
            <div className="font-extrabold text-xs text-slate-900">Community Drives</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Manage social camps</div>
          </button>

          <button
            type="button"
            onClick={() => handleQuickAction('nss-registrations', 'Volunteer Registrations')}
            className="p-4 rounded-2xl border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/40 transition-all text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1E3A5F] flex items-center justify-center font-bold mb-2 group-hover:scale-105 transition-transform">
              <ClipboardList className="w-4 h-4" />
            </div>
            <div className="font-extrabold text-xs text-slate-900">Volunteer Enrolment</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Approve registrations</div>
          </button>

          <button
            type="button"
            onClick={() => handleQuickAction('nss-attendance', 'Camp Attendance & QR')}
            className="p-4 rounded-2xl border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/40 transition-all text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold mb-2 group-hover:scale-105 transition-transform">
              <QrCode className="w-4 h-4" />
            </div>
            <div className="font-extrabold text-xs text-slate-900">Log Hours &amp; QR</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Scan volunteer presence</div>
          </button>

          <button
            type="button"
            onClick={() => handleQuickAction('nss-certificates', 'NSS Certificates')}
            className="p-4 rounded-2xl border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/40 transition-all text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold mb-2 group-hover:scale-105 transition-transform">
              <Award className="w-4 h-4" />
            </div>
            <div className="font-extrabold text-xs text-slate-900">Grant Certificates</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Issue 120-hr awards</div>
          </button>
        </div>
      </div>

      {/* Two Column Layout: Active NSS Drives & Unit Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Active NSS Drives */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-extrabold text-slate-900">
                Active NSS Community Drives &amp; Camps
              </h3>
              <p className="text-xs text-slate-500">
                College social initiative events
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCurrentView('nss-events')}
              className="text-xs font-bold text-[#1E3A5F] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>View All Drives</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {nssEvents.map((event) => (
              <div
                key={event.id}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 text-[10px] font-extrabold uppercase tracking-wide">
                      {event.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {event.date} • {event.time}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-800 transition-colors truncate">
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
                    <div className="text-[10px] text-slate-400 font-bold uppercase">Volunteers</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleQuickAction('nss-events', `Event: ${event.title}`)}
                    className="p-2 rounded-xl bg-slate-100 group-hover:bg-[#1E3A5F] group-hover:text-white text-slate-600 transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Volunteer Hours Tracker & Unit Status */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                <Target className="w-4 h-4" />
              </div>
              <h3 className="font-display text-sm font-extrabold text-slate-900">
                Annual Service Target
              </h3>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs">
              <div className="flex justify-between text-slate-700 font-bold">
                <span>Unit Goal Progress</span>
                <span>65% Target Met</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                <div className="bg-emerald-600 h-2.5 rounded-full w-[65%]" />
              </div>
              <p className="text-[11px] text-slate-500">
                4,860 of 7,500 total required unit hours completed across all 2-year volunteer batches.
              </p>
            </div>

            <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2 text-xs text-emerald-950">
              <div className="font-bold flex items-center gap-1.5 text-xs">
                <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Special 7-Day Rural Camp</span>
              </div>
              <p className="text-[11px] text-emerald-800 leading-relaxed">
                Scheduled for Gram Panchayat Nimgaon. Village sanitation, solar light survey, and eye clinic preparations ongoing.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCurrentView('nss-reports')}
              className="w-full py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors cursor-pointer text-center"
            >
              Generate NSS University Return &rarr;
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
