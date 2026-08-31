import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, Users, Award, CheckCircle2, ChevronRight, LogIn, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth, onNavigateToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', target: 'hero' },
    { label: 'Events', target: 'events' },
    { label: 'How It Works', target: 'how-it-works' },
    { label: 'About', target: 'communities' },
  ];

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigateToSection(target);
  };

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-[#E5E7EB]'
          : 'bg-[#F5F7FA]/90 backdrop-blur-sm border-b border-slate-200/60'
      }`}
    >
      {/* Institutional Top Alert Bar */}
      <div className="bg-[#1E3A5F] text-white py-1.5 px-4 text-xs font-medium border-b border-blue-900/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-700 text-emerald-100 tracking-wide uppercase">
              Official Portal
            </span>
            <span className="hidden sm:inline text-blue-100 text-xs">
              College Directorate of Student Welfare • NCC Unit & NSS Cell
            </span>
            <span className="sm:hidden text-blue-100 text-xs">NCC & NSS Activity Hub</span>
          </div>
          <div className="flex items-center gap-4 text-blue-200 text-xs">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Fall 2026 Registration Live
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo & Brand Identity */}
          <div
            id="brand-logo"
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            {/* Custom Brand Mark */}
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E3A5F] to-[#142640] flex items-center justify-center text-white shadow-sm border border-slate-700/20 group-hover:scale-105 transition-transform duration-200">
              <div className="flex items-center justify-center relative">
                {/* Clean combined institutional emblem */}
                <Shield className="w-5 h-5 text-blue-300" strokeWidth={2.2} />
                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#2E7D32] border-2 border-white flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                </span>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-xl text-[#1E3A5F] tracking-tight">
                  Campus<span className="text-[#2E7D32]">Seva</span>
                </span>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-[#1E3A5F] border border-slate-200">
                  v2.6
                </span>
              </div>
              <span className="text-[11px] font-medium text-[#6B7280] tracking-wide -mt-0.5">
                NCC & NSS Activity Platform
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <button
                key={item.target}
                id={`nav-${item.target}`}
                onClick={() => handleLinkClick(item.target)}
                className="px-3 py-2 text-sm font-medium text-[#4B5563] hover:text-[#1E3A5F] hover:bg-slate-100/80 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="navbar-btn-login"
              onClick={() => onOpenAuth('login')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-[#1E3A5F] hover:text-blue-900 hover:bg-slate-100 rounded-lg transition-all duration-150 cursor-pointer"
            >
              <LogIn className="w-4 h-4 text-[#1E3A5F]" />
              Login
            </button>

            <button
              id="navbar-btn-get-started"
              onClick={() => onOpenAuth('register')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1E3A5F] hover:bg-[#152a45] active:bg-[#0f1d30] rounded-lg shadow-xs hover:shadow-sm transition-all duration-150 cursor-pointer"
            >
              <span>Get Started</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5E7EB] px-4 pt-3 pb-6 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => handleLinkClick(item.target)}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1E3A5F] text-left"
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth('login');
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-[#1E3A5F] bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Student / Coordinator Login
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth('register');
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#1E3A5F] hover:bg-[#152a45] transition-colors"
            >
              <span>Create Student Account</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
