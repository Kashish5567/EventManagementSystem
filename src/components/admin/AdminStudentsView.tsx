import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Search,
  Filter,
  Download,
  Award,
  Clock,
  ShieldCheck,
  CheckCircle2,
  FileSpreadsheet,
} from 'lucide-react';
import { StudentUser } from '../../types';

export const AdminStudentsView: React.FC = () => {
  const { students, addToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [wingFilter, setWingFilter] = useState('ALL');

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.enrollmentNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept = deptFilter === 'ALL' || s.branch.includes(deptFilter);
    const matchesWing =
      wingFilter === 'ALL' ||
      (wingFilter === 'NCC' && s.unit?.includes('NCC')) ||
      (wingFilter === 'NSS' && s.unit?.includes('NSS'));

    return matchesSearch && matchesDept && matchesWing;
  });

  const handleExportRoster = () => {
    addToast(
      'success',
      'Student Master Roster Exported',
      `Exported 856 student service transcripts in Excel/CSV format.`
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Student Registry &amp; Transcripts
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Institutional directory of 856 enrolled NCC cadets and NSS community volunteers.
          </p>
        </div>

        <button
          onClick={handleExportRoster}
          className="self-start sm:self-auto px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Export Master Student Roster CSV</span>
        </button>
      </div>

      {/* Filter Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, enrollment no, email..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
            />
          </div>

          <div>
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
            >
              <option value="ALL">All Academic Departments</option>
              <option value="Computer Science">Computer Science &amp; Engg</option>
              <option value="Electronics">Electronics &amp; Comm</option>
              <option value="Mechanical">Mechanical Engineering</option>
              <option value="Information Tech">Information Technology</option>
            </select>
          </div>

          <div>
            <select
              value={wingFilter}
              onChange={(e) => setWingFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
            >
              <option value="ALL">All Wings (NCC &amp; NSS)</option>
              <option value="NCC">NCC Cadets Only</option>
              <option value="NSS">NSS Volunteers Only</option>
            </select>
          </div>

        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-700">
            Showing {filteredStudents.length} Active Records
          </span>
          <span className="text-xs text-slate-500 font-mono">
            Institutional Quota: 856 Registered
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 text-[10px]">
              <tr>
                <th className="py-3 px-6">Student Name</th>
                <th className="py-3 px-4">Enrollment ID</th>
                <th className="py-3 px-4">Department &amp; Year</th>
                <th className="py-3 px-4">Wing Affiliation</th>
                <th className="py-3 px-4">Service Hours</th>
                <th className="py-3 px-4">Attendance Rate</th>
                <th className="py-3 px-6 text-right">Certificates</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-6">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={s.avatar}
                        alt={s.name}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <div className="font-bold text-slate-900">{s.name}</div>
                        <div className="text-[11px] text-slate-500">{s.email}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-mono font-bold text-slate-700">
                    {s.enrollmentNo}
                  </td>

                  <td className="py-3.5 px-4 text-slate-600">
                    <div>{s.branch}</div>
                    <div className="text-[11px] text-slate-400">{s.year}</div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-[#1E3A5F] border border-blue-200">
                      {s.unit}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 font-black text-amber-700">
                    {s.volunteerHours} hrs
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="font-bold text-emerald-700">{s.attendanceRate}%</span>
                  </td>

                  <td className="py-3.5 px-6 text-right">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-purple-50 text-purple-800 font-bold text-[11px] border border-purple-200">
                      <Award className="w-3 h-3 text-purple-600" />
                      {s.certificatesCount} Issued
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
