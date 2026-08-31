import React from 'react';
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
  Settings,
  LogOut,
  ShieldCheck,
  X,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

interface StudentSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const StudentSidebar: React.FC<StudentSidebarProps> = ({
  mobileOpen = false,
  onCloseMobile,
}) => {
  const {
    currentView,
    setCurrentView,
    logout,
    notifications,
    authenticatedStudent,
    currentUser,
  } = useApp();

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  const studentOrg = authenticatedStudent?.organization || currentUser?.organization || 'NSS';
  const isNss = studentOrg === 'NSS';
  const isNcc = studentOrg === 'NCC';

  const navItems: {
    label: string;
    view: AppView;
    icon: React.ElementType;
    badge?: number | string;
  }[] = [
    { label: 'Dashboard', view: 'dashboard', icon: LayoutDashboard },
    { label: 'Events', view: 'events', icon: Calendar },
    { label: 'My Registrations', view: 'registrations', icon: ClipboardList },
    { label: 'My Attendance', view: 'attendance', icon: QrCode },
    { label: 'Volunteer Hours', view: 'hours', icon: Clock },
    { label: 'My Certificates', view: 'certificates', icon: Award },
    { label: 'Profile', view: 'profile', icon: User },
    {
      label: 'Notifications',
      view: 'notifications',
      icon: Bell,
      badge: unreadNotificationsCount > 0 ? unreadNotificationsCount : undefined,
    },
  ];

  const handleNavClick = (view: AppView) => {
    setCurrentView(view);
    if (onCloseMobile) onCloseMobile();
  };

  const handleLogout = () => {
    if (onCloseMobile) onCloseMobile();
    logout();
  };

  const content = (
    <div className="flex flex-col h-full bg-white border-r border-[#E5E7EB] select-none">
      {/* 1. Header / Logo Brand */}
      <div className="h-16 px-6 flex items-center justify-between border-b border-[#E5E7EB]">
        <div
          onClick={() => handleNavClick('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-xs transition-transform group-hover:scale-105 ${
              isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
            }`}
          >
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-black text-lg tracking-tight text-[#1E3A5F]">
                Campus<span className={isNss ? 'text-[#2E7D32]' : 'text-blue-600'}>Seva</span>
              </span>
            </div>
            <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest leading-none">
              Student Portal
            </p>
          </div>
        </div>

        {/* Mobile close button */}
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* 2. Navigation Items */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-600">
          Menu
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            currentView === item.view ||
            (item.view === 'events' && currentView === 'event-detail') ||
            (item.view === 'registrations' && currentView === 'registration-detail');

          return (
            <button
              key={item.view}
              onClick={() => handleNavClick(item.view)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer text-left ${
                isActive
                  ? isNss
                    ? 'bg-[#2E7D32]/10 text-[#2E7D32] font-bold shadow-xs'
                    : 'bg-[#1E3A5F]/10 text-[#1E3A5F] font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? isNss
                        ? 'bg-[#2E7D32] text-white'
                        : 'bg-[#1E3A5F] text-white'
                      : 'bg-slate-100 text-slate-500 group-hover:text-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined ? (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    isActive
                      ? isNss
                        ? 'bg-[#2E7D32] text-white'
                        : 'bg-[#1E3A5F] text-white'
                      : 'bg-rose-500 text-white animate-pulse'
                  }`}
                >
                  {item.badge}
                </span>
              ) : isActive ? (
                <div
                  className={`w-1.5 h-4 rounded-full ${
                    isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
                  }`}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* 3. Bottom Utility Area */}
      <div className="p-3 border-t border-[#E5E7EB] space-y-1">
        <button
          onClick={() => handleNavClick('settings')}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer text-left ${
            currentView === 'settings'
              ? isNss
                ? 'bg-[#2E7D32]/10 text-[#2E7D32] font-bold'
                : 'bg-[#1E3A5F]/10 text-[#1E3A5F] font-bold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
            <Settings className="w-4 h-4" />
          </div>
          <span>Settings</span>
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer text-left"
        >
          <div className="w-7 h-7 rounded-lg bg-rose-100/60 flex items-center justify-center text-rose-600 shrink-0">
            <LogOut className="w-4 h-4" />
          </div>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 z-30">
        {content}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-2xl z-50 animate-in slide-in-from-left duration-200">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
