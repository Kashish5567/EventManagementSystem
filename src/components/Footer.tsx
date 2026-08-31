import React from 'react';
import { Shield, Mail, Phone, MapPin, Heart, ExternalLink, ArrowUp } from 'lucide-react';
import { OrganizationType } from '../types';

interface FooterProps {
  onNavigateToSection: (sectionId: string) => void;
  onFilterOrg: (org: OrganizationType) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateToSection,
  onFilterOrg,
  onOpenAuth,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#111827] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div 
              onClick={scrollToTop}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#1E3A5F] flex items-center justify-center text-white border border-blue-400/30">
                <Shield className="w-5 h-5 text-blue-300" strokeWidth={2.2} />
              </div>
              <div>
                <span className="font-display font-extrabold text-xl text-white tracking-tight">
                  Campus<span className="text-[#2E7D32]">Seva</span>
                </span>
                <p className="text-xs text-slate-400">
                  NCC & NSS Digital Activity Platform
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed pr-4">
              Centralizing the complete student activity lifecycle for university NCC and NSS wings — 
              from event discovery and QR attendance to verified digital credentialing.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1.5 font-mono">
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Accredited for Higher Education Institutions
              </p>
            </div>
          </div>

          {/* Column 1: Platform */}
          <div className="lg:col-span-2 sm:col-span-1 space-y-4">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigateToSection('hero')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('events')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Events
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onFilterOrg('NCC');
                    onNavigateToSection('events');
                  }}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span>NCC Wing</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-900/80 text-blue-200">Cadets</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onFilterOrg('NSS');
                    onNavigateToSection('events');
                  }}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span>NSS Wing</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-900/80 text-emerald-200">Volunteers</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Resources */}
          <div className="lg:col-span-3 sm:col-span-1 space-y-4">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Resources
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigateToSection('how-it-works')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('certificates')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Digital Certificates
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('verify')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>Certificate Verification</span>
                  <span className="text-[10px] text-emerald-400 font-mono">Live</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('dashboard')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Student Dashboard Demo
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Support & Officers
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-500" />
                <span>support@campus-seva.edu</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-500" />
                <span>+91 11 2680 4390 (Ext: 104)</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span className="text-xs">
                  Directorate of Student Welfare, Administrative Block-B, State University Campus
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span>© 2026 CampusSeva. All rights reserved. Designed for College NCC & NSS Management.</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-slate-300 transition-colors">
              Terms of Service
            </a>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer ml-2"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
