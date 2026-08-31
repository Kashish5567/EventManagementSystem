import React from 'react';
import { useApp, AppView } from '../../context/AppContext';
import {
  LayoutDashboard,
  Calendar,
  ClipboardList,
  QrCode,
  Award,
  FileSpreadsheet,
  User,
  Bell,
  LogOut,
  ShieldCheck,
  Shield,
  HeartHandshake,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

interface OfficerSidebarProps {
  onCloseMobile?: () => void;
}

export const OfficerSidebar: React.FC<OfficerSidebarProps> = ({ onCloseMobile }) => {
  const {
    currentRole,
    currentUser,
    currentView,
    setCurrentView,
    logout,
    notifications,
  } = useApp();

  const isNcc = currentRole === 'NCC_OFFICER';
  const orgName = isNcc ? 'National Cadet Corps (NCC)' : 'National Service Scheme (NSS)';
  const orgCode = isNcc ? 'NCC' : 'NSS';
  const unitLabel = isNcc ? '1 MAH BN NCC' : 'Unit-01 College Cell';

  const unreadCount = notifications.filter((n) => !n.read).length;

  interface NavItem {
    id: string;
    label: string;
    view: AppView;
    icon: React.ElementType;
    badge?: number | string;
    badgeColor?: string;
  }

  const navItems: NavItem[] = isNcc
    ? [
        { id: 'ncc-dash', label: 'NCC Dashboard', view: 'ncc-dashboard', icon: LayoutDashboard },
        { id: 'ncc-ev', label: 'Camps & Events', view: 'ncc-events', icon: Calendar },
        { id: 'ncc-reg', label: 'Cadet Registrations', view: 'ncc-registrations', icon: ClipboardList },
        { id: 'ncc-att', label: 'Drill Attendance & QR', view: 'ncc-attendance', icon: QrCode },
        { id: 'ncc-cert', label: 'B & C Certificates', view: 'ncc-certificates', icon: Award },
        { id: 'ncc-rep', label: 'Wing Reports', view: 'ncc-reports', icon: FileSpreadsheet },
        { id: 'ncc-prof', label: 'Officer Profile', view: 'officer-profile', icon: User },
        {
          id: 'ncc-notif',
          label: 'Notifications',
          view: 'officer-notifications',
          icon: Bell,
          badge: unreadCount > 0 ? unreadCount : undefined,
          badgeColor: 'bg-rose-500 text-white',
        },
      ]
    : [
        { id: 'nss-dash', label: 'NSS Dashboard', view: 'nss-dashboard', icon: LayoutDashboard },
        { id: 'nss-ev', label: 'Community Events', view: 'nss-events', icon: Calendar },
        { id: 'nss-reg', label: 'Volunteer Registrations', view: 'nss-registrations', icon: ClipboardList },
        { id: 'nss-att', label: 'Camp Attendance & QR', view: 'nss-attendance', icon: QrCode },
        { id: 'nss-cert', label: 'NSS Certificates', view: 'nss-certificates', icon: Award },
        { id: 'nss-rep', label: 'Annual Reports', view: 'nss-reports', icon: FileSpreadsheet },
        { id: 'nss-prof', label: 'Officer Profile', view: 'officer-profile', icon: User },
        {
          id: 'nss-notif',
          label: 'Notifications',
          view: 'officer-notifications',
          icon: Bell,
          badge: unreadCount > 0 ? unreadCount : undefined,
          badgeColor: 'bg-rose-500 text-white',
        },
      ];

  const handleNavClick = (view: AppView) => {
    setCurrentView(view);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <aside className="w-64 bg-white border-r border-[#E5E7EB] flex flex-col h-full shrink-0 select-none shadow-sm">
      {/* Brand & Organization Badge */}
      <div className="p-5 border-b border-slate-100 space-y-3">
        <div
          onClick={() => setCurrentView(isNcc ? 'ncc-dashboard' : 'nss-dashboard')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div
            className={`w-10 h-10 rounded-xl text-white flex items-center justify-center font-display font-extrabold text-base shadow-sm transition-colors ${
              isNcc ? 'bg-[#1E3A5F] group-hover:bg-[#152a45]' : 'bg-[#1E3A5F] group-hover:bg-[#152a45]'
            }`}
          >
            CS
          </div>
          <div>
            <span className="font-display font-black text-xl text-slate-900 tracking-tight block leading-tight">
              Campus<span className={isNcc ? 'text-[#D4AF37]' : 'text-[#2E7D32]'}>Seva</span>
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Officer Portal
            </span>
          </div>
        </div>

        {/* Organization Banner Chip */}
        <div
          className={`p-2.5 rounded-2xl border flex items-center gap-2.5 ${
            isNcc
              ? 'bg-slate-900 text-white border-slate-800'
              : 'bg-emerald-900 text-white border-emerald-800'
          }`}
        >
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
              isNcc ? 'bg-amber-400/20 text-amber-300' : 'bg-emerald-400/20 text-emerald-300'
            }`}
          >
            {isNcc ? <Shield className="w-4 h-4" /> : <HeartHandshake className="w-4 h-4" />}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-extrabold truncate">
              {isNcc ? 'NCC Wing' : 'NSS Cell'}
            </div>
            <div className="text-[10px] text-slate-300 truncate">
              {unitLabel}
            </div>
          </div>
          <span
            className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-wider ${
              isNcc ? 'bg-amber-400 text-slate-950' : 'bg-emerald-400 text-slate-950'
            }`}
          >
            {orgCode}
          </span>
        </div>
      </div>

      {/* Main Navigation Links */}
      <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
          Management Console
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            currentView === item.view ||
            (item.view === 'ncc-events' && currentView.startsWith('ncc-events-')) ||
            (item.view === 'nss-events' && currentView.startsWith('nss-events-'));
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.view)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? isNcc
                    ? 'bg-[#1E3A5F] text-white shadow-xs'
                    : 'bg-[#1E3A5F] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive
                      ? isNcc
                        ? 'text-amber-300'
                        : 'text-emerald-300'
                      : 'text-slate-400'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                    item.badgeColor || 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Officer Profile & Sign Out Footer */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/70 space-y-2">
        <div
          onClick={() => setCurrentView('officer-profile')}
          className="flex items-center gap-3 p-2 rounded-xl hover:bg-white transition-colors cursor-pointer border border-transparent hover:border-slate-200"
        >
          <img
            src={
              currentUser.avatar ||
              (isNcc
                ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
                : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80')
            }
            alt={currentUser.name}
            className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-extrabold text-slate-900 truncate">
              {currentUser.name}
            </div>
            <div className="text-[10px] text-slate-500 truncate">
              {currentUser.officerProfile?.designation || (isNcc ? 'Associate NCC Officer' : 'NSS Programme Officer')}
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
        </div>

        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold text-rose-700 hover:bg-rose-50 border border-rose-200 transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out Securely</span>
        </button>
      </div>
    </aside>
  );
};
