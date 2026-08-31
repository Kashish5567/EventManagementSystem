import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  Users,
  QrCode,
  Award,
  Plus,
  Clock,
  CheckCircle2,
  FileSpreadsheet,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';
import { CreateEditEventModal } from '../modals/CreateEditEventModal';
import { GenerateQrModal } from '../modals/GenerateQrModal';
import { ActivityEvent } from '../../types';

export const CoordinatorDashboardView: React.FC = () => {
  const { currentUser, currentRole, events, registrations, certificates, setCurrentView } = useApp();

  const isNcc = currentRole === 'NCC_COORDINATOR';
  const orgFilter = isNcc ? 'NCC' : 'NSS';

  // Filter events for this coordinator's wing
  const wingEvents = events.filter((e) => e.organization === orgFilter);
  const totalRegistrations = registrations.filter((r) => r.organization === orgFilter).length;
  const totalCertificates = certificates.filter((c) => c.organization === orgFilter).length;

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedQrEvent, setSelectedQrEvent] = useState<ActivityEvent | null>(null);

  // Active or next upcoming event
  const activeEvent = wingEvents.find((e) => e.status === 'Upcoming' || e.status === 'Ongoing') || wingEvents[0];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* 1. OFFICER COMMAND BANNER */}
      <div
        className={`rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden ${
          isNcc
            ? 'bg-gradient-to-r from-[#1E3A5F] to-[#152a45]'
            : 'bg-gradient-to-r from-[#2E7D32] to-[#1b5e20]'
        }`}
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold border border-white/15">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              {isNcc ? 'NCC Air & Army Wing Command' : 'NSS Institutional Advisory Unit'}
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Officer Dashboard: {currentUser.name}
            </h1>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Manage {orgFilter} activities, launch dynamic QR attendance sessions, track volunteer hours, and authorize institutional merit certificates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create New {orgFilter} Activity</span>
            </button>

            {activeEvent && (
              <button
                onClick={() => setSelectedQrEvent(activeEvent)}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black shadow-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                <span>Launch Attendance QR</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. OFFICER KPI METRICS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            {orgFilter} Activities Managed
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-black text-slate-900">{wingEvents.length}</span>
            <span className="text-xs font-bold text-slate-400">Drives</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Scheduled in current session</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Active Enrolled Cadets
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-black text-[#1E3A5F]">
              {totalRegistrations}
            </span>
            <span className="text-xs font-bold text-slate-400">Students</span>
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">
            Confirmed roster registrations
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Certificates Issued
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-black text-amber-700">
              {totalCertificates}
            </span>
            <span className="text-xs font-bold text-slate-400">Verified</span>
          </div>
          <span className="text-[11px] text-amber-600 font-semibold mt-1 block">
            Tamper-evident QR enabled
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Average Turnout
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-black text-emerald-700">88%</span>
            <span className="text-xs font-bold text-slate-400">Rate</span>
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">
            High student participation
          </span>
        </div>

      </div>

      {/* 3. ACTIVE QR ATTENDANCE STATION CARD */}
      {activeEvent && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-xs font-extrabold text-emerald-700 uppercase tracking-wider">
                Live Activity Attendance Hub
              </span>
            </div>

            <h3 className="font-display text-xl font-extrabold text-slate-900">
              {activeEvent.title}
            </h3>

            <p className="text-xs text-slate-600">
              {activeEvent.startDate} • {activeEvent.startTime} • {activeEvent.venue} • {activeEvent.registeredCount} Enrolled
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentView('attendance')}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              Open Full Student Roster
            </button>

            <button
              onClick={() => setSelectedQrEvent(activeEvent)}
              className="px-5 py-2.5 bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-2"
            >
              <QrCode className="w-4 h-4 text-amber-400" />
              <span>Broadcast Live Attendance QR</span>
            </button>
          </div>
        </div>
      )}

      {/* 4. ACTIVITY ROSTER TABLE */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              {orgFilter} Activities Roster
            </h3>
            <p className="text-xs text-slate-500">
              Manage capacity, dates, and view student enrollment lists.
            </p>
          </div>

          <button
            onClick={() => setCurrentView('events')}
            className="text-xs font-bold text-[#1E3A5F] hover:underline cursor-pointer"
          >
            View All in Catalog
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 text-[10px]">
              <tr>
                <th className="py-3 px-6">Event Title</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Enrolled / Cap</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {wingEvents.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-6 font-bold text-slate-900">{evt.title}</td>
                  <td className="py-3.5 px-4 text-slate-600">{evt.startDate}</td>
                  <td className="py-3.5 px-4 text-slate-800 font-semibold">
                    {evt.registeredCount} / {evt.maxCapacity}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        evt.status === 'Upcoming'
                          ? 'bg-blue-100 text-blue-800'
                          : evt.status === 'Ongoing'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {evt.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-6 text-right space-x-2">
                    <button
                      onClick={() => setSelectedQrEvent(evt)}
                      className="px-3 py-1 bg-blue-50 text-[#1E3A5F] hover:bg-blue-100 rounded-lg font-bold text-[11px] cursor-pointer"
                    >
                      QR Session
                    </button>
                    <button
                      onClick={() => setCurrentView('attendance')}
                      className="px-3 py-1 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg font-bold text-[11px] cursor-pointer"
                    >
                      Roster
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <CreateEditEventModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />

      <GenerateQrModal
        event={selectedQrEvent}
        isOpen={!!selectedQrEvent}
        onClose={() => setSelectedQrEvent(null)}
        presentCount={selectedQrEvent?.attendedCount || 42}
      />

    </div>
  );
};
