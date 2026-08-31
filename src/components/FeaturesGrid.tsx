import React from 'react';
import { 
  Compass, 
  FileCheck, 
  QrCode, 
  Award, 
  ShieldCheck, 
  Activity,
  Sparkles,
  Layers
} from 'lucide-react';

export const FeaturesGrid: React.FC = () => {
  const features = [
    {
      id: 'feature-discovery',
      title: 'Event Discovery',
      description: 'Browse and filter all NCC/NSS activities from one platform.',
      icon: Compass,
      accent: 'border-blue-100 bg-blue-50/50 text-[#1E3A5F]',
    },
    {
      id: 'feature-registration',
      title: 'Online Registration',
      description: 'Register for activities without paperwork or manual forms.',
      icon: FileCheck,
      accent: 'border-emerald-100 bg-emerald-50/50 text-[#2E7D32]',
    },
    {
      id: 'feature-qr-attendance',
      title: 'QR Attendance',
      description: 'Mark event attendance quickly using secure QR-based attendance.',
      icon: QrCode,
      accent: 'border-blue-100 bg-blue-50/50 text-[#1E3A5F]',
    },
    {
      id: 'feature-digital-certificates',
      title: 'Digital Certificates',
      description: 'Receive participation certificates digitally after eligible activities.',
      icon: Award,
      accent: 'border-emerald-100 bg-emerald-50/50 text-[#2E7D32]',
    },
    {
      id: 'feature-verification',
      title: 'Certificate Verification',
      description: 'Verify certificates instantly using a unique ID or QR code.',
      icon: ShieldCheck,
      accent: 'border-blue-100 bg-blue-50/50 text-[#1E3A5F]',
    },
    {
      id: 'feature-tracking',
      title: 'Activity Tracking',
      description: 'Track participation, attendance, volunteer hours and achievements.',
      icon: Activity,
      accent: 'border-emerald-100 bg-emerald-50/50 text-[#2E7D32]',
    },
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[#1E3A5F] text-xs font-semibold uppercase tracking-wider">
            <span>Platform Capabilities</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
            Built for Students. Designed for Coordinators.
          </h2>

          <p className="text-base sm:text-lg text-[#6B7280]">
            Empowering college officers with automated tools while offering students a frictionless activity portal.
          </p>
        </div>

        {/* 6-Card Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={item.id}
                className="group p-6 sm:p-7 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-[#E5E7EB] hover:border-slate-300 shadow-2xs hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Clean line icon container */}
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${item.accent}`}>
                    <Icon className="w-5 h-5" strokeWidth={2} />
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#111827] mb-2 group-hover:text-[#1E3A5F] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center text-xs font-semibold text-[#1E3A5F] opacity-80 group-hover:opacity-100">
                  <span>Institutional Feature</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
