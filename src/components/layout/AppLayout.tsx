import React, { useState } from 'react';
import { useApp, AppView } from '../../context/AppContext';
import {
  LayoutDashboard,
  Calendar,
  ClipboardList,
  QrCode,
  Clock,
  Award,
  User,
  Bell,
  LogOut,
  Users,
  ShieldAlert,
  FileSpreadsheet,
  Settings,
  Search,
  Menu,
  X,
  ChevronDown,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Building2,
  Filter,
} from 'lucide-react';
import { UserRole } from '../../types';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const {
    currentUser,
    currentRole,
    setCurrentRole,
    currentView,
    setCurrentView,
    logout,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    toasts,
    removeToast,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Sidebar item helper
  interface NavItem {
    label: string;
    view: AppView;
    icon: React.ElementType;
    badge?: number | string;
  }

  const getNavItems = (): NavItem[] => {
    switch (currentRole) {
      case 'STUDENT':
        return [
          { label: 'Dashboard', view: 'dashboard', icon: LayoutDashboard },
          { label: 'Discover Events', view: 'events', icon: Calendar },
          { label: 'My Registrations', view: 'registrations', icon: ClipboardList },
          { label: 'My Attendance', view: 'attendance', icon: QrCode },
          { label: 'Volunteer Hours', view: 'hours', icon: Clock },
          { label: 'My Certificates', view: 'certificates', icon: Award },
          { label: 'Student Profile', view: 'profile', icon: User },
          { label: 'Notifications', view: 'notifications', icon: Bell, badge: unreadCount || undefined },
        ];
      case 'NCC_COORDINATOR':
        return [
          { label: 'NCC Dashboard', view: 'dashboard', icon: LayoutDashboard },
          { label: 'NCC Events', view: 'events', icon: Calendar },
          { label: 'Registrations', view: 'registrations', icon: ClipboardList },
          { label: 'Attendance & QR', view: 'attendance', icon: QrCode },
          { label: 'Certificates', view: 'certificates', icon: Award },
          { label: 'Wing Reports', view: 'reports', icon: FileSpreadsheet },
          { label: 'Officer Profile', view: 'profile', icon: User },
          { label: 'Notifications', view: 'notifications', icon: Bell, badge: unreadCount || undefined },
        ];
      case 'NSS_COORDINATOR':
        return [
          { label: 'NSS Dashboard', view: 'dashboard', icon: LayoutDashboard },
          { label: 'NSS Events', view: 'events', icon: Calendar },
          { label: 'Registrations', view: 'registrations', icon: ClipboardList },
          { label: 'Attendance & QR', view: 'attendance', icon: QrCode },
          { label: 'Certificates', view: 'certificates', icon: Award },
          { label: 'Unit Reports', view: 'reports', icon: FileSpreadsheet },
          { label: 'Officer Profile', view: 'profile', icon: User },
          { label: 'Notifications', view: 'notifications', icon: Bell, badge: unreadCount || undefined },
        ];
      case 'ADMIN':
        return [
          { label: 'Executive Dashboard', view: 'dashboard', icon: LayoutDashboard },
          { label: 'Students Registry', view: 'students', icon: Users },
          { label: 'Events Catalog', view: 'events', icon: Calendar },
          { label: 'Registrations', view: 'registrations', icon: ClipboardList },
          { label: 'Attendance Hub', view: 'attendance', icon: QrCode },
          { label: 'Certificates Control', view: 'certificates', icon: Award },
          { label: 'Analytics & Reports', view: 'reports', icon: FileSpreadsheet },
          { label: 'Audit Logs', view: 'audit-logs', icon: ShieldAlert },
          { label: 'System Settings', view: 'settings', icon: Settings },
          { label: 'Notifications', view: 'notifications', icon: Bell, badge: unreadCount || undefined },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  const getRoleBadgeStyle = (role: UserRole) => {
    switch (role) {
      case 'STUDENT':
        return 'bg-blue-50 text-[#1E3A5F] border-blue-200';
      case 'NCC_COORDINATOR':
        return 'bg-amber-50 text-amber-900 border-amber-200';
      case 'NSS_COORDINATOR':
        return 'bg-emerald-50 text-[#2E7D32] border-emerald-200';
      case 'ADMIN':
        return 'bg-purple-50 text-purple-900 border-purple-200';
    }
  };

  const getRoleDisplayName = (role: UserRole) => {
    switch (role) {
      case 'STUDENT':
        return 'Cadet / Student';
      case 'NCC_COORDINATOR':
        return 'NCC Officer (ANO)';
      case 'NSS_COORDINATOR':
        return 'NSS Program Officer';
      case 'ADMIN':
        return 'College Administrator';
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#111827] flex flex-col font-sans selection:bg-[#1E3A5F] selection:text-white">
      
      {/* 1. TOP UTILITY & ROLE SWITCHER BAR (VIVA & LIVE DEMO READY) */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB] shadow-xs">
        <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Left: Mobile Menu Toggle & Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setCurrentView('landing')}
              className="flex items-center gap-2.5 group cursor-pointer text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-[#1E3A5F] flex items-center justify-center text-white shadow-xs font-black text-sm tracking-wider group-hover:bg-[#152a45] transition-colors">
                CS
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-extrabold text-lg sm:text-xl text-[#111827] tracking-tight">
                    CampusSeva
                  </span>
                  <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                    PORTAL
                  </span>
                </div>
                <p className="hidden md:block text-[10px] text-[#6B7280] leading-none">
                  NCC & NSS Activity Management System
                </p>
              </div>
            </button>
          </div>

          {/* Center: Live Role Demo Switcher (Crucial for Reviewers & Examiners) */}
          <div className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <span className="text-[11px] font-semibold text-slate-600 px-2 flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-slate-500" /> Switch Role:
            </span>

            {(['STUDENT', 'NCC_COORDINATOR', 'NSS_COORDINATOR', 'ADMIN'] as UserRole[]).map((role) => (
              <button
                key={role}
                id={`btn-switch-role-${role.toLowerCase()}`}
                onClick={() => setCurrentRole(role)}
                className={`px-2.5 py-1.5 rounded-lg font-bold text-xs transition-all cursor-pointer ${
                  currentRole === role
                    ? 'bg-white text-[#1E3A5F] shadow-xs border border-slate-200/80'
                    : 'text-slate-700 hover:text-[#111827] hover:bg-slate-200/60'
                }`}
              >
                {role === 'STUDENT'
                  ? 'Student'
                  : role === 'NCC_COORDINATOR'
                  ? 'NCC Officer'
                  : role === 'NSS_COORDINATOR'
                  ? 'NSS Officer'
                  : 'Admin'}
              </button>
            ))}
          </div>

          {/* Right: Actions & User Menu */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            
            {/* Public Certificate Verification Link */}
            <button
              onClick={() => setCurrentView('verify-public')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#1E3A5F] bg-blue-50/80 hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>Public Verification</span>
            </button>

            {/* Public Landing Link */}
            <button
              onClick={() => setCurrentView('landing')}
              className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Landing Page</span>
            </button>

            {/* Notifications Popover */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="View notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm text-slate-900">Notifications</span>
                      {unreadCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                          {unreadCount} new
                        </span>
                      )}
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-[11px] font-semibold text-[#1E3A5F] hover:underline cursor-pointer"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto mt-2">
                    {notifications.length === 0 ? (
                      <p className="py-6 text-center text-xs text-slate-400">No notifications</p>
                    ) : (
                      notifications.slice(0, 5).map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markNotificationRead(notif.id)}
                          className={`py-2.5 px-2 rounded-lg cursor-pointer transition-colors ${
                            notif.read ? 'hover:bg-slate-50' : 'bg-blue-50/50 hover:bg-blue-50'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h5 className="text-xs font-bold text-slate-900">{notif.title}</h5>
                            <span className="text-[10px] text-slate-400 whitespace-nowrap">{notif.timestamp}</span>
                          </div>
                          <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{notif.message}</p>
                        </div>
                      ))
                    )}
                  </div>

                  <button
                    onClick={() => {
                      setCurrentView('notifications');
                      setNotificationsOpen(false);
                    }}
                    className="w-full mt-3 py-2 text-center text-xs font-bold text-[#1E3A5F] bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                  >
                    View All Notifications
                  </button>
                </div>
              )}
            </div>

            {/* Current User Pill & Dropdown */}
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2.5 p-1.5 sm:px-3 sm:py-1.5 rounded-xl hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-all cursor-pointer"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-full object-cover border border-slate-300"
                />
                <div className="hidden sm:block text-left">
                  <div className="text-xs font-bold text-slate-900 leading-tight">
                    {currentUser.name}
                  </div>
                  <div className="text-[10px] text-slate-500 font-medium leading-none mt-0.5">
                    {getRoleDisplayName(currentRole)}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50">
                  <div className="px-3 py-2.5 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-900 block">{currentUser.name}</span>
                    <span className="text-[11px] text-slate-500 block truncate">{currentUser.email}</span>
                    <span
                      className={`inline-block mt-1.5 px-2 py-0.5 rounded text-[10px] font-extrabold border ${getRoleBadgeStyle(
                        currentRole
                      )}`}
                    >
                      {currentRole}
                    </span>
                  </div>

                  <div className="py-1 text-xs">
                    <button
                      onClick={() => {
                        setCurrentView('profile');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-slate-700 hover:bg-slate-50 rounded-lg text-left cursor-pointer"
                    >
                      <User className="w-4 h-4 text-slate-400" /> Profile & Info
                    </button>
                    <button
                      onClick={() => {
                        setCurrentView('notifications');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-slate-700 hover:bg-slate-50 rounded-lg text-left cursor-pointer"
                    >
                      <Bell className="w-4 h-4 text-slate-400" /> Notifications
                    </button>
                  </div>

                  <div className="pt-1 border-t border-slate-100">
                    <button
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-semibold text-left cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" /> End Session / Logout
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </header>

      {/* 2. MAIN WORKSPACE WITH SIDEBAR */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-6">
        
        {/* DESKTOP SIDEBAR */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-6">
            
            {/* User Profile Summary Card */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
              <div className="flex items-center gap-3">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-10 h-10 rounded-xl object-cover border border-slate-300 shadow-xs"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="font-display font-bold text-xs text-slate-900 truncate">
                    {currentUser.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 truncate font-mono">
                    {currentUser.enrollmentNo}
                  </p>
                </div>
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                <span className="text-slate-500 font-medium">Affiliation</span>
                <span className="font-bold text-[#1E3A5F] truncate max-w-[120px]">
                  {currentUser.unit || currentUser.organization}
                </span>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="space-y-1">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-3 pb-1">
                {currentRole === 'ADMIN'
                  ? 'Administration Controls'
                  : currentRole.includes('COORDINATOR')
                  ? 'Officer Command Menu'
                  : 'Student Workspace'}
              </div>

              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.view;

                return (
                  <button
                    key={item.view}
                    id={`nav-item-${item.view}`}
                    onClick={() => {
                      setCurrentView(item.view);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#1E3A5F] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-blue-300' : 'text-slate-500'}`} />
                      <span>{item.label}</span>
                    </div>

                    {item.badge !== undefined && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Quick Public Verification Badge */}
            <div className="pt-2 border-t border-slate-100">
              <button
                onClick={() => setCurrentView('verify-public')}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="truncate">Public Certificate QR Check</span>
              </button>
            </div>

          </div>
        </aside>

        {/* MOBILE DRAWER OVERLAY */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex">
            <div className="bg-white w-72 max-w-[80vw] h-full p-5 flex flex-col justify-between shadow-2xl animate-in slide-in-from-left duration-200">
              <div className="space-y-6">
                
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#1E3A5F] flex items-center justify-center text-white font-bold text-xs">
                      CS
                    </div>
                    <span className="font-display font-extrabold text-base text-slate-900">
                      CampusSeva
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Role Switcher */}
                <div className="bg-slate-100 p-2 rounded-xl space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block px-1">
                    Select Demo Persona:
                  </span>
                  {(['STUDENT', 'NCC_COORDINATOR', 'NSS_COORDINATOR', 'ADMIN'] as UserRole[]).map((role) => (
                    <button
                      key={role}
                      onClick={() => {
                        setCurrentRole(role);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        currentRole === role
                          ? 'bg-[#1E3A5F] text-white'
                          : 'text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {role === 'STUDENT'
                        ? 'Student (Cadet)'
                        : role === 'NCC_COORDINATOR'
                        ? 'NCC Officer'
                        : role === 'NSS_COORDINATOR'
                        ? 'NSS Officer'
                        : 'Administrator'}
                    </button>
                  ))}
                </div>

                {/* Nav Links */}
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentView === item.view;
                    return (
                      <button
                        key={item.view}
                        onClick={() => {
                          setCurrentView(item.view);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold ${
                          isActive
                            ? 'bg-[#1E3A5F] text-white'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </div>
                        {item.badge !== undefined && (
                          <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>

              </div>

              {/* Bottom logout */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-rose-600 rounded-xl text-xs font-bold hover:bg-rose-50"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>

            </div>
          </div>
        )}

        {/* ACTIVE VIEW CONTENT AREA */}
        <main className="flex-1 min-w-0">
          {children}
        </main>

      </div>

      {/* 3. GLOBAL FLOATING TOAST NOTIFICATIONS */}
      <div className="fixed bottom-5 right-5 z-50 space-y-2 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-xl shadow-2xl border flex items-start gap-3 animate-in slide-in-from-bottom-3 duration-200 ${
              toast.type === 'success'
                ? 'bg-slate-900 text-white border-emerald-500/40'
                : toast.type === 'error'
                ? 'bg-rose-900 text-white border-rose-500'
                : toast.type === 'warning'
                ? 'bg-amber-950 text-amber-100 border-amber-500'
                : 'bg-slate-900 text-white border-blue-500/40'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : toast.type === 'error' || toast.type === 'warning' ? (
                <AlertTriangle className="w-4 h-4 text-amber-400" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-blue-400" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h5 className="text-xs font-bold leading-tight">{toast.title}</h5>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};
