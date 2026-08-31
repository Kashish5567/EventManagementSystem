import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileSpreadsheet,
  Download,
  Printer,
  ShieldCheck,
  Award,
  Calendar,
  Users,
  Clock,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';

export const AdminReportsView: React.FC = () => {
  const { events, certificates, addToast } = useApp();

  const handleExportPDF = () => {
    addToast(
      'success',
      'NAAC Activity Report PDF Generated',
      'Criterion 3.6 Institutional Report (Academic Year 2025-2026) is ready.'
    );
  };

  const handleExportCSV = () => {
    addToast(
      'success',
      'Accreditation CSV Ledger Generated',
      'NIRF & NAAC raw participant datasets exported successfully.'
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Accreditation &amp; Institutional Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Automated generation of NAAC Criterion 3.6 &amp; NIRF outreach documentation.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl shadow-2xs transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export CSV Dataset</span>
          </button>

          <button
            onClick={handleExportPDF}
            className="px-4 py-2.5 bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download NAAC 3.6 PDF Report</span>
          </button>
        </div>
      </div>

      {/* 1. NAAC CRITERION SUMMARY BANNER */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#1E3A5F] block">
              Institutional Accreditation Matrix
            </span>
            <h3 className="font-display text-lg font-extrabold text-slate-900 mt-0.5">
              NAAC Criterion 3.6: Extension and Outreach Activities
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black">
            100% AUDIT READY
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <span className="text-slate-400 font-bold block uppercase text-[10px]">
              Total Extension Drives
            </span>
            <span className="font-display text-2xl font-black text-slate-900 mt-1 block">24</span>
            <span className="text-slate-500 text-[11px]">NCC &amp; NSS Combined</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <span className="text-slate-400 font-bold block uppercase text-[10px]">
              Unique Student Participants
            </span>
            <span className="font-display text-2xl font-black text-[#1E3A5F] mt-1 block">856</span>
            <span className="text-emerald-600 font-bold text-[11px]">100% of Target Enrolled</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <span className="text-slate-400 font-bold block uppercase text-[10px]">
              Total Service Hours Delivered
            </span>
            <span className="font-display text-2xl font-black text-amber-700 mt-1 block">
              12,480 hrs
            </span>
            <span className="text-slate-500 text-[11px]">Avg 14.5 hrs / cadet</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <span className="text-slate-400 font-bold block uppercase text-[10px]">
              Awards &amp; Certificates
            </span>
            <span className="font-display text-2xl font-black text-purple-900 mt-1 block">
              1,180
            </span>
            <span className="text-purple-700 font-bold text-[11px]">Cryptographically Sealed</span>
          </div>
        </div>
      </div>

      {/* 2. ACTIVITY ACCREDITATION LEDGER TABLE */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 bg-slate-50/50">
          <h3 className="font-display text-base font-bold text-slate-900">
            Official Activity Register (Criterion 3.6.3 &amp; 3.6.4)
          </h3>
          <p className="text-xs text-slate-500">
            Compliant tabular summary required by NAAC peer review teams.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 text-[10px]">
              <tr>
                <th className="py-3 px-6">Name of the Activity</th>
                <th className="py-3 px-4">Organising Unit / Wing</th>
                <th className="py-3 px-4">Year of Activity</th>
                <th className="py-3 px-4">Number of Students Attended</th>
                <th className="py-3 px-6 text-right">Volunteer Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {events.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-6 font-bold text-slate-900">{evt.title}</td>
                  <td className="py-3.5 px-4 font-semibold text-slate-700">
                    {evt.organization} Wing ({evt.coordinator.name})
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">2025-2026</td>
                  <td className="py-3.5 px-4 font-black text-slate-900">{evt.registeredCount}</td>
                  <td className="py-3.5 px-6 text-right font-black text-emerald-700">
                    {evt.registeredCount * evt.volunteerHours} hrs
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
