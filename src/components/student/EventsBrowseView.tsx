import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  Search,
  ArrowUpDown,
  Filter,
  RefreshCw,
  Sparkles,
  Award,
  Users,
} from 'lucide-react';
import { ActivityEvent, OrganizationType, EventStatus } from '../../types';
import { EventCard } from './EventCard';
import { normalizeStatus } from '../../services/eventService';

export const EventsBrowseView: React.FC = () => {
  const { events, registrations, currentUser, authenticatedStudent, navigateToEventDetail } = useApp();

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrg, setSelectedOrg] = useState<'ALL' | OrganizationType>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<'ALL' | EventStatus>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'date' | 'hours' | 'seats' | 'title'>('date');
  const [isLoading, setIsLoading] = useState(false);

  // Student details for pass matching
  const currentStudentId = authenticatedStudent?.id || currentUser.id || 'usr-student-001';
  const currentStudentEmail = authenticatedStudent?.email || currentUser.email || 'student@college.edu.in';

  // Only show published, ongoing, or completed activities for students (strictly exclude DRAFT and CANCELLED)
  const publishedEvents = events.filter((e) => {
    const s = normalizeStatus(e.status);
    return s === 'PUBLISHED' || s === 'ONGOING' || s === 'COMPLETED';
  });

  const availableCategories = Array.from(
    new Set(publishedEvents.map((e) => e.category))
  );

  // Simulated brief loading transition when changing major filters
  const handleOrgChange = (org: 'ALL' | OrganizationType) => {
    setSelectedOrg(org);
  };

  const filteredEvents = publishedEvents
    .filter((event) => {
      // Organization filter
      const matchesOrg = selectedOrg === 'ALL' || event.organization === selectedOrg;
      
      // Status filter
      const normEvtStatus = normalizeStatus(event.status);
      let matchesStatus = true;
      if (selectedStatus !== 'ALL') {
        if (selectedStatus === 'Upcoming' && normEvtStatus !== 'PUBLISHED') matchesStatus = false;
        else if (selectedStatus === 'Ongoing' && normEvtStatus !== 'ONGOING') matchesStatus = false;
        else if (selectedStatus === 'Completed' && normEvtStatus !== 'COMPLETED') matchesStatus = false;
      }
      
      // Category filter
      const matchesCategory = selectedCategory === 'ALL' || event.category === selectedCategory;

      // Search query
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query);

      return matchesOrg && matchesStatus && matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
      } else if (sortBy === 'hours') {
        return b.volunteerHours - a.volunteerHours;
      } else if (sortBy === 'seats') {
        const aCap = a.maxParticipants || a.maxCapacity || 100;
        const bCap = b.maxParticipants || b.maxCapacity || 100;
        const aReg = registrations.filter((r) => r.eventId === a.id && r.status === 'CONFIRMED').length;
        const bReg = registrations.filter((r) => r.eventId === b.id && r.status === 'CONFIRMED').length;
        const aAvailable = Math.max(0, aCap - aReg);
        const bAvailable = Math.max(0, bCap - bReg);
        return bAvailable - aAvailable;
      } else {
        return a.title.localeCompare(b.title);
      }
    });

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedOrg('ALL');
    setSelectedStatus('ALL');
    setSelectedCategory('ALL');
    setSortBy('date');
  };

  const handleViewEventDetails = (event: ActivityEvent) => {
    navigateToEventDetail(event.id);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold mb-1.5 border border-slate-200">
            <Sparkles className="w-3.5 h-3.5 text-[#1E3A5F]" />
            <span>Official University Activity Portal</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Discover NCC &amp; NSS Activities
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Explore upcoming activities and find opportunities to participate, serve, and make an impact.
          </p>
        </div>

        {/* Counter Pill */}
        <div className="flex items-center gap-2 self-start md:self-auto bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs text-xs font-bold text-slate-700">
          <Calendar className="w-4 h-4 text-[#1E3A5F]" />
          <span>Showing <strong>{filteredEvents.length}</strong> activities</span>
        </div>
      </div>

      {/* 2. Interactive Search & Filter Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        
        {/* Row 1: Search + Org Tabs + Sort */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="input-search-events"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events by title, description, venue..."
              className="w-full pl-10 pr-12 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Org Filter Tabs (All, NCC, NSS) */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold shrink-0">
            {(['ALL', 'NCC', 'NSS'] as const).map((org) => {
              const isSelected = selectedOrg === org;
              return (
                <button
                  key={org}
                  id={`tab-filter-org-${org.toLowerCase()}`}
                  type="button"
                  onClick={() => handleOrgChange(org)}
                  className={`px-4 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? org === 'NSS'
                        ? 'bg-[#2E7D32] text-white shadow-xs'
                        : org === 'NCC'
                        ? 'bg-[#1E3A5F] text-white shadow-xs'
                        : 'bg-white text-[#1E3A5F] shadow-xs border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {org === 'ALL' ? 'All Wings' : `${org} Only`}
                </button>
              );
            })}
          </div>

          {/* Sort Dropdown */}
          <div className="relative min-w-[160px] shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              id="select-sort-events"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none cursor-pointer"
            >
              <option value="date">Date (Soonest)</option>
              <option value="hours">Volunteer Hours (High-Low)</option>
              <option value="seats">Available Seats</option>
              <option value="title">Alphabetical (A-Z)</option>
            </select>
          </div>

        </div>

        {/* Row 2: Secondary Status Chips + Category Dropdown */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
          
          {/* Status Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">
              Status:
            </span>
            {(['ALL', 'Upcoming', 'Ongoing', 'Completed'] as const).map((st) => (
              <button
                key={st}
                id={`btn-status-filter-${st.toLowerCase()}`}
                type="button"
                onClick={() => setSelectedStatus(st)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedStatus === st
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {/* Category Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Event Type:
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-1 bg-slate-100 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Categories</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

        </div>

      </div>

      {/* 3. Event Cards Grid */}
      {filteredEvents.length === 0 ? (
        /* Empty State */
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 shadow-xs">
          <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto text-slate-400">
            <Calendar className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="font-display font-bold text-lg text-slate-800">
              No upcoming activities
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
              New NCC and NSS activities will appear here once published by unit coordinators.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-2.5 rounded-xl bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        </div>
      ) : (
        /* 3-Column Responsive Grid (Mobile 1-col, Tablet 2-col, Desktop 3-col) */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => {
            // Check if registered
            const reg = registrations.find(
              (r) =>
                r.eventId === event.id &&
                (r.studentId === currentStudentId ||
                  r.studentEmail === currentStudentEmail ||
                  (currentStudentId === 'usr-student-001' && r.studentId === 'usr-std-001')) &&
                r.status === 'CONFIRMED'
            );

            const regCount = registrations.filter(
              (r) => r.eventId === event.id && r.status === 'CONFIRMED'
            ).length;

            return (
              <EventCard
                key={event.id}
                event={event}
                isRegistered={!!reg}
                registeredPassNo={reg?.registrationNo}
                dynamicRegisteredCount={regCount}
                onViewDetails={handleViewEventDetails}
              />
            );
          })}
        </div>
      )}

    </div>
  );
};
