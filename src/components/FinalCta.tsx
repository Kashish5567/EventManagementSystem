import React from 'react';
import { ArrowRight, UserPlus, Compass, ShieldCheck, Heart } from 'lucide-react';

interface FinalCtaProps {
  onExploreEvents: () => void;
  onCreateAccount: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({
  onExploreEvents,
  onCreateAccount,
}) => {
  return (
    <section id="cta-section" className="py-20 bg-[#1E3A5F] text-white relative overflow-hidden">
      {/* Subtle geometric pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      {/* Soft color highlights */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        {/* Brand Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-blue-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>CampusSeva • Digital Transformation for Student Service</span>
        </div>

        {/* Main CTA Heading */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Ready to Get Involved?
          </h2>
          <p className="text-base sm:text-xl text-blue-100/90 leading-relaxed font-normal">
            Discover your next NCC or NSS activity and be a part of something meaningful.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            id="cta-btn-explore-events"
            onClick={onExploreEvents}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-[#1E3A5F] bg-white hover:bg-slate-100 active:bg-slate-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer group"
          >
            <span>Explore Events</span>
            <Compass className="w-5 h-5 text-[#1E3A5F] group-hover:rotate-45 transition-transform duration-300" />
          </button>

          <button
            id="cta-btn-create-account"
            onClick={onCreateAccount}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white bg-[#2E7D32] hover:bg-[#236327] active:bg-[#1b4d1f] rounded-xl shadow-lg transition-all duration-200 cursor-pointer"
          >
            <UserPlus className="w-5 h-5 text-emerald-200" />
            <span>Create Student Account</span>
          </button>
        </div>

        {/* Trust Badges Bar */}
        <div className="pt-8 border-t border-blue-800/80 flex flex-wrap items-center justify-center gap-y-3 gap-x-8 text-xs text-blue-200/80">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Zero Setup Fee for College Units
          </span>
          <span className="flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-rose-400" />
            Empowering 850+ Campus Volunteers
          </span>
          <span className="flex items-center gap-1.5">
            <ArrowRight className="w-4 h-4 text-blue-300" />
            Instant Institutional Rollout
          </span>
        </div>

      </div>
    </section>
  );
};
