import React from 'react';
import { 
  Shield, 
  HeartHandshake, 
  Compass, 
  Target, 
  Flame, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Users2,
  GraduationCap
} from 'lucide-react';
import { OrganizationType } from '../types';

interface NccNssSplitSectionProps {
  onSelectCategory: (org: OrganizationType) => void;
}

export const NccNssSplitSection: React.FC<NccNssSplitSectionProps> = ({ onSelectCategory }) => {
  return (
    <section id="communities" className="py-16 md:py-24 bg-[#F5F7FA] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200/80 text-[#1E3A5F] text-xs font-semibold uppercase tracking-wider">
            <span>Unified Activity Ecosystem</span>
          </div>
          
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
            Two Communities. One Purpose.
          </h2>
          
          <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed">
            One platform to manage participation, activities and achievements across NCC and NSS.
          </p>
        </div>

        {/* Side-by-Side Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* NCC CARD */}
          <div 
            id="ncc-card-overview"
            className="group relative bg-white rounded-2xl p-8 sm:p-10 border border-slate-200/90 hover:border-blue-300 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
          >
            {/* Top Accent Indicator */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#1E3A5F] rounded-t-2xl"></div>

            <div>
              {/* Header with Icon & Badges */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-blue-50 border border-blue-200/70 flex items-center justify-center text-[#1E3A5F] group-hover:scale-105 transition-transform duration-200">
                  {/* Original Cadet / Defense Leadership Icon */}
                  <Shield className="w-7 h-7" strokeWidth={2.2} />
                </div>
                
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#1E3A5F] border border-blue-200">
                  Senior Division & Wing
                </span>
              </div>

              {/* Titles */}
              <div className="mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-3xl font-extrabold text-[#1E3A5F] tracking-tight">
                    NCC
                  </h3>
                  <span className="text-sm font-semibold text-slate-400">/ Directorate</span>
                </div>
                <h4 className="text-base font-semibold text-[#111827] mt-0.5">
                  National Cadet Corps
                </h4>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-6">
                Discover training camps, leadership activities, drills and other NCC opportunities designed to instill character, comradeship, and discipline.
              </p>

              {/* Feature Tags / Pillars */}
              <div className="grid grid-cols-2 gap-2.5 mb-8">
                {[
                  { label: 'Training', desc: 'Weapon & Drill Simulations' },
                  { label: 'Camps', desc: 'Annual Training (ATC/CATC)' },
                  { label: 'Leadership', desc: 'Command & Tactical Skills' },
                  { label: 'Discipline', desc: 'Ceremonial Guard of Honour' },
                ].map((f) => (
                  <div key={f.label} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E3A5F]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                      <span>{f.label}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 pl-5">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <button
              id="btn-explore-ncc-events"
              onClick={() => onSelectCategory('NCC')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#1E3A5F] hover:bg-[#152a45] active:bg-[#0f1d30] rounded-xl shadow-xs transition-all duration-200 cursor-pointer group/btn"
            >
              <span>Explore NCC Events</span>
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* NSS CARD */}
          <div 
            id="nss-card-overview"
            className="group relative bg-white rounded-2xl p-8 sm:p-10 border border-slate-200/90 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
          >
            {/* Top Accent Indicator */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#2E7D32] rounded-t-2xl"></div>

            <div>
              {/* Header with Icon & Badges */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-[#2E7D32] group-hover:scale-105 transition-transform duration-200">
                  {/* Original Community / Volunteering Service Icon */}
                  <HeartHandshake className="w-7 h-7" strokeWidth={2.2} />
                </div>
                
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#2E7D32] border border-emerald-200">
                  Units 1 & 2 • Social Wing
                </span>
              </div>

              {/* Titles */}
              <div className="mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-3xl font-extrabold text-[#2E7D32] tracking-tight">
                    NSS
                  </h3>
                  <span className="text-sm font-semibold text-slate-400">/ Cell</span>
                </div>
                <h4 className="text-base font-semibold text-[#111827] mt-0.5">
                  National Service Scheme
                </h4>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-6">
                Participate in social service, community development and volunteering activities to foster civic responsibility and sustainable grassroot impact.
              </p>

              {/* Feature Tags / Pillars */}
              <div className="grid grid-cols-2 gap-2.5 mb-8">
                {[
                  { label: 'Community Service', desc: 'Rural Upliftment & Outreach' },
                  { label: 'Social Impact', desc: 'Blood & Health Awareness' },
                  { label: 'Volunteering', desc: 'Tree Drives & Cleanliness' },
                  { label: 'Camps', desc: '7-Day Special Village Camps' },
                ].map((f) => (
                  <div key={f.label} className="p-2.5 rounded-lg bg-emerald-50/40 border border-emerald-100">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#2E7D32]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{f.label}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 pl-5">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <button
              id="btn-explore-nss-events"
              onClick={() => onSelectCategory('NSS')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#2E7D32] hover:bg-[#256629] active:bg-[#1b4d1f] rounded-xl shadow-xs transition-all duration-200 cursor-pointer group/btn"
            >
              <span>Explore NSS Events</span>
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
