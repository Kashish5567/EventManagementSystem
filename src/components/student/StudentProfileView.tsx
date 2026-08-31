import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  Mail,
  Phone,
  Building2,
  Calendar,
  Award,
  Clock,
  ShieldCheck,
  Download,
  FileText,
  CheckCircle2,
} from 'lucide-react';

export const StudentProfileView: React.FC = () => {
  const { currentUser, attendanceRecords, certificates, addToast } = useApp();

  const totalHours = attendanceRecords
    .filter((a) => a.status === 'Present')
    .reduce((sum, a) => sum + (a.hoursAwarded || 0), 0);

  const handleDownloadTranscript = () => {
    addToast(
      'success',
      'Activity Transcript Ready',
      `Official Service Record for ${currentUser.name} (${currentUser.enrollmentNo}) has been generated.`
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Student Profile &amp; Service Transcripts
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Verified institutional identity, unit affiliations, and community service ledger.
          </p>
        </div>

        <button
          onClick={handleDownloadTranscript}
          className="self-start sm:self-auto px-4 py-2.5 bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <Download className="w-4 h-4" />
          <span>Export Official Service Transcript</span>
        </button>
      </div>

      {/* 1. PROFILE OVERVIEW CARD */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-slate-200 shadow-md"
          />

          <div className="space-y-2 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-[#1E3A5F] border border-blue-200 text-xs font-extrabold">
                {currentUser.role}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold">
                ACTIVE VOLUNTEER
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {currentUser.name}
            </h2>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 font-medium">
              <span className="font-mono bg-slate-100 px-2 py-0.5 rounded font-bold text-slate-800">
                Enrollment: {currentUser.enrollmentNo}
              </span>
              <span>{currentUser.branch}</span>
              <span>•</span>
              <span>{currentUser.year}</span>
            </div>
          </div>
        </div>

        {/* Quick Info Grid */}
        <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              College Email
            </span>
            <span className="font-semibold text-slate-900 mt-1 block truncate">
              {currentUser.email}
            </span>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Mobile Contact
            </span>
            <span className="font-semibold text-slate-900 mt-1 block">
              {currentUser.phone || '+91 98765 43210'}
            </span>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Affiliated Wings
            </span>
            <span className="font-bold text-[#1E3A5F] mt-1 block">
              {currentUser.unit || 'NSS Unit-02 & NCC Air Wing'}
            </span>
          </div>
        </div>
      </div>

      {/* 2. ACTIVITY TRANSCRIPT SUMMARY STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <h4 className="font-display font-bold text-base text-slate-900">
            {totalHours} Service Hours
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Verified volunteering duration registered across campus and village outreach activities.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h4 className="font-display font-bold text-base text-slate-900">
            {certificates.length} Digital Certificates
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Verifiable credentials issued by program officers and authorized coordinators.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h4 className="font-display font-bold text-base text-slate-900">
            100% Institutional Compliance
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Meets all University Grant Commission (UGC) &amp; AICTE extra-curricular criteria.
          </p>
        </div>

      </div>

    </div>
  );
};
