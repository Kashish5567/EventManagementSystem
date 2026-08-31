import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Calendar,
  Clock,
  Award,
  TrendingUp,
  FileSpreadsheet,
  ShieldCheck,
  Plus,
  ArrowRight,
  Sparkles,
  BarChart3,
  PieChart,
  Activity,
} from 'lucide-react';
import { CreateEditEventModal } from '../modals/CreateEditEventModal';

export const AdminDashboardView: React.FC = () => {
  const {
    students,
    events,
    registrations,
    certificates,
    auditLogs,
    setCurrentView,
  } = useApp();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const totalStudents = 856;
  const nccCadets = 340;
  const nssVolunteers = 516;
  const totalEvents = events.length || 24;
  const totalHoursLogged = 12480;
  const totalCertificates = 1180;

  // Department registration distribution
  const deptData = [
    { name: 'Computer Science', count: 320, pct: 37, color: '#1E3A5F' },
    { name: 'Electronics & Comm.', count: 210, pct: 25, color: '#2E7D32' },
    { name: 'Information Tech.', count: 145, pct: 17, color: '#0284c7' },
    { name: 'Mechanical Engg.', count: 110, pct: 13, color: '#d97706' },
    { name: 'Civil Engineering', count: 71, pct: 8, color: '#7c3aed' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* 1. EXECUTIVE ADMIN HEADER */}
      <div className="bg-gradient-to-r from-slate-900 via-[#1E3A5F] to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-blue-200 text-xs font-bold border border-white/15">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>CampusSeva Institutional Administration Terminal</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Executive Activity &amp; Accreditation Dashboard
            </h1>

            <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
              Institutional oversight across all 856 enrolled cadets and volunteers, NAAC/NIRF activity reports, and university certificate issuance logs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-white text-[#1E3A5F] hover:bg-blue-50 text-xs font-bold shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Activity</span>
            </button>

            <button
              onClick={() => setCurrentView('reports')}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>NAAC Accreditation Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. CORE INSTITUTIONAL METRICS */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
        
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Total Students
          </span>
          <span className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 block">
            {totalStudents}
          </span>
          <span className="text-[11px] text-slate-500">Enrolled across college</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-blue-800 uppercase tracking-wider block">
            NCC Cadets
          </span>
          <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E3A5F] mt-1 block">
            {nccCadets}
          </span>
          <span className="text-[11px] text-slate-500">Air &amp; Army wings</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
            NSS Volunteers
          </span>
          <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#2E7D32] mt-1 block">
            {nssVolunteers}
          </span>
          <span className="text-[11px] text-slate-500">Unit 01 &amp; Unit 02</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Total Activities
          </span>
          <span className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 block">
            {totalEvents}
          </span>
          <span className="text-[11px] text-slate-500">Scheduled drives</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider block">
            Volunteer Hours
          </span>
          <span className="font-display text-2xl sm:text-3xl font-extrabold text-amber-700 mt-1 block">
            12.4k
          </span>
          <span className="text-[11px] text-emerald-600 font-semibold">+18% this term</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider block">
            e-Certificates
          </span>
          <span className="font-display text-2xl sm:text-3xl font-extrabold text-purple-900 mt-1 block">
            {totalCertificates}
          </span>
          <span className="text-[11px] text-purple-700 font-semibold">100% Verifiable</span>
        </div>

      </div>

      {/* 3. VISUAL ANALYTICS: DEPARTMENTAL DISTRIBUTION & WING COMPARISON */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Department Participation Breakdown */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Participation by Academic Department
              </h3>
              <p className="text-xs text-slate-500">
                Student enrollment breakdown across university engineering streams.
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">
              <Activity className="w-3.5 h-3.5 text-emerald-600" />
              <span>Live Campus Sync</span>
            </div>
          </div>

          <div className="space-y-3.5 pt-2">
            {deptData.map((d) => (
              <div key={d.name} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>{d.name}</span>
                  <span>
                    <strong className="text-slate-900">{d.count} students</strong> ({d.pct}%)
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${d.pct}%`, backgroundColor: d.color }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Wing Enrollment Ratio & Accreditation Readiness */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Wing Composition &amp; Quota
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              NSS (60.3%) vs NCC (39.7%)
            </p>

            {/* Visual Ring Representation */}
            <div className="my-6 flex items-center justify-center">
              <div className="relative w-40 h-40 rounded-full border-8 border-[#2E7D32] flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-8 border-[#1E3A5F] border-t-transparent border-r-transparent rotate-45"></div>
                <div className="text-center">
                  <span className="font-display text-2xl font-extrabold text-slate-900">856</span>
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Total Cadets</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 bg-emerald-50 rounded-xl border border-emerald-100 text-emerald-950 font-semibold">
                <span>NSS Community Service</span>
                <span className="font-extrabold">{nssVolunteers} Volunteers</span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-blue-50 rounded-xl border border-blue-100 text-blue-950 font-semibold">
                <span>NCC Cadet Drills</span>
                <span className="font-extrabold">{nccCadets} Cadets</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setCurrentView('reports')}
            className="w-full py-2.5 text-xs font-bold text-[#1E3A5F] bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer text-center"
          >
            Generate NAAC Criterion 3.6 PDF
          </button>
        </div>

      </div>

      {/* 4. REAL-TIME AUDIT LOG PREVIEW */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              System Audit &amp; Activity Log
            </h3>
            <p className="text-xs text-slate-500">
              Real-time security and administration trail for actions performed across the institution.
            </p>
          </div>

          <button
            onClick={() => setCurrentView('audit-logs')}
            className="text-xs font-bold text-[#1E3A5F] hover:underline cursor-pointer"
          >
            View Full Audit Trail ({auditLogs.length})
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 text-[10px]">
              <tr>
                <th className="py-3 px-6">Timestamp</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Actor</th>
                <th className="py-3 px-4">Target Resource</th>
                <th className="py-3 px-6 text-right">Security Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditLogs.slice(0, 5).map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-6 font-mono text-slate-500">{log.timestamp}</td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">{log.action}</td>
                  <td className="py-3.5 px-4 text-slate-700">
                    {log.userName} ({log.role})
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 truncate max-w-xs">
                    {log.target}
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        log.severity === 'HIGH'
                          ? 'bg-rose-100 text-rose-800'
                          : log.severity === 'MEDIUM'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {log.severity}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <CreateEditEventModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />

    </div>
  );
};
