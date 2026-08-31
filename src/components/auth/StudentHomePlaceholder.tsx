import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  CheckCircle2,
  LogOut,
  User,
  GraduationCap,
  Mail,
  Phone,
  Hash,
  Shield,
  Layers,
  Sparkles,
  Calendar,
  Clock,
  ExternalLink,
  ShieldCheck,
  Building,
} from 'lucide-react';

export const StudentHomePlaceholder: React.FC = () => {
  const { authenticatedStudent, currentUser, logout, setCurrentView } = useApp();

  const student = authenticatedStudent || {
    id: 'usr-student-001',
    full_name: currentUser.name || 'Kashish Goyal',
    email: currentUser.email || 'kashish.goyal@college.edu.in',
    mobile: currentUser.phone || '9876543210',
    enrollment_number: currentUser.enrollmentNo || '0827CS221081',
    course: 'B.Tech',
    branch: currentUser.branch || 'Computer Science & Engineering',
    year: currentUser.year || '3rd Year',
    semester: '6th Semester',
    section: currentUser.section || 'Section A',
    organization: (currentUser.organization as any) || 'NSS',
    membership_id: 'NSS-VOL-2026-442',
    account_status: 'ACTIVE' as const,
    email_verified: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const getOrgBadge = (org: string) => {
    if (org === 'NCC') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-200 text-blue-900 font-bold text-xs rounded-full">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
          National Cadet Corps (NCC)
        </span>
      );
    }
    if (org === 'NSS') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold text-xs rounded-full">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
          National Service Scheme (NSS)
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-full">
        General Student
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] font-sans">
      {/* Top Navbar */}
      <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-30 shadow-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div
            onClick={() => setCurrentView('landing')}
            className="flex items-center gap-2.5 cursor-pointer select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center font-display font-black text-sm">
              CS
            </div>
            <span className="font-display font-extrabold text-xl text-slate-900 tracking-tight">
              Campus<span className="text-[#2E7D32]">Seva</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100 px-3 py-1 rounded-full font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Authenticated Session
            </span>

            <button
              type="button"
              id="btn-student-logout"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer border border-slate-200 hover:border-rose-200"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        
        {/* Success Banner */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E5E7EB] shadow-sm relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-[#2E7D32] flex items-center justify-center shrink-0 ring-8 ring-emerald-50">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Login Successful
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified Session
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                Student authentication is complete. Your account identity has been confirmed.
              </p>
            </div>
          </div>
        </div>

        {/* Student Profile Card */}
        <div className="bg-white rounded-3xl border border-[#E5E7EB] shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider mb-1">
                Student Identity Record
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                {student.full_name}
              </h2>
              <div className="text-xs text-slate-500 font-mono mt-0.5">
                Enrollment No: <strong className="text-slate-800">{student.enrollment_number}</strong>
              </div>
            </div>

            <div>
              {getOrgBadge(student.organization)}
            </div>
          </div>

          {/* Details Grid */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Column 1: Contact & Personal */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Contact &amp; Account
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <Mail className="w-4 h-4 text-[#1E3A5F] shrink-0" />
                  <div>
                    <div className="text-slate-400 text-[10px] uppercase font-bold">College Email</div>
                    <div className="font-semibold text-slate-800 font-mono">{student.email}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <Phone className="w-4 h-4 text-[#1E3A5F] shrink-0" />
                  <div>
                    <div className="text-slate-400 text-[10px] uppercase font-bold">Mobile Number</div>
                    <div className="font-semibold text-slate-800 font-mono">{student.mobile}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <Shield className="w-4 h-4 text-[#2E7D32] shrink-0" />
                  <div>
                    <div className="text-slate-400 text-[10px] uppercase font-bold">Account Status</div>
                    <div className="font-bold text-emerald-700 uppercase flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      {student.account_status || 'ACTIVE'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Academic & Wing Details */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Academic &amp; Wing Affiliation
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <GraduationCap className="w-4 h-4 text-[#1E3A5F] shrink-0" />
                  <div>
                    <div className="text-slate-400 text-[10px] uppercase font-bold">Course &amp; Branch</div>
                    <div className="font-semibold text-slate-800">
                      {student.course || 'B.Tech'} - {student.branch}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <Layers className="w-4 h-4 text-[#1E3A5F] shrink-0" />
                  <div>
                    <div className="text-slate-400 text-[10px] uppercase font-bold">Academic Standing</div>
                    <div className="font-semibold text-slate-800">
                      {student.year} &bull; {student.semester || '6th Semester'} &bull; {student.section}
                    </div>
                  </div>
                </div>

                {student.membership_id && (
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <Hash className="w-4 h-4 text-[#2E7D32] shrink-0" />
                    <div>
                      <div className="text-slate-400 text-[10px] uppercase font-bold">Cadet / Volunteer ID</div>
                      <div className="font-semibold text-slate-800 font-mono">
                        {student.membership_id}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Phase Announcement Note */}
        <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-3xl flex items-start gap-4">
          <div className="w-10 h-10 rounded-2xl bg-[#1E3A5F] text-white flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-5 h-5 text-amber-300" />
          </div>

          <div className="space-y-1">
            <h4 className="text-sm font-bold text-[#1E3A5F]">
              Phase 1 Milestone Complete: Student Authentication &amp; Verification
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed">
              Student Dashboard and activity modules (Online Event Registration, QR Attendance Verification, Volunteer Hours Tracking, and Digital Certificates) will be unlocked in the upcoming release.
            </p>
          </div>
        </div>

      </main>
    </div>
  );
};
