import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ClipboardList,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Search,
  Award,
  Sparkles,
} from 'lucide-react';
import { EventRegistration } from '../../types';
import { RegistrationCard } from './RegistrationCard';

export const MyRegistrationsView: React.FC = () => {
  const {
    registrations,
    events,
    cancelRegistration,
    setCurrentView,
    authenticatedStudent,
    currentUser,
    navigateToRegistrationDetail,
    navigateToEventDetail,
  } = useApp();

  const [filter, setFilter] = useState<'ALL' | 'UPCOMING' | 'COMPLETED' | 'CANCELLED'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const currentStudentId = authenticatedStudent?.id || currentUser.id || 'usr-student-001';
  const currentStudentEmail = authenticatedStudent?.email || currentUser.email || 'student@college.edu.in';

  // Filter registrations belonging to this student
  const studentRegistrations = registrations.filter(
    (r) =>
      r.studentId === currentStudentId ||
      r.studentEmail === currentStudentEmail ||
      (currentStudentId === 'usr-student-001' && r.studentId === 'usr-std-001')
  );

  // Compute 4 Summary Metric Counts
  const totalCount = studentRegistrations.length;
  const upcomingCount = studentRegistrations.filter((r) => r.status === 'CONFIRMED').length;
  const completedCount = studentRegistrations.filter((r) => r.status === 'ATTENDED').length;
  const cancelledCount = studentRegistrations.filter((r) => r.status === 'CANCELLED').length;

  // Apply tab filter & search
  const filteredRegistrations = studentRegistrations.filter((reg) => {
    // Status tab filter
    if (filter === 'UPCOMING' && reg.status !== 'CONFIRMED') return false;
    if (filter === 'COMPLETED' && reg.status !== 'ATTENDED') return false;
    if (filter === 'CANCELLED' && reg.status !== 'CANCELLED') return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchPass = reg.registrationNo.toLowerCase().includes(q);
      const matchTitle = reg.eventTitle.toLowerCase().includes(q);
      const matchOrg = reg.organization.toLowerCase().includes(q);
      if (!matchPass && !matchTitle && !matchOrg) return false;
    }

    return true;
  });

  const handleViewRegistration = (reg: EventRegistration) => {
    navigateToRegistrationDetail(reg.id);
  };

  const handleViewEvent = (eventId: string) => {
    navigateToEventDetail(eventId);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* 1. Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            My Registrations
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track all activities you have registered for and manage your passes.
          </p>
        </div>

        <button
          id="btn-explore-more-events"
          type="button"
          onClick={() => setCurrentView('events')}
          className="self-start sm:self-auto px-4 py-2.5 bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <span>Explore Events</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 2. 4 Metric Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total */}
        <div
          onClick={() => setFilter('ALL')}
          className={`bg-white rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer ${
            filter === 'ALL' ? 'border-[#1E3A5F] ring-2 ring-[#1E3A5F]/10 shadow-xs' : 'border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Total Registrations
            </span>
            <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
              <ClipboardList className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {totalCount}
            </span>
            <p className="text-[11px] text-slate-500 mt-0.5">All activity passes</p>
          </div>
        </div>

        {/* Upcoming */}
        <div
          onClick={() => setFilter('UPCOMING')}
          className={`bg-white rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer ${
            filter === 'UPCOMING' ? 'border-blue-500 ring-2 ring-blue-500/10 shadow-xs' : 'border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">
              Upcoming
            </span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {upcomingCount}
            </span>
            <p className="text-[11px] text-blue-600 mt-0.5">Confirmed bookings</p>
          </div>
        </div>

        {/* Completed */}
        <div
          onClick={() => setFilter('COMPLETED')}
          className={`bg-white rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer ${
            filter === 'COMPLETED' ? 'border-emerald-500 ring-2 ring-emerald-500/10 shadow-xs' : 'border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
              Completed
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {completedCount}
            </span>
            <p className="text-[11px] text-emerald-600 mt-0.5">Attended &amp; verified</p>
          </div>
        </div>

        {/* Cancelled */}
        <div
          onClick={() => setFilter('CANCELLED')}
          className={`bg-white rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer ${
            filter === 'CANCELLED' ? 'border-rose-500 ring-2 ring-rose-500/10 shadow-xs' : 'border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider">
              Cancelled
            </span>
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center">
              <XCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {cancelledCount}
            </span>
            <p className="text-[11px] text-rose-600 mt-0.5">Withdrawn passes</p>
          </div>
        </div>

      </div>

      {/* 3. Filter Tabs & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        
        {/* Tabs */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold shrink-0">
          {(
            [
              { key: 'ALL', label: 'All' },
              { key: 'UPCOMING', label: `Upcoming (${upcomingCount})` },
              { key: 'COMPLETED', label: `Completed (${completedCount})` },
              { key: 'CANCELLED', label: `Cancelled (${cancelledCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              id={`tab-reg-${tab.key.toLowerCase()}`}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                filter === tab.key
                  ? 'bg-white text-[#1E3A5F] shadow-xs border border-slate-200 font-extrabold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by pass ID, event title, or wing..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
          />
        </div>

      </div>

      {/* 4. Registrations List */}
      {filteredRegistrations.length === 0 ? (
        /* Empty State */
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 shadow-xs">
          <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto text-slate-400">
            <ClipboardList className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="font-display font-bold text-lg text-slate-800">
              No registrations yet.
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
              You haven&rsquo;t registered for any activities in this category. Browse upcoming drives to register.
            </p>
          </div>
          <button
            type="button"
            id="btn-empty-explore-events"
            onClick={() => setCurrentView('events')}
            className="px-5 py-2.5 rounded-xl bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <span>Explore Events</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        /* Registrations List */
        <div className="space-y-4">
          {filteredRegistrations.map((reg) => {
            const event = events.find((e) => e.id === reg.eventId);
            return (
              <RegistrationCard
                key={reg.id}
                registration={reg}
                event={event}
                onViewDetails={handleViewRegistration}
                onViewEvent={handleViewEvent}
                onCancelRegistration={cancelRegistration}
              />
            );
          })}
        </div>
      )}

    </div>
  );
};
