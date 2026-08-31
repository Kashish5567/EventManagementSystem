import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Menu,
  Bell,
  User,
  Settings,
  LogOut,
  ChevronDown,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Sparkles,
} from 'lucide-react';

interface StudentHeaderProps {
  onOpenMobileMenu: () => void;
}

export const StudentHeader: React.FC<StudentHeaderProps> = ({ onOpenMobileMenu }) => {
  const {
    currentView,
    setCurrentView,
    authenticatedStudent,
    currentUser,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    logout,
  } = useApp();

  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  // Student Identity Data
  const studentName = authenticatedStudent?.full_name || currentUser.name || 'Student';
  const studentEmail = authenticatedStudent?.email || currentUser.email || '';
  const studentEnrollment = authenticatedStudent?.enrollment_number || currentUser.enrollmentNo || '';
  const studentOrg = authenticatedStudent?.organization || currentUser.organization || 'NSS';

  const isNss = studentOrg === 'NSS';
  const isNcc = studentOrg === 'NCC';

  const unreadNotifications = notifications.filter((n) => !n.read);
  const unreadCount = unreadNotifications.length;

  // Derive dynamic page title based on active view
  const getPageTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Student Dashboard';
      case 'events':
        return 'Events & Drives';
      case 'registrations':
        return 'My Registrations';
      case 'attendance':
        return 'My Attendance';
      case 'hours':
        return 'Volunteer Hours';
      case 'certificates':
        return 'My Certificates';
      case 'profile':
        return 'My Profile';
      case 'notifications':
        return 'Notifications';
      case 'settings':
        return 'Account Settings';
      default:
        return 'Student Dashboard';
    }
  };

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute initials for avatar fallback
  const getInitials = (name: string) => {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-[#E5E7EB] h-16 shadow-xs select-none">
      <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Left Side: Mobile Menu Button & Page Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <h1 className="font-display font-black text-lg sm:text-xl text-[#111827] tracking-tight flex items-center gap-2">
              <span>{getPageTitle()}</span>
            </h1>
          </div>
        </div>

        {/* Right Side: Org Badge, Notification Bell, Profile Avatar Dropdown */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Organization Badge */}
          {isNcc && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#1E3A5F]/10 text-[#1E3A5F] border border-[#1E3A5F]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A5F]" />
              NCC
            </span>
          )}

          {isNss && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]" />
              NSS
            </span>
          )}

          {!isNcc && !isNss && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
              STUDENT
            </span>
          )}

          {/* Notifications Popover */}
          <div className="relative" ref={notificationsRef}>
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className={`p-2 rounded-xl text-slate-600 hover:text-[#111827] hover:bg-slate-100 transition-colors relative cursor-pointer ${
                notificationsOpen ? 'bg-slate-100 text-[#111827]' : ''
              }`}
              aria-label="View Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-extrabold flex items-center justify-center border-2 border-white">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-[#E5E7EB] py-3 z-50 animate-in fade-in-50 zoom-in-95 duration-150">
                <div className="px-4 pb-2 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-xs text-slate-900">
                      Notifications
                    </h3>
                    {unreadCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[10px] font-bold">
                        {unreadCount} unread
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={() => markAllNotificationsRead()}
                      className="text-[11px] font-semibold text-blue-600 hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-slate-50 py-1">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-6 text-center text-xs text-slate-400">
                      No notifications yet
                    </div>
                  ) : (
                    notifications.slice(0, 5).map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => {
                          markNotificationRead(notif.id);
                          if (notif.actionUrl) {
                            setCurrentView(notif.actionUrl as any);
                            setNotificationsOpen(false);
                          }
                        }}
                        className={`px-4 py-2.5 hover:bg-slate-50 cursor-pointer transition-colors flex items-start gap-2.5 ${
                          !notif.read ? 'bg-blue-50/40' : ''
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                            !notif.read
                              ? isNss
                                ? 'bg-[#2E7D32]'
                                : 'bg-[#1E3A5F]'
                              : 'bg-transparent'
                          }`}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-slate-900 leading-snug">
                            {notif.title}
                          </p>
                          <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 leading-snug">
                            {notif.message}
                          </p>
                          <span className="text-[10px] text-slate-400 mt-1 block">
                            {notif.timestamp}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="px-4 pt-2 border-t border-slate-100 text-center">
                  <button
                    onClick={() => {
                      setCurrentView('notifications');
                      setNotificationsOpen(false);
                    }}
                    className="text-xs font-bold text-[#1E3A5F] hover:underline cursor-pointer"
                  >
                    View All Notifications →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Student Profile Avatar & Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Student Account Menu"
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center font-display font-black text-xs text-white shadow-xs ${
                  isNss
                    ? 'bg-[#2E7D32] ring-2 ring-[#2E7D32]/20'
                    : 'bg-[#1E3A5F] ring-2 ring-[#1E3A5F]/20'
                }`}
              >
                {getInitials(studentName)}
              </div>

              <div className="hidden sm:flex flex-col text-left">
                <span className="text-xs font-bold text-[#111827] leading-tight">
                  {studentName}
                </span>
                <span className="text-[10px] text-slate-500 font-medium leading-tight">
                  {studentEnrollment || studentEmail}
                </span>
              </div>

              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {/* Dropdown Menu */}
            {userDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#E5E7EB] py-2 z-50 animate-in fade-in-50 zoom-in-95 duration-150">
                <div className="px-4 py-2 border-b border-slate-100 sm:hidden">
                  <p className="text-xs font-bold text-slate-900">{studentName}</p>
                  <p className="text-[10px] text-slate-500">{studentEmail}</p>
                </div>

                <div className="py-1">
                  <button
                    onClick={() => {
                      setCurrentView('profile');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer text-left"
                  >
                    <User className="w-4 h-4 text-slate-400" />
                    <span>My Profile</span>
                  </button>

                  <button
                    onClick={() => {
                      setCurrentView('settings');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer text-left"
                  >
                    <Settings className="w-4 h-4 text-slate-400" />
                    <span>Settings</span>
                  </button>
                </div>

                <div className="pt-1 border-t border-slate-100">
                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      logout();
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer text-left"
                  >
                    <LogOut className="w-4 h-4 text-rose-500" />
                    <span>Logout</span>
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
