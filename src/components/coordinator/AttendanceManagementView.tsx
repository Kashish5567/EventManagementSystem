import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  QrCode,
  Users,
  Search,
  CheckCircle2,
  XCircle,
  Download,
  Calendar,
  Clock,
  Filter,
  Plus,
  FileSpreadsheet,
} from 'lucide-react';
import { GenerateQrModal } from '../modals/GenerateQrModal';
import { ActivityEvent } from '../../types';

export const AttendanceManagementView: React.FC = () => {
  const {
    events,
    attendanceRecords,
    currentUser,
    currentRole,
    markAttendanceManual,
    addToast,
  } = useApp();

  const isNcc = currentRole === 'NCC_COORDINATOR';
  const orgFilter = isNcc ? 'NCC' : currentRole === 'NSS_COORDINATOR' ? 'NSS' : 'ALL';

  const relevantEvents = events.filter((e) =>
    orgFilter === 'ALL' ? true : e.organization === orgFilter
  );

  const [selectedEventId, setSelectedEventId] = useState<string>(
    relevantEvents[0]?.id || 'evt-nss-001'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);

  const currentEvent = events.find((e) => e.id === selectedEventId) || relevantEvents[0];

  // Roster simulation for selected event
  const initialRoster = [
    {
      studentId: 'usr-student-001',
      name: 'Kashish Goyal',
      enrollmentNo: 'ITM2023CS0412',
      branch: 'Computer Science & Engineering',
      year: '3rd Year',
      status: 'Present',
      checkInTime: '09:12 AM',
      method: 'QR Scan',
      hours: currentEvent?.volunteerHours || 4,
    },
    {
      studentId: 'usr-student-002',
      name: 'Rohan Sharma',
      enrollmentNo: 'ITM2023EC0118',
      branch: 'Electronics & Communication',
      year: '3rd Year',
      status: 'Present',
      checkInTime: '09:18 AM',
      method: 'QR Scan',
      hours: currentEvent?.volunteerHours || 4,
    },
    {
      studentId: 'usr-student-003',
      name: 'Pooja Verma',
      enrollmentNo: 'ITM2023ME0204',
      branch: 'Mechanical Engineering',
      year: '2nd Year',
      status: 'Absent',
      checkInTime: '—',
      method: '—',
      hours: 0,
    },
    {
      studentId: 'usr-student-004',
      name: 'Aditya Mehta',
      enrollmentNo: 'ITM2024CS0091',
      branch: 'Computer Science & Engineering',
      year: '2nd Year',
      status: 'Present',
      checkInTime: '09:25 AM',
      method: 'Manual Roster',
      hours: currentEvent?.volunteerHours || 4,
    },
    {
      studentId: 'usr-student-005',
      name: 'Sneha Patel',
      enrollmentNo: 'ITM2023IT0045',
      branch: 'Information Technology',
      year: '3rd Year',
      status: 'Present',
      checkInTime: '09:28 AM',
      method: 'QR Scan',
      hours: currentEvent?.volunteerHours || 4,
    },
  ];

  const [roster, setRoster] = useState(initialRoster);

  const toggleStudentStatus = (studentId: string) => {
    setRoster((prev) =>
      prev.map((s) => {
        if (s.studentId === studentId) {
          const newStatus = s.status === 'Present' ? 'Absent' : 'Present';
          return {
            ...s,
            status: newStatus,
            checkInTime: newStatus === 'Present' ? '09:30 AM' : '—',
            method: newStatus === 'Present' ? 'Manual Override' : '—',
            hours: newStatus === 'Present' ? (currentEvent?.volunteerHours || 4) : 0,
          };
        }
        return s;
      })
    );

    addToast('success', 'Roster Updated', 'Student attendance status updated successfully.');
  };

  const handleExportCSV = () => {
    addToast(
      'success',
      'Attendance Export Complete',
      `Exported attendance sheet for "${currentEvent?.title}" (${roster.length} records).`
    );
  };

  const filteredRoster = roster.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.enrollmentNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.branch.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const presentCount = roster.filter((s) => s.status === 'Present').length;
  const totalCount = roster.length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Attendance Hub &amp; Live QR
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time optical check-in station, student rosters, and manual attendance overrides.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl shadow-2xs transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export Roster CSV</span>
          </button>

          <button
            onClick={() => setIsQrModalOpen(true)}
            className="px-4 py-2.5 bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-2"
          >
            <QrCode className="w-4 h-4 text-amber-400" />
            <span>Broadcast Live Attendance QR</span>
          </button>
        </div>
      </div>

      {/* 1. SELECT ACTIVE EVENT BANNER */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">
            Active Event Workspace:
          </label>
          <select
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="w-full max-w-lg text-sm font-bold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
          >
            {relevantEvents.map((evt) => (
              <option key={evt.id} value={evt.id}>
                [{evt.organization}] {evt.title} ({evt.startDate})
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-4 text-xs font-bold text-slate-700 bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 shrink-0">
          <div>
            <span className="text-slate-400 text-[10px] block">Present:</span>
            <span className="text-emerald-700 font-extrabold text-sm">{presentCount}</span>
          </div>
          <div className="w-px h-6 bg-slate-200"></div>
          <div>
            <span className="text-slate-400 text-[10px] block">Absent:</span>
            <span className="text-rose-700 font-extrabold text-sm">{totalCount - presentCount}</span>
          </div>
          <div className="w-px h-6 bg-slate-200"></div>
          <div>
            <span className="text-slate-400 text-[10px] block">Turnout:</span>
            <span className="text-[#1E3A5F] font-extrabold text-sm">
              {Math.round((presentCount / totalCount) * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* 2. ATTENDANCE ROSTER TABLE WITH LIVE OVERRIDE */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        
        {/* Table Search Header */}
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search enrolled cadet by name, roll no, department..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
            />
          </div>

          <span className="text-xs font-semibold text-slate-500">
            Showing {filteredRoster.length} of {roster.length} registered students
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 text-[10px]">
              <tr>
                <th className="py-3 px-6">Cadet / Student</th>
                <th className="py-3 px-4">Department &amp; Year</th>
                <th className="py-3 px-4">Check-in Time</th>
                <th className="py-3 px-4">Verification Method</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Quick Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRoster.map((cadet) => (
                <tr key={cadet.studentId} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-6">
                    <div className="font-bold text-slate-900">{cadet.name}</div>
                    <div className="text-[11px] text-slate-500 font-mono">{cadet.enrollmentNo}</div>
                  </td>

                  <td className="py-3.5 px-4 text-slate-600">
                    <div>{cadet.branch}</div>
                    <div className="text-[11px] text-slate-400">{cadet.year}</div>
                  </td>

                  <td className="py-3.5 px-4 text-slate-700 font-mono">
                    {cadet.checkInTime}
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                      {cadet.method}
                    </span>
                  </td>

                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        cadet.status === 'Present'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {cadet.status === 'Present' ? (
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <XCircle className="w-3 h-3 text-rose-600" />
                      )}
                      {cadet.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-6 text-right">
                    <button
                      onClick={() => toggleStudentStatus(cadet.studentId)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                        cadet.status === 'Present'
                          ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                          : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
                      }`}
                    >
                      {cadet.status === 'Present' ? 'Mark Absent' : 'Mark Present'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* Live QR Modal */}
      <GenerateQrModal
        event={currentEvent}
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
        presentCount={presentCount}
      />

    </div>
  );
};
