import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  QrCode,
  CheckCircle2,
  XCircle,
  Clock,
  Calendar,
  AlertCircle,
  ShieldCheck,
  Search,
  Filter,
} from 'lucide-react';
import { ScanQrModal } from '../modals/ScanQrModal';

export const MyAttendanceView: React.FC = () => {
  const { attendanceRecords, registrations, events } = useApp();
  const [isScanOpen, setIsScanOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'Present' | 'Absent'>('ALL');

  const totalRegistered = registrations.length;
  const attendedCount = attendanceRecords.filter((a) => a.status === 'Present').length;
  const attendanceRate = totalRegistered > 0 ? Math.round((attendedCount / totalRegistered) * 100) : 0;
  const totalHours = attendanceRecords
    .filter((a) => a.status === 'Present')
    .reduce((sum, a) => sum + (a.hoursAwarded || 0), 0);

  const activeEvents = events.filter((e) => e.status === 'Upcoming' || e.status === 'Ongoing');

  const filteredRecords = attendanceRecords.filter((rec) => {
    const matchesStatus = statusFilter === 'ALL' || rec.status === statusFilter;
    const matchesSearch =
      rec.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.date.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            My Attendance Record
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time optical check-in history, QR verifications, and credited service hours.
          </p>
        </div>

        <button
          onClick={() => setIsScanOpen(true)}
          className="self-start sm:self-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-2"
        >
          <QrCode className="w-4 h-4" />
          <span>Scan Attendance QR</span>
        </button>
      </div>

      {/* 1. ATTENDANCE METRICS BAR */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Total Enrolled
          </span>
          <span className="font-display text-2xl font-extrabold text-slate-900 mt-1 block">
            {totalRegistered}
          </span>
          <span className="text-[11px] text-slate-500">Activities in record</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Attended Sessions
          </span>
          <span className="font-display text-2xl font-extrabold text-emerald-700 mt-1 block">
            {attendedCount}
          </span>
          <span className="text-[11px] text-emerald-600 font-semibold">Verified on-site</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Attendance Rate
          </span>
          <span className="font-display text-2xl font-extrabold text-[#1E3A5F] mt-1 block">
            {attendanceRate}%
          </span>
          <span className="text-[11px] text-slate-500">Above 75% threshold</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Earned Service Hours
          </span>
          <span className="font-display text-2xl font-extrabold text-amber-700 mt-1 block">
            {totalHours} hrs
          </span>
          <span className="text-[11px] text-slate-500">Academic diploma credit</span>
        </div>

      </div>

      {/* 2. ATTENDANCE HISTORY TABLE WITH SEARCH & FILTER */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        
        {/* Table Header Controls */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
          
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search event name or date..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            {(['ALL', 'Present', 'Absent'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#1E3A5F] text-white shadow-2xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 text-[10px]">
              <tr>
                <th className="py-3 px-4 sm:px-6">Activity & Wing</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Check-in Time</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4">Hours Awarded</th>
                <th className="py-3 px-4 sm:px-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No attendance records found
                  </td>
                </tr>
              ) : (
                filteredRecords.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 sm:px-6">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                            rec.organization === 'NSS'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-blue-50 text-[#1E3A5F] border border-blue-200'
                          }`}
                        >
                          {rec.organization}
                        </span>
                        <span className="font-bold text-slate-900">{rec.eventTitle}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-medium text-slate-600">{rec.date}</td>

                    <td className="py-3.5 px-4 text-slate-600 font-mono">
                      {rec.checkInTime || '—'}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                        <QrCode className="w-3 h-3 text-slate-500" />
                        {rec.method || 'Manual Roster'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-bold text-emerald-700">+{rec.hoursAwarded} hrs</span>
                    </td>

                    <td className="py-3.5 px-4 sm:px-6 text-right">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          rec.status === 'Present'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {rec.status === 'Present' ? (
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <XCircle className="w-3 h-3 text-rose-600" />
                        )}
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* Scan QR Modal */}
      <ScanQrModal
        isOpen={isScanOpen}
        onClose={() => setIsScanOpen(false)}
        activeEvents={activeEvents}
      />

    </div>
  );
};
