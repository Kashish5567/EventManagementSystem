import React from 'react';
import { 
  Award, 
  CheckCircle2, 
  QrCode, 
  Download, 
  Share2, 
  ShieldCheck, 
  ArrowRight,
  FileCheck,
  ExternalLink,
  Sparkles
} from 'lucide-react';

interface CertificateShowcaseProps {
  onTestVerify: (certId: string) => void;
  onExploreFeatures: () => void;
}

export const CertificateShowcase: React.FC<CertificateShowcaseProps> = ({
  onTestVerify,
  onExploreFeatures,
}) => {
  return (
    <section id="certificates" className="py-16 md:py-24 bg-[#F5F7FA] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: High-Fidelity Realistic Certificate Card */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-xl">
              
              {/* Outer decorative glow shadow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-amber-100/50 via-blue-100/50 to-emerald-100/50 rounded-2xl blur-lg -z-10"></div>

              {/* Certificate Canvas */}
              <div 
                id="digital-certificate-preview-card"
                className="bg-[#FFFFFE] rounded-2xl p-6 sm:p-8 border-4 border-double border-[#1E3A5F]/40 shadow-xl relative overflow-hidden text-slate-900"
              >
                {/* Micro Watermark Pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(#1e3a5f08_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

                {/* Top Corner Ornaments */}
                <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-[#1E3A5F]/60"></div>
                <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#1E3A5F]/60"></div>
                <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#1E3A5F]/60"></div>
                <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-[#1E3A5F]/60"></div>

                {/* Certificate Header */}
                <div className="text-center pb-4 mb-4 border-b border-slate-200/80">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A5F]"></span>
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#1E3A5F]">
                      APEX INSTITUTE OF TECHNOLOGY & SCIENCES
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A5F]"></span>
                  </div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                    Affiliated to State Technical University • Accredited 'A+' Grade
                  </p>
                  
                  <div className="mt-3">
                    <h3 className="font-display text-xl sm:text-2xl font-black text-[#1E3A5F] tracking-wide uppercase">
                      CERTIFICATE OF PARTICIPATION
                    </h3>
                  </div>
                </div>

                {/* Certificate Body Text */}
                <div className="text-center space-y-3 my-4">
                  <p className="text-xs text-slate-500 font-serif italic">
                    This is to certify that
                  </p>

                  <div className="py-1 border-b border-slate-300 inline-block px-6">
                    <h4 className="font-display text-xl sm:text-2xl font-extrabold text-[#111827] tracking-tight uppercase">
                      KASHISH GOYAL
                    </h4>
                  </div>

                  <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                    of <span className="font-semibold text-slate-900">Computer Science & Engineering (Roll: 2023-CS-0412)</span> has successfully participated and contributed as an active volunteer in
                  </p>

                  <div className="py-2 px-4 rounded-lg bg-emerald-50/70 border border-emerald-200 inline-block">
                    <span className="font-display text-base sm:text-lg font-extrabold text-[#2E7D32] uppercase tracking-wide">
                      TREE PLANTATION DRIVE
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 font-medium">
                    Organized by <strong className="text-slate-800">National Service Scheme (NSS Unit-02)</strong>
                  </p>
                </div>

                {/* Certificate Footer Metadata & Signature & QR */}
                <div className="pt-4 mt-4 border-t border-slate-200 grid grid-cols-3 gap-2 items-end text-left">
                  
                  {/* Left: Date & ID */}
                  <div className="space-y-1 text-[11px] text-slate-600">
                    <div>
                      <span className="text-slate-400 block text-[9px] uppercase font-bold">Date of Event</span>
                      <span className="font-semibold text-slate-800">30 August 2026</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[9px] uppercase font-bold">Certificate ID</span>
                      <span className="font-mono font-bold text-[#1E3A5F]">NSS-2026-00452</span>
                    </div>
                  </div>

                  {/* Center: Official Verified Stamp & QR Code */}
                  <div className="flex flex-col items-center justify-center text-center">
                    <div className="p-1.5 bg-white border border-slate-300 rounded shadow-xs mb-1">
                      {/* Stylized QR representation */}
                      <QrCode className="w-10 h-10 text-[#1E3A5F]" />
                    </div>
                    <span className="text-[9px] font-mono text-emerald-700 font-bold flex items-center gap-0.5">
                      <ShieldCheck className="w-3 h-3" />
                      Tamper-Proof
                    </span>
                  </div>

                  {/* Right: Signature */}
                  <div className="text-right space-y-1">
                    <div className="h-7 flex items-end justify-end">
                      <span className="font-serif italic font-bold text-sm text-[#1E3A5F] border-b border-slate-400 pb-0.5">
                        Rameshwar Sharma
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-800 block leading-tight">
                      Dr. Rameshwar Sharma
                    </span>
                    <span className="text-[9px] text-slate-500 block leading-tight">
                      NSS Program Officer
                    </span>
                  </div>

                </div>

                {/* Bottom Quick Test Banner */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs bg-slate-50 -mx-6 -mb-6 sm:-mx-8 sm:-mb-8 px-6 py-2.5">
                  <span className="text-slate-500 font-medium">Digital Verification Sample</span>
                  <button
                    onClick={() => onTestVerify('NSS-2026-00452')}
                    className="text-[#1E3A5F] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Test Instant Verification</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          </div>

          {/* Right Column: Narrative & Feature Highlights */}
          <div className="lg:col-span-5 space-y-6 text-left">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-semibold uppercase tracking-wider">
              <span>Automated Issuance</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight leading-tight">
              Your Contribution.{' '}
              <span className="text-[#2E7D32]">Digitally Certified.</span>
            </h2>

            <p className="text-base text-[#4B5563] leading-relaxed">
              No more waiting for physical certificates. Once you complete an eligible activity, 
              your certificate becomes available directly in your student dashboard.
            </p>

            {/* Feature checklist */}
            <div className="space-y-3.5 pt-2">
              {[
                {
                  title: 'Instant e-Credential Generation',
                  desc: 'Issued right after coordinator confirms attendance via the portal.',
                },
                {
                  title: 'Cryptographic QR Code & Unique ID',
                  desc: 'Every certificate carries a unique tamper-proof identifier for recruiters and universities.',
                },
                {
                  title: 'NAAC & NIRF Compliant Records',
                  desc: 'Includes accredited volunteer hours and official faculty program officer signatures.',
                },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-[#2E7D32] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                id="btn-cert-learn-more"
                onClick={onExploreFeatures}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1E3A5F] hover:bg-[#152a45] rounded-xl shadow-xs transition-all duration-200 cursor-pointer"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onTestVerify('NSS-2026-00452')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#1E3A5F] bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-2xs transition-all duration-200 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#2E7D32]" />
                <span>Verify Live Sample</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
