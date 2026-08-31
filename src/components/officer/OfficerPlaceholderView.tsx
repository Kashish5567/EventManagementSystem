import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  ClipboardList,
  QrCode,
  Award,
  FileSpreadsheet,
  Bell,
  Clock,
  Sparkles,
  ArrowLeft,
  Shield,
  HeartHandshake,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Users,
} from 'lucide-react';

interface OfficerPlaceholderViewProps {
  moduleType: 'events' | 'registrations' | 'attendance' | 'certificates' | 'reports' | 'notifications';
}

export const OfficerPlaceholderView: React.FC<OfficerPlaceholderViewProps> = ({ moduleType }) => {
  const {
    currentRole,
    currentUser,
    setCurrentView,
    events,
    registrations,
    notifications,
  } = useApp();

  const isNcc = currentRole === 'NCC_OFFICER';
  const orgCode = isNcc ? 'NCC' : 'NSS';
  const orgName = isNcc ? 'National Cadet Corps' : 'National Service Scheme';

  // Filter events & registrations strictly for this officer's organization
  const orgEvents = events.filter((e) => e.organization === orgCode);
  const orgEventIds = new Set(orgEvents.map((e) => e.id));
  const orgRegistrations = registrations.filter((r) => orgEventIds.has(r.eventId));

  const getModuleConfig = () => {
    switch (moduleType) {
      case 'events':
        return {
          title: isNcc ? 'NCC Camps & Drill Management' : 'NSS Community Drives Management',
          description: isNcc
            ? 'Create, edit, publish, and schedule battalion drills, weapon training sessions, and annual training camps.'
            : 'Create, edit, and organize community service drives, health camps, and 7-day special village initiatives.',
          icon: Calendar,
          phaseText: 'Phase 4: Officer Event Authoring & Publishing Engine',
          accentColor: isNcc ? 'amber' : 'emerald',
        };
      case 'registrations':
        return {
          title: isNcc ? 'Cadet Enrolment & Event Registrations' : 'Volunteer Event Registrations & Approvals',
          description: isNcc
            ? 'Verify cadet eligibility, approve camp allotments, and manage waitlists for specialized army camps.'
            : 'Approve volunteer registrations, allocate batch teams, and manage community drive roster limits.',
          icon: ClipboardList,
          phaseText: 'Phase 4: Registration Approval & Waitlist Management',
          accentColor: isNcc ? 'indigo' : 'blue',
        };
      case 'attendance':
        return {
          title: isNcc ? 'Parade QR Scanner & Attendance Terminal' : 'Camp Attendance & Volunteer Hours Engine',
          description: isNcc
            ? 'Generate dynamic parade QR codes, scan cadet identity cards, and mark drill attendance live on the field.'
            : 'Log volunteer service hours via camp QR scanner, verify manual timesheets, and track 120-hr milestones.',
          icon: QrCode,
          phaseText: 'Phase 5: Live Field QR Scanner & Real-Time Attendance',
          accentColor: isNcc ? 'amber' : 'emerald',
        };
      case 'certificates':
        return {
          title: isNcc ? 'NCC B & C Certificate Issuance Hub' : 'Digital NSS Service Certificate Generator',
          description: isNcc
            ? "Issue cryptographically signed NCC 'B' & 'C' exam certificates with verifiable public QR stamps."
            : 'Auto-calculate volunteer hour completion and grant verified digital NSS completion certificates.',
          icon: Award,
          phaseText: 'Phase 5: Cryptographic Digital Certificate Authority & Verification',
          accentColor: isNcc ? 'amber' : 'purple',
        };
      case 'reports':
        return {
          title: isNcc ? 'Battalion Monthly Returns & Analytics' : 'NSS Annual Returns & University Reports',
          description: isNcc
            ? 'Export standardized NCC Directorate compliance reports, parade attendance statistics, and cadet rosters.'
            : 'Export university audit returns, community impact summaries, and volunteer service hour ledgers in PDF/CSV.',
          icon: FileSpreadsheet,
          phaseText: 'Phase 6: Multi-Dimensional Analytics & Directorate Reporting',
          accentColor: isNcc ? 'blue' : 'emerald',
        };
      case 'notifications':
        return {
          title: 'Officer Broadcast & Notifications Center',
          description: 'Send circulars, parade timing alerts, and urgent announcements directly to enrolled cadets & volunteers.',
          icon: Bell,
          phaseText: 'Phase 6: Multi-Channel Alert & Broadcast Messaging',
          accentColor: 'rose',
        };
    }
  };

  const config = getModuleConfig();
  const Icon = config.icon;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Module Overview Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold shrink-0 ${
                isNcc ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
                  {config.title}
                </h1>
                <span
                  className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider ${
                    isNcc ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'
                  }`}
                >
                  {orgCode}
                </span>
              </div>
              <p className="text-xs text-slate-500 max-w-2xl mt-0.5 leading-relaxed">
                {config.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCurrentView(isNcc ? 'ncc-dashboard' : 'nss-dashboard')}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 self-start cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Dashboard</span>
          </button>
        </div>

        {/* Phase Announcement Banner */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-blue-100 text-[#1E3A5F] flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="space-y-0.5 flex-1 min-w-0">
            <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
              <span>Roadmap Milestone:</span>
              <span className="text-[#1E3A5F]">{config.phaseText}</span>
            </div>
            <p className="text-[11px] text-slate-500">
              This module is scheduled for implementation in the next release phase. Your role permissions and organization isolation are fully established.
            </p>
          </div>
        </div>
      </div>

      {/* Relevant Dataset Preview (Demonstrates strict organization isolation) */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-sm font-extrabold text-slate-900">
              Current {orgName} Database Records
            </h2>
            <p className="text-xs text-slate-500">
              Strictly filtered to {orgCode} organization records
            </p>
          </div>
          <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-700">
            {orgEvents.length} Active Events • {orgRegistrations.length} Registrations
          </span>
        </div>

        {/* Events Table Preview */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Event Code &amp; Title</th>
                <th className="py-3 px-4">Date &amp; Time</th>
                <th className="py-3 px-4">Venue</th>
                <th className="py-3 px-4">Capacity</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orgEvents.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-extrabold text-slate-900">{e.title}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{e.id} • {e.category}</div>
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    <div>{e.date}</div>
                    <div className="text-[10px] text-slate-400">{e.time}</div>
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    <div className="truncate max-w-xs">{e.venue}</div>
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-slate-700">
                    {e.registeredCount} / {e.capacity}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md font-extrabold text-[10px]">
                      {e.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
