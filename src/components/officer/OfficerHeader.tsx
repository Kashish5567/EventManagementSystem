import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Menu,
  Bell,
  User,
  LogOut,
  Shield,
  HeartHandshake,
  ChevronDown,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

interface OfficerHeaderProps {
  onOpenMobileMenu: () => void;
}

export const OfficerHeader: React.FC<OfficerHeaderProps> = ({ onOpenMobileMenu }) => {
  const {
    currentRole,
    currentUser,
    currentView,
    setCurrentView,
    logout,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    setCurrentRole,
  } = useApp();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);

  const isNcc = currentRole === 'NCC_OFFICER';
  const unreadNotifications = notifications.filter((n) => !n.read);

  const getPageTitle = () => {
    switch (currentView) {
      case 'ncc-dashboard':
        return 'NCC Officer Command Center';
      case 'nss-dashboard':
        return 'NSS Officer Command Center';
      case 'ncc-events':
        return 'NCC Camps & Drill Events';
      case 'nss-events':
        return 'NSS Community Drives & Camps';
      case 'ncc-registrations':
        return 'Cadet Event Registrations';
      case 'nss-registrations':
        return 'Volunteer Registrations';
      case 'ncc-attendance':
        return 'Drill & Parade Attendance';
      case 'nss-attendance':
        return 'NSS Camp & Activity Attendance';
      case 'ncc-certificates':
        return 'NCC B & C Certificates';
      case 'nss-certificates':
        return 'NSS Activity Certificates';
      case 'ncc-reports':
        return 'NCC Battalion Reports';
      case 'nss-reports':
        return 'NSS Annual Returns & Reports';
      case 'officer-profile':
        return 'Officer Profile & Credentials';
      case 'officer-notifications':
        return 'Officer Notifications';
      default:
        return 'Officer Portal';
    }
  };

  return (
    <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-30 px-4 sm:px-6 py-3 shadow-xs">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Mobile Toggle & Page Title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer"
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-extrabold text-base sm:text-lg text-slate-900 leading-tight">
                {getPageTitle()}
              </h1>
              <span
                className={`hidden sm:inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider ${
                  isNcc
                    ? 'bg-amber-100 text-amber-900 border border-amber-300'
                    : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                }`}
              >
                {isNcc ? <Shield className="w-3 h-3 text-amber-700" /> : <HeartHandshake className="w-3 h-3 text-emerald-700" />}
                <span>{isNcc ? 'NCC ANO' : 'NSS PO'}</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden sm:block">
              {isNcc
                ? 'Authorized National Cadet Corps Directorate Management'
                : 'Authorized National Service Scheme Unit Management'}
            </p>
          </div>
        </div>

        {/* Right: Actions & User Menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Quick Role Tester Dropdown (For convenience in preview) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setRoleSwitcherOpen(!roleSwitcherOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              title="Switch role for testing"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#1E3A5F]" />
              <span className="hidden md:inline">Role:</span>
              <span className="text-[#1E3A5F]">{isNcc ? 'NCC' : 'NSS'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {roleSwitcherOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-50 animate-in fade-in">
                <div className="px-3 py-1.5 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  Switch Active Role
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentRole('STUDENT');
                    setRoleSwitcherOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-between cursor-pointer"
                >
                  <span>Student View</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentRole('NCC_OFFICER');
                    setRoleSwitcherOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs font-bold flex items-center justify-between cursor-pointer ${
                    currentRole === 'NCC_OFFICER' ? 'bg-amber-50 text-amber-900' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>NCC Officer</span>
                  {currentRole === 'NCC_OFFICER' && <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentRole('NSS_OFFICER');
                    setRoleSwitcherOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs font-bold flex items-center justify-between cursor-pointer ${
                    currentRole === 'NSS_OFFICER' ? 'bg-emerald-50 text-emerald-900' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>NSS Officer</span>
                  {currentRole === 'NSS_OFFICER' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                </button>
              </div>
            )}
          </div>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen(!notificationsOpen);
                setProfileDropdownOpen(false);
              }}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 relative cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifications.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white animate-pulse" />
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-slate-200 shadow-2xl py-3 z-50 animate-in fade-in">
                <div className="px-4 pb-2 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-extrabold text-sm text-slate-900">
                      Notifications
                    </span>
                    {unreadNotifications.length > 0 && (
                      <span className="px-1.5 py-0.5 bg-rose-100 text-rose-700 rounded-full text-[10px] font-extrabold">
                        {unreadNotifications.length} New
                      </span>
                    )}
                  </div>
                  {unreadNotifications.length > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-bold text-[#1E3A5F] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                  {notifications.slice(0, 5).map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => markNotificationRead(notif.id)}
                      className={`p-3 text-left transition-colors cursor-pointer hover:bg-slate-50 ${
                        !notif.read ? 'bg-blue-50/40' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h5 className="text-xs font-bold text-slate-900">{notif.title}</h5>
                        <span className="text-[10px] text-slate-400 shrink-0">{notif.timestamp}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">
                        {notif.message}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 px-3 border-t border-slate-100 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentView('officer-notifications');
                      setNotificationsOpen(false);
                    }}
                    className="text-xs font-bold text-[#1E3A5F] hover:underline cursor-pointer"
                  >
                    View All Notifications &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileDropdownOpen(!profileDropdownOpen);
                setNotificationsOpen(false);
              }}
              className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <img
                src={
                  currentUser.avatar ||
                  (isNcc
                    ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
                    : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80')
                }
                alt={currentUser.name}
                className="w-8 h-8 rounded-full object-cover border border-slate-200"
                referrerPolicy="no-referrer"
              />
              <div className="hidden md:block text-left">
                <div className="text-xs font-extrabold text-slate-900 leading-tight">
                  {currentUser.name}
                </div>
                <div className="text-[10px] text-slate-500 leading-none mt-0.5">
                  {isNcc ? 'Associate NCC Officer' : 'NSS Programme Officer'}
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl border border-slate-200 shadow-2xl py-2 z-50 animate-in fade-in">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                  <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                  <span
                    className={`inline-block mt-1 text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider ${
                      isNcc ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'
                    }`}
                  >
                    {isNcc ? 'NCC Wing Head' : 'NSS Unit Head'}
                  </span>
                </div>

                <div className="py-1">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentView('officer-profile');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span>Officer Profile &amp; Bio</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentView(isNcc ? 'ncc-events' : 'nss-events');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                  >
                    <Shield className="w-3.5 h-3.5 text-slate-400" />
                    <span>Manage Activities</span>
                  </button>
                </div>

                <div className="pt-1 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      logout();
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5 text-rose-600" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
