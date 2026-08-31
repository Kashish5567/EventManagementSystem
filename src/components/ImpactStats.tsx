import React from 'react';
import { Users, CalendarCheck, Award, Clock, Sparkles } from 'lucide-react';

export const ImpactStats: React.FC = () => {
  const stats = [
    {
      id: 'stat-students',
      label: 'Students Enrolled',
      value: '850+',
      description: 'Active NCC Cadets & NSS Volunteers',
      icon: Users,
      iconColor: 'text-[#1E3A5F]',
      accentBg: 'bg-blue-50',
    },
    {
      id: 'stat-activities',
      label: 'Activities Completed',
      value: '40+',
      description: 'Camps, social drives & leadership drills',
      icon: CalendarCheck,
      iconColor: 'text-[#2E7D32]',
      accentBg: 'bg-emerald-50',
    },
    {
      id: 'stat-certificates',
      label: 'Digital Certificates',
      value: '700+',
      description: 'QR-verified participation credentials',
      icon: Award,
      iconColor: 'text-[#1E3A5F]',
      accentBg: 'bg-indigo-50',
    },
    {
      id: 'stat-hours',
      label: 'Volunteer Hours',
      value: '8K+',
      description: 'Documented service & credit hours',
      icon: Clock,
      iconColor: 'text-[#2E7D32]',
      accentBg: 'bg-emerald-50',
    },
  ];

  return (
    <section id="impact-stats" className="py-10 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Subtle section label */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Campus Activity Impact Matrix
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
              Academic Year 2025–26
            </span>
          </div>
          <span className="text-xs text-slate-400 font-mono hidden md:inline">
            Real-Time Activity Telemetry
          </span>
        </div>

        {/* 4 Stat Cards in 1 Row on desktop, 2x2 on mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={item.id}
                className="bg-[#F8FAFC] hover:bg-white rounded-xl p-5 border border-[#E5E7EB] hover:border-slate-300 hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs sm:text-sm font-semibold text-[#6B7280]">
                    {item.label}
                  </span>
                  <div className={`w-8 h-8 rounded-lg ${item.accentBg} flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${item.iconColor}`} />
                  </div>
                </div>

                <div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
                    {item.value}
                  </div>
                  <p className="text-xs text-[#6B7280] mt-1 line-clamp-1 font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
