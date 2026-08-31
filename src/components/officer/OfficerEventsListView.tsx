import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  XCircle,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  Shield,
  HeartHandshake,
  AlertCircle,
  ArrowUpDown,
  Sparkles,
  Layers,
  FileSpreadsheet,
} from 'lucide-react';
import { Event, EventStatus, EventType } from '../../types';
import { normalizeStatus } from '../../services/eventService';

export const OfficerEventsListView: React.FC = () => {
  const {
    currentRole,
    currentUser,
    events,
    registrations,
    navigateToOfficerCreateEvent,
    navigateToOfficerEventDetail,
    navigateToOfficerEventEdit,
    publishEvent,
    cancelEvent,
    deleteEvent,
    addToast,
  } = useApp();

  const isNcc = currentRole === 'NCC_OFFICER';
  const orgCode = isNcc ? 'NCC' : 'NSS';
  const orgName = isNcc ? 'National Cadet Corps' : 'National Service Scheme';
  const themeColor = isNcc ? '#1E3A5F' : '#2E7D32';

  // Strict Organization Isolation: Only display events of this officer's organization
  const orgEvents = events.filter((e) => e.organization === orgCode);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'date' | 'title' | 'registrations'>('date');

  // Confirmation Modals
  const [eventToCancel, setEventToCancel] = useState<Event | null>(null);
  const [eventToDelete, setEventToDelete] = useState<Event | null>(null);

  // Dynamic Statistics
  const totalCount = orgEvents.length;
  const publishedCount = orgEvents.filter((e) => {
    const s = normalizeStatus(e.status);
    return s === 'PUBLISHED' || s === 'ONGOING';
  }).length;
  const draftCount = orgEvents.filter((e) => normalizeStatus(e.status) === 'DRAFT').length;
  const completedCount = orgEvents.filter((e) => normalizeStatus(e.status) === 'COMPLETED').length;

  // Filtered and Sorted Events
  const filteredEvents = orgEvents
    .filter((event) => {
      const norm = normalizeStatus(event.status);

      // Status filter
      if (selectedStatus !== 'ALL') {
        if (selectedStatus === 'PUBLISHED' && norm !== 'PUBLISHED') return false;
        if (selectedStatus === 'DRAFT' && norm !== 'DRAFT') return false;
        if (selectedStatus === 'ONGOING' && norm !== 'ONGOING') return false;
        if (selectedStatus === 'COMPLETED' && norm !== 'COMPLETED') return false;
        if (selectedStatus === 'CANCELLED' && norm !== 'CANCELLED') return false;
      }

      // Type filter
      if (selectedType !== 'ALL') {
        const evType = (event.eventType || 'OTHER').toUpperCase();
        if (evType !== selectedType.toUpperCase()) return false;
      }

      // Search query
      const query = searchQuery.toLowerCase().trim();
      if (query) {
        const matchTitle = (event.title || '').toLowerCase().includes(query);
        const matchVenue = (event.venue || '').toLowerCase().includes(query);
        const matchDesc = (event.description || '').toLowerCase().includes(query);
        const matchCategory = (event.category || '').toLowerCase().includes(query);
        if (!matchTitle && !matchVenue && !matchDesc && !matchCategory) {
          return false;
        }
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.startDate || b.createdAt).getTime() - new Date(a.startDate || a.createdAt).getTime();
      } else if (sortBy === 'title') {
        return (a.title || '').localeCompare(b.title || '');
      } else {
        const aCap = registrations.filter((r) => r.eventId === a.id && r.status === 'CONFIRMED').length;
        const bCap = registrations.filter((r) => r.eventId === b.id && r.status === 'CONFIRMED').length;
        return bCap - aCap;
      }
    });

  const getStatusBadge = (status: EventStatus) => {
    const norm = normalizeStatus(status);
    switch (norm) {
      case 'PUBLISHED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Published
          </span>
        );
      case 'DRAFT':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-300">
            <Clock className="w-3 h-3 text-slate-500" />
            Draft
          </span>
        );
      case 'ONGOING':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
            Ongoing
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
            <CheckCircle2 className="w-3 h-3 text-purple-600" />
            Completed
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
            <XCircle className="w-3 h-3 text-rose-600" />
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
            {status}
          </span>
        );
    }
  };

  const getEventTypeBadge = (eventType?: EventType | string) => {
    const type = (eventType || 'OTHER').toUpperCase();
    const typeMap: Record<string, { label: string; color: string }> = {
      TRAINING: { label: 'Training Drill', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
      CAMP: { label: 'Special Camp', color: 'bg-amber-50 text-amber-800 border-amber-200' },
      AWARENESS: { label: 'Awareness Rally', color: 'bg-cyan-50 text-cyan-800 border-cyan-200' },
      COMMUNITY_SERVICE: { label: 'Community Service', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
      WORKSHOP: { label: 'Workshop / Seminar', color: 'bg-purple-50 text-purple-800 border-purple-200' },
      OTHER: { label: 'Activity', color: 'bg-slate-100 text-slate-700 border-slate-200' },
    };
    const info = typeMap[type] || typeMap.OTHER;
    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border ${info.color}`}>
        {info.label}
      </span>
    );
  };

  const handleConfirmCancel = () => {
    if (!eventToCancel) return;
    cancelEvent(eventToCancel.id);
    setEventToCancel(null);
  };

  const handleConfirmDelete = () => {
    if (!eventToDelete) return;
    deleteEvent(eventToDelete.id);
    setEventToDelete(null);
  };

  const handleQuickPublish = (event: Event) => {
    publishEvent(event.id);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isNcc ? 'bg-[#D4AF37]' : 'bg-[#2E7D32]'}`} />
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {orgName} Event Management
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            {isNcc ? 'NCC Events' : 'NSS Events'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Create and manage your organization's activities.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigateToOfficerCreateEvent(orgCode)}
          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white shadow-md hover:shadow-lg transition-all cursor-pointer ${
            isNcc ? 'bg-[#1E3A5F] hover:bg-[#152a45]' : 'bg-[#2E7D32] hover:bg-[#205723]'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>Create Event</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Events</span>
            <Layers className="w-4 h-4 text-slate-400" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-black text-slate-900">
            {totalCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">All authored activities</div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-emerald-600 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Published</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-black text-emerald-700">
            {publishedCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Active in student portal</div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Drafts</span>
            <Clock className="w-4 h-4 text-slate-400" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-black text-slate-700">
            {draftCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Unpublished preparations</div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-purple-600 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Completed</span>
            <Sparkles className="w-4 h-4 text-purple-500" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-black text-purple-700">
            {completedCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Archived & certs issued</div>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by event title, venue, or description..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Controls: Type and Sort */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-500" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="bg-transparent text-slate-700 font-semibold focus:outline-hidden text-xs cursor-pointer"
              >
                <option value="ALL">All Event Types</option>
                <option value="TRAINING">Training Drills</option>
                <option value="CAMP">Special Camps</option>
                <option value="AWARENESS">Awareness Drives</option>
                <option value="COMMUNITY_SERVICE">Community Service</option>
                <option value="WORKSHOP">Workshops</option>
                <option value="OTHER">Other Activities</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-slate-700 font-semibold focus:outline-hidden text-xs cursor-pointer"
              >
                <option value="date">Sort by Date (Newest)</option>
                <option value="title">Sort by Title (A-Z)</option>
                <option value="registrations">Sort by Registrations</option>
              </select>
            </div>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100 text-xs scrollbar-none">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1 shrink-0">
            Status:
          </span>
          {[
            { id: 'ALL', label: 'All Events', count: totalCount },
            { id: 'PUBLISHED', label: 'Published', count: publishedCount },
            { id: 'DRAFT', label: 'Drafts', count: draftCount },
            { id: 'ONGOING', label: 'Ongoing' },
            { id: 'COMPLETED', label: 'Completed', count: completedCount },
            { id: 'CANCELLED', label: 'Cancelled' },
          ].map((tab) => {
            const isActive = selectedStatus === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedStatus(tab.id)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? isNcc
                      ? 'bg-[#1E3A5F] text-white shadow-xs'
                      : 'bg-[#2E7D32] text-white shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Events Management Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {filteredEvents.length === 0 ? (
          <div className="p-12 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Calendar className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-slate-800">
                No {isNcc ? 'NCC' : 'NSS'} Events Found
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                {searchQuery || selectedStatus !== 'ALL' || selectedType !== 'ALL'
                  ? 'Try adjusting your search terms or filter criteria.'
                  : `Get started by authoring your first ${isNcc ? 'NCC battalion activity' : 'NSS community drive'}.`}
              </p>
            </div>
            {(searchQuery || selectedStatus !== 'ALL' || selectedType !== 'ALL') ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedStatus('ALL');
                  setSelectedType('ALL');
                }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
              >
                Reset All Filters
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigateToOfficerCreateEvent(orgCode)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-white shadow-md cursor-pointer ${
                  isNcc ? 'bg-[#1E3A5F]' : 'bg-[#2E7D32]'
                }`}
              >
                <Plus className="w-4 h-4" />
                <span>Create First Event</span>
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-4 sm:px-6">Event</th>
                  <th className="py-3.5 px-3">Event Type</th>
                  <th className="py-3.5 px-3">Date &amp; Venue</th>
                  <th className="py-3.5 px-3">Registrations</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 px-3">Created</th>
                  <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredEvents.map((event) => {
                  const normStatus = normalizeStatus(event.status);
                  const maxCap = event.maxParticipants || event.maxCapacity || 100;
                  const regCount = registrations.filter(
                    (r) => r.eventId === event.id && r.status === 'CONFIRMED'
                  ).length;
                  const fillPercent = Math.min(Math.round((regCount / maxCap) * 100), 100);
                  const isDraft = normStatus === 'DRAFT';
                  const isCancelled = normStatus === 'CANCELLED';

                  return (
                    <tr
                      key={event.id}
                      className="hover:bg-slate-50/60 transition-colors group"
                    >
                      {/* Event Title & Summary */}
                      <td className="py-4 px-4 sm:px-6 max-w-xs">
                        <div className="font-display font-bold text-slate-900 text-sm group-hover:text-[#1E3A5F] transition-colors line-clamp-1">
                          {event.title}
                        </div>
                        <div className="text-slate-500 text-[11px] line-clamp-1 mt-0.5">
                          {event.description}
                        </div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="text-[10px] font-mono text-slate-400">
                            {event.id}
                          </span>
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200">
                            {event.volunteerHours} Credit Hrs
                          </span>
                        </div>
                      </td>

                      {/* Event Type */}
                      <td className="py-4 px-3 whitespace-nowrap">
                        {getEventTypeBadge(event.eventType)}
                      </td>

                      {/* Date & Venue */}
                      <td className="py-4 px-3 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                          <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{event.startDate}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-500 text-[11px] mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate max-w-[140px]">{event.venue}</span>
                        </div>
                      </td>

                      {/* Registrations Progress */}
                      <td className="py-4 px-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 font-mono text-xs">
                            {regCount} / {maxCap}
                          </span>
                          <span className="text-[10px] text-slate-400">({fillPercent}%)</span>
                        </div>
                        <div className="w-24 bg-slate-100 h-1.5 rounded-full overflow-hidden mt-1.5">
                          <div
                            className={`h-full rounded-full ${
                              fillPercent >= 100
                                ? 'bg-rose-500'
                                : fillPercent > 75
                                ? 'bg-amber-500'
                                : 'bg-emerald-500'
                            }`}
                            style={{ width: `${fillPercent}%` }}
                          />
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-3 whitespace-nowrap">
                        {getStatusBadge(event.status)}
                      </td>

                      {/* Created Date */}
                      <td className="py-4 px-3 whitespace-nowrap text-slate-500 text-[11px]">
                        {event.createdAt ? new Date(event.createdAt).toLocaleDateString() : 'Recent'}
                      </td>

                      {/* Action Buttons */}
                      <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          {/* View Event & Registrations */}
                          <button
                            type="button"
                            onClick={() => navigateToOfficerEventDetail(event.id, orgCode)}
                            title="View Details & Enrolled Students"
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Edit Event */}
                          {!isCancelled && (
                            <button
                              type="button"
                              onClick={() => navigateToOfficerEventEdit(event.id, orgCode)}
                              title="Edit Event"
                              className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                          )}

                          {/* Quick Publish for Drafts */}
                          {isDraft && (
                            <button
                              type="button"
                              onClick={() => handleQuickPublish(event)}
                              title="Publish Event to Student Catalog"
                              className="p-1.5 rounded-lg hover:bg-emerald-50 text-emerald-600 hover:text-emerald-800 transition-colors cursor-pointer"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                          )}

                          {/* Cancel Event for Active Events */}
                          {!isDraft && !isCancelled && (
                            <button
                              type="button"
                              onClick={() => setEventToCancel(event)}
                              title="Cancel Event"
                              className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500 hover:text-rose-700 transition-colors cursor-pointer"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          )}

                          {/* Delete for Drafts */}
                          {isDraft && (
                            <button
                              type="button"
                              onClick={() => setEventToDelete(event)}
                              title="Delete Draft Permanently"
                              className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 hover:text-rose-800 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Confirmation Modal: Cancel Event */}
      {eventToCancel && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-display text-lg font-black text-slate-900">
                Cancel Institutional Activity?
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Are you sure you want to cancel <strong className="text-slate-800 font-bold">"{eventToCancel.title}"</strong>? Registered students will receive a cancellation notice.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEventToCancel(null)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
              >
                Keep Event
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
              >
                Yes, Cancel Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal: Delete Draft */}
      {eventToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-display text-lg font-black text-slate-900">
                Delete this draft?
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEventToDelete(null)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
              >
                Delete Draft
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
