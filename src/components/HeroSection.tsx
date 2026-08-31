import React from 'react';
import { 
  Calendar, 
  CheckCircle2, 
  QrCode, 
  Users, 
  ArrowRight, 
  Sparkles, 
  Award, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  UserCheck 
} from 'lucide-react';

interface HeroSectionProps {
  onExploreEvents: () => void;
  onGetStarted: () => void;
  onQuickVerify: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreEvents,
  onGetStarted,
  onQuickVerify,
}) => {
  return (
    <section id="hero" className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden bg-gradient-to-b from-[#F5F7FA] via-[#F8FAFC] to-[#FFFFFF] border-b border-[#E5E7EB]">
      {/* Background architectural grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f015_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f015_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Trust Pill Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#1E3A5F] text-xs font-semibold shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#1E3A5F] animate-pulse"></span>
              <span className="tracking-wide">NCC & NSS Digital Activity Platform</span>
              <span className="text-slate-300">|</span>
              <span className="text-[#2E7D32] font-bold">University Edition</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-[#111827] tracking-tight leading-[1.12]">
              Empowering Students to{' '}
              <span className="text-[#1E3A5F] underline decoration-blue-200 decoration-wavy decoration-2 underline-offset-4">
                Serve
              </span>
              ,{' '}
              <span className="text-[#1E3A5F]">
                Lead
              </span>{' '}
              & Make an{' '}
              <span className="text-[#2E7D32]">
                Impact
              </span>
            </h1>

            {/* Supporting Subtext */}
            <p className="text-lg sm:text-xl text-[#4B5563] leading-relaxed max-w-2xl font-normal">
              Discover NCC & NSS activities, register for events, track your participation, 
              and receive verified digital certificates — all in one place.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto pt-2">
              <button
                id="hero-btn-explore-events"
                onClick={onExploreEvents}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#1E3A5F] hover:bg-[#152a45] active:bg-[#0f1d30] rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer group"
              >
                <span>Explore Events</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-btn-get-started"
                onClick={onGetStarted}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-[#1E3A5F] bg-white hover:bg-slate-50 active:bg-slate-100 border border-[#CBD5E1] rounded-xl shadow-xs hover:shadow-sm transition-all duration-200 cursor-pointer"
              >
                <span>Get Started</span>
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono">Free</span>
              </button>
            </div>

            {/* Institutional Endorsement Bar */}
            <div className="pt-4 border-t border-slate-200/80 w-full flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#6B7280]">
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                <span>Zero Paperwork Registration</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#1E3A5F]" />
                <span>Tamper-Proof QR Certificates</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <UserCheck className="w-4 h-4 text-[#2E7D32]" />
                <span>NAAC & NIRF Credit Ready</span>
              </div>
            </div>

          </div>

          {/* Right Column: High-Fidelity Interactive Visual Composite */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Backing decorative frame */}
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-100/60 to-emerald-100/60 rounded-3xl blur-md -z-10 transform rotate-1"></div>

              {/* Main Visual Card / Mockup Container */}
              <div className="relative bg-white rounded-2xl border border-slate-200/90 shadow-xl overflow-hidden">
                
                {/* Header bar of the UI preview */}
                <div className="bg-slate-900 px-4 py-3 flex items-center justify-between text-white border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    <span className="ml-2 text-xs font-mono text-slate-300 font-medium">campus-seva.edu/portal</span>
                  </div>
                  <span className="text-[11px] bg-slate-800 text-emerald-300 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Active Session
                  </span>
                </div>

                {/* College Student Volunteering Hero Image */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80"
                    alt="College students participating in campus community activity"
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
                  
                  {/* Photo caption badge */}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-[11px] font-semibold text-slate-800 shadow-xs border border-white/60">
                    College Green Initiative • NSS Drive
                  </div>
                  
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[11px] uppercase tracking-wider text-emerald-300 font-bold">Live Activity</span>
                    <h4 className="text-base font-bold text-white leading-tight">Campus Monsoon Afforestation & Bio-Audit</h4>
                  </div>
                </div>

                {/* Simulated Real-Time Dynamic Overlays & Cards */}
                <div className="p-4 bg-slate-50/80 space-y-3">
                  
                  {/* 1. Upcoming Activity Card */}
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200/90 shadow-sm flex items-start justify-between gap-3">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-[#2E7D32] border border-emerald-200">
                          NSS
                        </span>
                        <span className="text-xs font-semibold text-slate-500">Upcoming Activity</span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">Tree Plantation Drive</h3>
                      <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          30 August
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          10:00 AM
                        </span>
                      </div>
                    </div>
                    
                    {/* Capacity pill */}
                    <div className="text-right flex flex-col items-end justify-center">
                      <span className="text-xs font-bold text-[#1E3A5F]">72/100</span>
                      <span className="text-[10px] text-slate-500">Registered</span>
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                        <div className="bg-[#2E7D32] h-full rounded-full w-[72%]"></div>
                      </div>
                    </div>
                  </div>

                  {/* 2. Instant Confirmation Toast Pill */}
                  <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#2E7D32] text-white flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="font-bold text-emerald-900 block leading-tight">✓ Registration Confirmed</span>
                        <span className="text-[11px] text-emerald-700">Kashish Goyal (Roll: 2023-CS-0412)</span>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] font-semibold text-emerald-800 bg-white px-2 py-0.5 rounded border border-emerald-200">
                      QR Generated
                    </span>
                  </div>

                </div>

                {/* Bottom interactive helper ribbon */}
                <div className="bg-[#1E3A5F] px-4 py-2.5 text-white text-xs flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium">
                    <QrCode className="w-3.5 h-3.5 text-blue-300" />
                    Touchless Attendance Ready
                  </span>
                  <button 
                    onClick={onQuickVerify}
                    className="text-blue-200 hover:text-white font-semibold underline underline-offset-2 transition-colors cursor-pointer"
                  >
                    Test Verification
                  </button>
                </div>

              </div>

              {/* Floating Badge (Left bottom) */}
              <div className="hidden sm:flex absolute -bottom-5 -left-6 bg-white p-3 rounded-xl border border-slate-200 shadow-lg items-center gap-3 max-w-[210px] animate-bounce-slow">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#1E3A5F] flex items-center justify-center shrink-0 border border-blue-100">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block leading-none">Status</span>
                  <span className="text-xs font-bold text-slate-800 leading-tight">700+ Digital Certificates</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
