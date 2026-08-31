import React from 'react';
import { Compass, UserCheck, QrCode, Award, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Discover',
      shortText: 'Find upcoming NCC and NSS activities.',
      description: 'Filter university-approved camps, drives, drills, and community seminars.',
      icon: Compass,
      accentColor: 'text-[#1E3A5F]',
      badgeBg: 'bg-blue-50 border-blue-200',
    },
    {
      step: '02',
      title: 'Register',
      shortText: 'Register for events online in seconds.',
      description: 'Single-click enrollment with your student roll number. Zero manual paperwork.',
      icon: UserCheck,
      accentColor: 'text-[#2E7D32]',
      badgeBg: 'bg-emerald-50 border-emerald-200',
    },
    {
      step: '03',
      title: 'Participate',
      shortText: 'Attend events and mark your participation through secure attendance.',
      description: 'On-spot geo-tagged QR attendance verified by ANO / NSS Program Officers.',
      icon: QrCode,
      accentColor: 'text-[#1E3A5F]',
      badgeBg: 'bg-indigo-50 border-indigo-200',
    },
    {
      step: '04',
      title: 'Get Certified',
      shortText: 'Receive your verified digital certificate after completing eligible activities.',
      description: 'Instantly download tamper-proof e-certificates with unique verification IDs.',
      icon: Award,
      accentColor: 'text-[#2E7D32]',
      badgeBg: 'bg-emerald-50 border-emerald-200',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-[#F5F7FA] border-b border-[#E5E7EB] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 text-[#1E3A5F] text-xs font-semibold uppercase tracking-wider">
            <span>End-to-End Activity Lifecycle</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
            Everything You Need, In One Place
          </h2>

          {/* Connected Highlight Pipeline Badge */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#1E3A5F]">
            <span className="px-3 py-1 bg-white rounded-lg border border-slate-200 shadow-2xs">Discover</span>
            <span className="text-slate-400">→</span>
            <span className="px-3 py-1 bg-white rounded-lg border border-slate-200 shadow-2xs">Register</span>
            <span className="text-slate-400">→</span>
            <span className="px-3 py-1 bg-white rounded-lg border border-slate-200 shadow-2xs">Participate</span>
            <span className="text-slate-400">→</span>
            <span className="px-3 py-1 bg-[#2E7D32] text-white rounded-lg shadow-2xs">Get Certified</span>
          </div>
        </div>

        {/* Four-Step Process Cards */}
        <div className="relative">
          {/* Subtle horizontal connecting line (Desktop only) */}
          <div className="hidden lg:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-blue-200 via-emerald-300 to-blue-300 -translate-y-8 z-0"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  id={`process-step-${item.step}`}
                  className="bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    {/* Step Number & Icon Header */}
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-xs font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-md">
                        {item.step}
                      </span>
                      
                      <div className={`w-12 h-12 rounded-xl ${item.badgeBg} border flex items-center justify-center shadow-xs`}>
                        <Icon className={`w-6 h-6 ${item.accentColor}`} strokeWidth={2.2} />
                      </div>
                    </div>

                    {/* Step Title */}
                    <h3 className="font-display text-xl font-bold text-[#111827] mb-2">
                      {item.title}
                    </h3>

                    {/* Short Text (Prompt Requirement) */}
                    <p className="text-sm font-semibold text-[#1E3A5F] mb-2 leading-snug">
                      "{item.shortText}"
                    </p>

                    {/* Deep Description */}
                    <p className="text-xs text-[#6B7280] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Micro indicator */}
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                    <span>Phase {item.step}</span>
                    <span className="text-[#2E7D32] font-semibold">100% Automated</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
