import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  Info,
  Calendar,
  Award,
  CheckCheck,
  Filter,
  ArrowRight,
  ShieldCheck,
  Clock,
} from 'lucide-react';

export const StudentNotificationsView: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead, setCurrentView } = useApp();
  const [filter, setFilter] = useState<'ALL' | 'UNREAD' | 'READ'>('ALL');

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'UNREAD') return !n.read;
    if (filter === 'READ') return n.read;
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
            Notifications Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time updates regarding your event registrations, attendance logs, and certificate releases.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={() => markAllNotificationsRead()}
            className="self-start sm:self-auto px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <CheckCheck className="w-4 h-4 text-slate-600" />
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-bold">
        {(['ALL', 'UNREAD', 'READ'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              filter === tab
                ? 'bg-[#1E3A5F] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {tab === 'ALL' ? 'All Notifications' : tab === 'UNREAD' ? `Unread (${unreadCount})` : 'Archived'}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <Bell className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-sm text-slate-900">
            No notifications found
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            You are completely caught up! Relevant university notices and activity reminders will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => {
                markNotificationRead(notif.id);
                if (notif.actionUrl) setCurrentView(notif.actionUrl as any);
              }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                !notif.read
                  ? 'bg-blue-50/40 border-blue-200 hover:border-blue-300'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                  notif.type === 'EVENT'
                    ? 'bg-blue-100 text-[#1E3A5F]'
                    : notif.type === 'CERTIFICATE'
                    ? 'bg-purple-100 text-purple-700'
                    : notif.type === 'ATTENDANCE'
                    ? 'bg-emerald-100 text-[#2E7D32]'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {notif.type === 'EVENT' ? (
                  <Calendar className="w-5 h-5" />
                ) : notif.type === 'CERTIFICATE' ? (
                  <Award className="w-5 h-5" />
                ) : notif.type === 'ATTENDANCE' ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <Info className="w-5 h-5" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-display font-bold text-sm text-slate-900">
                    {notif.title}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-medium shrink-0">
                    {notif.timestamp}
                  </span>
                </div>

                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {notif.message}
                </p>

                {notif.actionUrl && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline mt-2">
                    <span>View associated record</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                )}
              </div>

              {!notif.read && (
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0 mt-2" />
              )}
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
