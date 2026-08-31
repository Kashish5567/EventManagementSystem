import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Award, 
  Clock, 
  CheckCircle2, 
  Download, 
  ExternalLink, 
  QrCode, 
  User, 
  Bell, 
  Search, 
  ChevronRight,
  TrendingUp,
  FileText,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { mockStudent } from '../data/mockData';

interface StudentDashboardPreviewProps {
  onOpenEventDetails: () => void;
  onDownloadSampleCert: () => void;
  onOpenLiveQr: () => void;
}

export const StudentDashboardPreview: React.FC<StudentDashboardPreviewProps> = ({
  onOpenEventDetails,
  onDownloadSampleCert,
  onOpenLiveQr,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'events' | 'certificates'>('overview');

  return (
    <section id="dashboard" className="py-16 md:py-24 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[#1E3A5F] text-xs font-semibold uppercase tracking-wider">
            <span>Student Experience</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
            Your Activities. One Dashboard.
          </h2>

          <p className="text-base sm:text-lg text-[#6B7280]">
            Track your registrations, verify attendance in real-time, and download institutional credentials anytime.
          </p>
        </div>

        {/* Large SaaS Dashboard Mockup Container */}
        <div className="max-w-5xl mx-auto bg-[#F8FAFC] rounded-2xl border border-slate-300 shadow-xl overflow-hidden">
          
          {/* Top SaaS App Navigation Bar */}
          <div className="bg-[#1E3A5F] px-4 sm:px-6 py-3.5 flex items-center justify-between text-white border-b border-blue-950">
            
            {/* Left: University Title & Student Brand */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-bold text-xs text-white border border-white/20">
                CS
              </div>
              <div>
                <span className="font-display text-sm font-bold text-white block leading-tight">
                  CampusSeva Portal
                </span>
                <span className="text-[11px] text-blue-200 block leading-tight">
                  Apex Institute of Technology & Sciences
                </span>
              </div>
            </div>

            {/* Right: Notification & Profile Pill */}
            <div className="flex items-center gap-3">
              <button 
                onClick={onOpenLiveQr}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold bg-emerald-700/80 hover:bg-emerald-600 text-emerald-100 rounded-md border border-emerald-500/40 cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>My Attendance Pass</span>
              </button>

              <div className="flex items-center gap-2 pl-2 border-l border-blue-800">
                <div className="w-7 h-7 rounded-full bg-emerald-500 text-slate-900 font-extrabold text-xs flex items-center justify-center">
                  KG
                </div>
                <div className="hidden md:block text-left text-xs">
                  <span className="font-semibold block leading-none">{mockStudent.name}</span>
                  <span className="text-[10px] text-blue-200 font-mono leading-none">{mockStudent.enrollmentNo}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Inner Dashboard Body */}
          <div className="p-4 sm:p-8 space-y-6">
            
            {/* Greeting Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827]">
                    Welcome back, {mockStudent.name} 👋
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Enrolled in <strong className="text-slate-800">{mockStudent.branch}</strong> • {mockStudent.unit}
                </p>
              </div>

              {/* Status Indicator */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[#2E7D32] text-xs font-semibold self-start sm:self-auto">
                <span className="w-2 h-2 rounded-full bg-[#2E7D32]"></span>
                <span>Active Good Standing (NAAC Verified)</span>
              </div>
            </div>

            {/* 4 Core Metric Counter Cards (Prompt specific: 12 Events, 9 Attended, 84 Volunteer Hours, 7 Certificates) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              
              <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Total Events</span>
                  <Calendar className="w-4 h-4 text-blue-600" />
                </div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827]">
                  12 Events
                </div>
                <span className="text-[11px] text-slate-500 font-medium">Registered in AY 2025-26</span>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Attended</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#2E7D32]">
                  9 Attended
                </div>
                <span className="text-[11px] text-emerald-700 font-medium">75% Attendance Rate</span>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Hours Earned</span>
                  <Clock className="w-4 h-4 text-[#1E3A5F]" />
                </div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E3A5F]">
                  84 Hours
                </div>
                <span className="text-[11px] text-slate-500 font-medium">Volunteer & Camp Credits</span>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Certificates</span>
                  <Award className="w-4 h-4 text-amber-600" />
                </div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-amber-600">
                  7 Certificates
                </div>
                <span className="text-[11px] text-amber-700 font-medium">All Digitally Verified</span>
              </div>

            </div>

            {/* Split Lower View: Upcoming Events & Recent Certificates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              
              {/* Upcoming Events Box */}
              <div className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                    <h4 className="text-sm font-bold text-[#111827] flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#1E3A5F]" />
                      Upcoming Events
                    </h4>
                    <span className="text-[11px] font-semibold text-[#1E3A5F] bg-blue-50 px-2 py-0.5 rounded">
                      1 Enrolled
                    </span>
                  </div>

                  {/* Upcoming Event Item (Prompt: Tree Plantation Drive • NSS • 30 Aug) */}
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-[#2E7D32]">
                          NSS
                        </span>
                        <span className="text-xs font-semibold text-slate-500">30 Aug • 10:00 AM</span>
                      </div>
                      <h5 className="text-sm font-bold text-slate-900">
                        Tree Plantation Drive
                      </h5>
                      <span className="text-[11px] text-slate-500 block">
                        Venue: College Campus & Eco-Park
                      </span>
                    </div>

                    <button
                      id="dashboard-view-details-btn"
                      onClick={onOpenEventDetails}
                      className="px-3 py-1.5 text-xs font-semibold text-[#1E3A5F] bg-white hover:bg-slate-100 border border-slate-200 rounded-lg shadow-2xs transition-colors cursor-pointer shrink-0"
                    >
                      View Details
                    </button>
                  </div>
                </div>

                <div className="mt-3 pt-2 flex items-center justify-between text-xs text-slate-500">
                  <span>Pass Status: Confirmed</span>
                  <button 
                    onClick={onOpenLiveQr}
                    className="text-[#2E7D32] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Show QR Pass</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Recent Certificates Box */}
              <div className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                    <h4 className="text-sm font-bold text-[#111827] flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#2E7D32]" />
                      Recent Certificates
                    </h4>
                    <span className="text-[11px] font-semibold text-[#2E7D32] bg-emerald-50 px-2 py-0.5 rounded">
                      Ready to Download
                    </span>
                  </div>

                  {/* Certificate Item (Prompt: NSS-2026-00452 [Download]) */}
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#1E3A5F]">
                          NSS-2026-00452
                        </span>
                        <span className="text-[10px] text-emerald-700 bg-emerald-100 font-bold px-1.5 py-0.2 rounded">
                          ✓ Verified
                        </span>
                      </div>
                      <h5 className="text-sm font-bold text-slate-900">
                        Tree Plantation Drive Certificate
                      </h5>
                      <span className="text-[11px] text-slate-500 block">
                        Awarded 4 Volunteer Credits • 30 Aug 2026
                      </span>
                    </div>

                    <button
                      id="dashboard-download-cert-btn"
                      onClick={onDownloadSampleCert}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#1E3A5F] hover:bg-[#152a45] rounded-lg shadow-2xs transition-colors cursor-pointer shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>

                <div className="mt-3 pt-2 flex items-center justify-between text-xs text-slate-500">
                  <span>Signed by Program Officer</span>
                  <span className="text-slate-400 font-mono text-[11px]">PDF / PNG Format</span>
                </div>
              </div>

            </div>

          </div>

          {/* SaaS Footer Simulation */}
          <div className="bg-slate-100/90 px-6 py-2.5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>Student Dashboard v2.6.4 • Institutional Academic Sync</span>
            <span className="text-emerald-700 font-medium">● System Status: Operational</span>
          </div>

        </div>

      </div>
    </section>
  );
};
